import { createContext, useContext, useState, useEffect } from 'react';
import {
    initialPackages,
    initialBlogs,
    initialGallery,
    initialDestinations,
    initialInquiries,
    initialSettings
} from '../data/initialData';

const DataContext = createContext();

export function DataProvider({ children }) {
    // Helper function to safely read from localStorage
    const getStored = (key, fallback) => {
        try {
            const item = localStorage.getItem(`worldnest_${key}`);
            return item ? JSON.parse(item) : fallback;
        } catch (e) {
            console.error(`Error reading ${key} from localStorage:`, e);
            return fallback;
        }
    };

    // State declarations
    const [packages, setPackages] = useState(() => getStored('packages', initialPackages));
    const [blogs, setBlogs] = useState(() => getStored('blogs', initialBlogs));
    const [gallery, setGallery] = useState(() => getStored('gallery', initialGallery));
    const [destinations, setDestinations] = useState(() => getStored('destinations', initialDestinations));
    const [inquiries, setInquiries] = useState(() => getStored('inquiries', initialInquiries));
    const [settings, setSettings] = useState(() => getStored('settings', initialSettings));
    const [isDbConnected, setIsDbConnected] = useState(false);
    const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
        try {
            return localStorage.getItem('worldnest_admin_logged_in') === 'true';
        } catch {
            return false;
        }
    });

    // Helper for API fetch
    const apiCall = async (action, data = null, method = 'POST') => {
        try {
            const options = {
                method: data ? method : 'GET',
                headers: { 'Content-Type': 'application/json' }
            };
            if (data && method !== 'GET') {
                options.body = JSON.stringify(data);
            }
            const res = await fetch(`/api/api.php?action=${action}`, options);
            if (res.ok) {
                return await res.json();
            }
        } catch (err) {
            console.log(`API ${action} failed, falling back to local state`, err);
        }
        return null;
    };

    // Sync with Hostinger MySQL Database on Mount
    useEffect(() => {
        const fetchDbData = async () => {
            try {
                const res = await fetch('/api/api.php?action=get_all');
                if (res.ok) {
                    const result = await res.json();
                    if (result.success && result.data) {
                        setIsDbConnected(true);
                        if (result.data.packages?.length > 0) setPackages(result.data.packages);
                        if (result.data.blogs?.length > 0) setBlogs(result.data.blogs);
                        if (result.data.gallery?.length > 0) setGallery(result.data.gallery);
                        if (result.data.destinations?.length > 0) setDestinations(result.data.destinations);
                        if (result.data.inquiries?.length > 0) setInquiries(result.data.inquiries);
                        if (result.data.settings && Object.keys(result.data.settings).length > 0) {
                            setSettings(prev => ({ ...prev, ...result.data.settings }));
                        }
                    }
                }
            } catch (err) {
                console.log('Static/Local mode (Hostinger PHP MySQL API not connected yet)');
            }
        };
        fetchDbData();
    }, []);

    // Save states to localStorage as cache fallback
    useEffect(() => {
        localStorage.setItem('worldnest_packages', JSON.stringify(packages));
    }, [packages]);

    useEffect(() => {
        localStorage.setItem('worldnest_blogs', JSON.stringify(blogs));
    }, [blogs]);

    useEffect(() => {
        localStorage.setItem('worldnest_gallery', JSON.stringify(gallery));
    }, [gallery]);

    useEffect(() => {
        localStorage.setItem('worldnest_destinations', JSON.stringify(destinations));
    }, [destinations]);

    useEffect(() => {
        localStorage.setItem('worldnest_inquiries', JSON.stringify(inquiries));
    }, [inquiries]);

    useEffect(() => {
        localStorage.setItem('worldnest_settings', JSON.stringify(settings));
    }, [settings]);

    useEffect(() => {
        localStorage.setItem('worldnest_admin_logged_in', isAdminLoggedIn);
    }, [isAdminLoggedIn]);

    // Admin Auth Actions
    const loginAdmin = async (username, password) => {
        // Try DB login first
        const apiRes = await apiCall('login', { username, password });
        if (apiRes && apiRes.success) {
            setIsAdminLoggedIn(true);
            return { success: true };
        }

        // Local fallback check
        const validUsername = settings.adminUsername || 'admin';
        const validPassword = settings.adminPassword || 'admin123';

        if (username.trim() === validUsername && password === validPassword) {
            setIsAdminLoggedIn(true);
            return { success: true };
        } else {
            return { success: false, message: 'Invalid Admin credentials' };
        }
    };

    const logoutAdmin = () => {
        setIsAdminLoggedIn(false);
    };

    // PACKAGE ACTIONS
    const addPackage = (newPkg) => {
        const item = {
            ...newPkg,
            id: Date.now(),
            rating: Number(newPkg.rating) || 5,
            reviews: Number(newPkg.reviews) || 0,
            categories: Array.isArray(newPkg.categories) ? newPkg.categories : (newPkg.categories || '').split(',').map(s => s.trim()).filter(Boolean)
        };
        setPackages(prev => [item, ...prev]);
        apiCall('save_package', item);
        return item;
    };

    const updatePackage = (id, updatedData) => {
        let updatedItem = null;
        setPackages(prev => prev.map(pkg => {
            if (pkg.id === id) {
                updatedItem = {
                    ...pkg,
                    ...updatedData,
                    categories: Array.isArray(updatedData.categories) ? updatedData.categories : (updatedData.categories || '').split(',').map(s => s.trim()).filter(Boolean)
                };
                return updatedItem;
            }
            return pkg;
        }));
        if (updatedItem) apiCall('save_package', updatedItem);
    };

    const deletePackage = (id) => {
        setPackages(prev => prev.filter(pkg => pkg.id !== id));
        apiCall('delete_package', { id });
    };

    // BLOG ACTIONS
    const addBlog = (newBlog) => {
        const item = {
            ...newBlog,
            id: Date.now(),
            date: newBlog.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            tags: Array.isArray(newBlog.tags) ? newBlog.tags : (newBlog.tags || '').split(',').map(s => s.trim()).filter(Boolean)
        };
        setBlogs(prev => [item, ...prev]);
        apiCall('save_blog', item);
        return item;
    };

    const updateBlog = (id, updatedData) => {
        let updatedItem = null;
        setBlogs(prev => prev.map(blog => {
            if (blog.id === id) {
                updatedItem = {
                    ...blog,
                    ...updatedData,
                    tags: Array.isArray(updatedData.tags) ? updatedData.tags : (updatedData.tags || '').split(',').map(s => s.trim()).filter(Boolean)
                };
                return updatedItem;
            }
            return blog;
        }));
        if (updatedItem) apiCall('save_blog', updatedItem);
    };

    const deleteBlog = (id) => {
        setBlogs(prev => prev.filter(b => b.id !== id));
        apiCall('delete_blog', { id });
    };

    // GALLERY ACTIONS
    const addGalleryItem = (newItem) => {
        const item = {
            ...newItem,
            id: Date.now()
        };
        setGallery(prev => [item, ...prev]);
        apiCall('save_gallery', item);
        return item;
    };

    const updateGalleryItem = (id, updatedData) => {
        let updatedItem = null;
        setGallery(prev => prev.map(g => {
            if (g.id === id) {
                updatedItem = { ...g, ...updatedData };
                return updatedItem;
            }
            return g;
        }));
        if (updatedItem) apiCall('save_gallery', updatedItem);
    };

    const deleteGalleryItem = (id) => {
        setGallery(prev => prev.filter(g => g.id !== id));
        apiCall('delete_gallery', { id });
    };

    // DESTINATION ACTIONS
    const addDestination = (newDest) => {
        const item = {
            ...newDest,
            id: newDest.id || newDest.name.toLowerCase().replace(/\s+/g, '-'),
            highlights: Array.isArray(newDest.highlights) ? newDest.highlights : (newDest.highlights || '').split(',').map(s => s.trim()).filter(Boolean)
        };
        setDestinations(prev => [item, ...prev]);
        apiCall('save_destination', item);
        return item;
    };

    const updateDestination = (id, updatedData) => {
        let updatedItem = null;
        setDestinations(prev => prev.map(d => {
            if (d.id === id) {
                updatedItem = {
                    ...d,
                    ...updatedData,
                    highlights: Array.isArray(updatedData.highlights) ? updatedData.highlights : (updatedData.highlights || '').split(',').map(s => s.trim()).filter(Boolean)
                };
                return updatedItem;
            }
            return d;
        }));
        if (updatedItem) apiCall('save_destination', updatedItem);
    };

    const deleteDestination = (id) => {
        setDestinations(prev => prev.filter(d => d.id !== id));
        apiCall('delete_destination', { id });
    };

    // INQUIRIES & BOOKINGS ACTIONS
    const addInquiry = (inquiryData) => {
        const item = {
            id: Date.now(),
            type: inquiryData.type || 'Booking',
            name: inquiryData.name || 'Guest User',
            mobile: inquiryData.mobile || '',
            email: inquiryData.email || '',
            package: inquiryData.package || 'General Inquiry',
            travelDate: inquiryData.travelDate || 'Flexible',
            guests: inquiryData.guests || '1',
            message: inquiryData.specialRequests || inquiryData.message || '',
            status: 'Pending',
            createdAt: new Date().toLocaleString()
        };
        setInquiries(prev => [item, ...prev]);
        apiCall('save_inquiry', item);
    };

    const updateInquiryStatus = (id, status) => {
        setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status } : inq));
        apiCall('update_inquiry_status', { id, status });
    };

    const deleteInquiry = (id) => {
        setInquiries(prev => prev.filter(inq => inq.id !== id));
        apiCall('delete_inquiry', { id });
    };

    // SETTINGS ACTIONS
    const updateSettings = (newSettings) => {
        setSettings(prev => {
            const updated = { ...prev, ...newSettings };
            apiCall('save_settings', updated);
            return updated;
        });
    };

    // EXPORT & IMPORT DATA
    const exportData = () => {
        const fullData = {
            packages,
            blogs,
            gallery,
            destinations,
            inquiries,
            settings,
            exportedAt: new Date().toISOString()
        };
        const jsonStr = JSON.stringify(fullData, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `worldnest_holidays_backup_${new Date().toISOString().slice(0, 10)}.json`;
        link.click();
        URL.revokeObjectURL(url);
    };

    const importData = async (jsonData) => {
        try {
            if (jsonData.packages) setPackages(jsonData.packages);
            if (jsonData.blogs) setBlogs(jsonData.blogs);
            if (jsonData.gallery) setGallery(jsonData.gallery);
            if (jsonData.destinations) setDestinations(jsonData.destinations);
            if (jsonData.inquiries) setInquiries(jsonData.inquiries);
            if (jsonData.settings) setSettings(jsonData.settings);

            await apiCall('seed_database', jsonData);
            return { success: true };
        } catch (e) {
            return { success: false, message: e.message };
        }
    };

    const resetToDefaults = () => {
        setPackages(initialPackages);
        setBlogs(initialBlogs);
        setGallery(initialGallery);
        setDestinations(initialDestinations);
        setInquiries(initialInquiries);
        setSettings(initialSettings);
        localStorage.clear();
    };

    const value = {
        packages,
        blogs,
        gallery,
        destinations,
        inquiries,
        settings,
        isDbConnected,
        isAdminLoggedIn,

        // Auth
        loginAdmin,
        logoutAdmin,

        // Package CRUD
        addPackage,
        updatePackage,
        deletePackage,

        // Blog CRUD
        addBlog,
        updateBlog,
        deleteBlog,

        // Gallery CRUD
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,

        // Destination CRUD
        addDestination,
        updateDestination,
        deleteDestination,

        // Inquiry Actions
        addInquiry,
        updateInquiryStatus,
        deleteInquiry,

        // Settings & Utils
        updateSettings,
        exportData,
        importData,
        resetToDefaults
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
}
