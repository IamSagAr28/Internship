import { CountryPageData } from '../types/countryPage';
import {
  INDIANA_DEFAULT_DATA,
  THAILAND_DEFAULT_DATA,
  MALAYSIA_DEFAULT_DATA,
  generateDefaultCountryTemplate
} from './defaultCountryData';

const LOCAL_STORAGE_KEY = 'limat_country_pages_v1';

// Seed initial countries
const DEFAULT_PAGES: Record<string, CountryPageData> = {
  indiana: INDIANA_DEFAULT_DATA,
  thailand: THAILAND_DEFAULT_DATA,
  malaysia: MALAYSIA_DEFAULT_DATA
};

function normalizeSlug(slug: string): string {
  return (slug || '').toLowerCase().trim().replace(/^\/+|\/+$/g, '');
}

export class CountryPageService {
  /**
   * Get all country pages (merging server data, local storage, and defaults)
   */
  static async getAllPages(): Promise<CountryPageData[]> {
    let localData: Record<string, CountryPageData> = {};

    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        localData = JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Error reading country pages from localStorage:', e);
    }

    // Try fetching from PHP backend
    try {
      const res = await fetch('/Admin/get_country_pages.php');
      if (res.ok) {
        const json = await res.json();
        if (json.rc === '1' && Array.isArray(json.data)) {
          json.data.forEach((item: any) => {
            try {
              const parsed: CountryPageData = typeof item.page_data === 'string' ? JSON.parse(item.page_data) : item.page_data;
              if (parsed && parsed.slug) {
                localData[normalizeSlug(parsed.slug)] = parsed;
              }
            } catch (err) {
              console.warn('Error parsing server page item:', err);
            }
          });
          // Update localStorage cache
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localData));
        }
      }
    } catch (err) {
      // Backend not available (e.g. dev server without php) - local fallback will be used
    }

    // Ensure defaults exist if not yet added
    Object.keys(DEFAULT_PAGES).forEach(key => {
      if (!localData[key]) {
        localData[key] = DEFAULT_PAGES[key];
      }
    });

    return Object.values(localData);
  }

  /**
   * Get a single country page by slug
   */
  static async getPageBySlug(slug: string): Promise<CountryPageData | null> {
    const cleanSlug = normalizeSlug(slug);
    const allPages = await this.getAllPages();
    const found = allPages.find(p => normalizeSlug(p.slug) === cleanSlug);
    if (found) return found;

    // Fallback: If slug matches standard default names
    if (DEFAULT_PAGES[cleanSlug]) {
      return DEFAULT_PAGES[cleanSlug];
    }

    // Auto-generate template on the fly for any valid country slug
    if (cleanSlug) {
      const formattedName = cleanSlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
      return generateDefaultCountryTemplate(formattedName, '🌐', cleanSlug);
    }

    return null;
  }

  /**
   * Save or update a country page
   */
  static async savePage(pageData: CountryPageData): Promise<{ success: boolean; message: string }> {
    if (!pageData.slug || !pageData.countryName) {
      return { success: false, message: 'Country name and slug are required' };
    }

    const cleanSlug = normalizeSlug(pageData.slug);
    const updatedData: CountryPageData = {
      ...pageData,
      slug: cleanSlug,
      updatedAt: new Date().toISOString()
    };

    // Update in localStorage
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      const localData: Record<string, CountryPageData> = stored ? JSON.parse(stored) : { ...DEFAULT_PAGES };
      localData[cleanSlug] = updatedData;
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localData));
    } catch (e) {
      console.warn('Error saving to localStorage:', e);
    }

    // Dispatch event for UI reactivity
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('country_pages_updated'));
    }

    // Save to PHP backend
    try {
      const formData = new FormData();
      formData.append('slug', cleanSlug);
      formData.append('country_name', updatedData.countryName);
      formData.append('page_data', JSON.stringify(updatedData));

      const res = await fetch('/Admin/save_country_page.php', {
        method: 'POST',
        body: formData
      });

      if (res.ok) {
        const json = await res.json();
        if (json.rc === '1') {
          return { success: true, message: 'Country page saved successfully to server and local storage!' };
        }
      }
    } catch (err) {
      // Offline / Vite local mode fallback
    }

    return { success: true, message: 'Country page saved successfully in local cache!' };
  }

  /**
   * Delete a country page
   */
  static async deletePage(slug: string): Promise<{ success: boolean; message: string }> {
    const cleanSlug = normalizeSlug(slug);

    // Delete from localStorage
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const localData: Record<string, CountryPageData> = JSON.parse(stored);
        delete localData[cleanSlug];
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localData));
      }
    } catch (e) {
      console.warn('Error deleting from localStorage:', e);
    }

    // Dispatch event for UI reactivity
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('country_pages_updated'));
    }

    // Delete from server
    try {
      const formData = new FormData();
      formData.append('slug', cleanSlug);
      const res = await fetch('/Admin/delete_country_page.php', {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        const json = await res.json();
        if (json.rc === '1') {
          return { success: true, message: 'Country page deleted successfully' };
        }
      }
    } catch (err) {
      // Offline fallback
    }

    return { success: true, message: 'Country page removed successfully' };
  }

  /**
   * Reset a page to its original default values
   */
  static async resetPageToDefault(slug: string): Promise<CountryPageData | null> {
    const cleanSlug = normalizeSlug(slug);
    let defaultData: CountryPageData | null = null;

    if (DEFAULT_PAGES[cleanSlug]) {
      defaultData = DEFAULT_PAGES[cleanSlug];
    } else {
      defaultData = generateDefaultCountryTemplate(
        cleanSlug.charAt(0).toUpperCase() + cleanSlug.slice(1),
        '🌐',
        cleanSlug
      );
    }

    if (defaultData) {
      await this.savePage(defaultData);
    }
    return defaultData;
  }
}
