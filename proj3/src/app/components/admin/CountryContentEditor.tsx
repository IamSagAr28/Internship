import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Globe, Plus, Save, Trash2, RotateCcw, ExternalLink, ChevronDown, ChevronUp,
  Sparkles, Check, AlertCircle, Eye, Copy, Layers, Image as ImageIcon,
  Building2, Award, Zap, TrendingUp, Star, HelpCircle, PhoneCall, Settings,
  Code2, Target, Search, Share2, Layout, FileText, CheckCircle2
} from 'lucide-react';
import { CountryPageData, CountrySubPageData } from '../../types/countryPage';
import { CountryPageService } from '../../services/countryPageService';
import {
  generateDefaultCountryTemplate,
  generateDefaultWebDevData,
  generateDefaultDigitalMarketingData,
  generateDefaultSEOData
} from '../../services/defaultCountryData';

type SubPageTab = 'main' | 'webDev' | 'digitalMarketing' | 'seo';

export function CountryContentEditor() {
  const [pages, setPages] = useState<CountryPageData[]>([]);
  const [selectedSlug, setSelectedSlug] = useState<string>('indiana');
  const [currentData, setCurrentData] = useState<CountryPageData | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<SubPageTab>('main');
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // New Country Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCountryForm, setNewCountryForm] = useState({
    countryName: '',
    slug: '',
    flag: '🌐',
    officeCity: '',
    officeAddress: '',
    officePhone: '+1 800-555-0199'
  });

  // Section Accordion state
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    seo: true,
    hero: true,
    about: false,
    services: false,
    whyChoose: false,
    technologies: false,
    industries: false,
    benefits: false,
    process: false,
    testimonials: false,
    faqs: false,
    cta: false,
    // Sub-page accordion keys
    subSeo: true,
    subHero: true,
    subServices: true,
    subWhyChoose: false,
    subTechnologies: false,
    subIndustries: false,
    subProcess: false,
    subTestimonials: false,
    subFaqs: false,
    subCta: false
  });

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Load all pages on mount
  useEffect(() => {
    loadAllPages();
  }, []);

  const loadAllPages = async () => {
    setLoading(true);
    try {
      const all = await CountryPageService.getAllPages();
      setPages(all);
      if (all.length > 0) {
        const found = all.find(p => p.slug === selectedSlug) || all[0];
        setSelectedSlug(found.slug);
        ensureSubpages(found);
      }
    } catch (err) {
      console.error('Failed to load country pages', err);
    } finally {
      setLoading(false);
    }
  };

  const ensureSubpages = (data: CountryPageData) => {
    const cloned = JSON.parse(JSON.stringify(data)) as CountryPageData;
    if (!cloned.webDev) {
      cloned.webDev = generateDefaultWebDevData(cloned.countryName, cloned.flag, cloned.slug);
    }
    if (!cloned.digitalMarketing) {
      cloned.digitalMarketing = generateDefaultDigitalMarketingData(cloned.countryName, cloned.flag, cloned.slug);
    }
    if (!cloned.seoPage) {
      cloned.seoPage = generateDefaultSEOData(cloned.countryName, cloned.flag, cloned.slug);
    }
    setCurrentData(cloned);
  };

  const handleSelectCountry = (slug: string) => {
    setSelectedSlug(slug);
    const found = pages.find(p => p.slug === slug);
    if (found) {
      ensureSubpages(found);
    }
  };

  const handleSave = async () => {
    if (!currentData) return;
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await CountryPageService.savePage(currentData);
      if (res.success) {
        setStatusMessage({ text: 'All pages (Main, Web Dev, Digital Marketing, SEO) saved successfully!', type: 'success' });
        const updatedList = await CountryPageService.getAllPages();
        setPages(updatedList);
      } else {
        setStatusMessage({ text: res.message || 'Failed to save country page', type: 'error' });
      }
    } catch (err: any) {
      setStatusMessage({ text: 'Error saving: ' + err.message, type: 'error' });
    } finally {
      setSaving(false);
      setTimeout(() => setStatusMessage(null), 5000);
    }
  };

  const handleResetToDefault = async () => {
    if (!currentData) return;
    if (confirm(`Reset all content for ${currentData.countryName} back to original default template?`)) {
      setLoading(true);
      const reset = await CountryPageService.resetPageToDefault(currentData.slug);
      if (reset) {
        ensureSubpages(reset);
        setStatusMessage({ text: `${currentData.countryName} content reset to default`, type: 'success' });
      }
      setLoading(false);
      setTimeout(() => setStatusMessage(null), 4000);
    }
  };

  const handleDelete = async () => {
    if (!currentData) return;
    if (pages.length <= 1) {
      alert('You must have at least one country page.');
      return;
    }
    if (confirm(`Are you sure you want to permanently delete "${currentData.countryName}" and all its sub-pages?`)) {
      setLoading(true);
      await CountryPageService.deletePage(currentData.slug);
      const updated = await CountryPageService.getAllPages();
      setPages(updated);
      if (updated.length > 0) {
        setSelectedSlug(updated[0].slug);
        ensureSubpages(updated[0]);
      }
      setLoading(false);
      setStatusMessage({ text: `Country page "${currentData.countryName}" deleted`, type: 'success' });
      setTimeout(() => setStatusMessage(null), 4000);
    }
  };

  const handleCreateNewCountry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCountryForm.countryName.trim()) {
      alert('Please provide a Country Name');
      return;
    }

    const safeSlug = (newCountryForm.slug || newCountryForm.countryName.toLowerCase().replace(/[^a-z0-9]+/g, '-')).replace(/^-|-$/g, '');
    
    if (pages.some(p => p.slug === safeSlug)) {
      alert(`A page with slug "${safeSlug}" already exists. Please pick a different slug.`);
      return;
    }

    const template = generateDefaultCountryTemplate(
      newCountryForm.countryName.trim(),
      newCountryForm.flag || '🌐',
      safeSlug,
      newCountryForm.officeCity || `${newCountryForm.countryName} Central`,
      newCountryForm.officeAddress,
      newCountryForm.officePhone
    );

    await CountryPageService.savePage(template);
    setShowAddModal(false);
    setNewCountryForm({
      countryName: '',
      slug: '',
      flag: '🌐',
      officeCity: '',
      officeAddress: '',
      officePhone: '+1 800-555-0199'
    });

    await loadAllPages();
    setSelectedSlug(safeSlug);
    ensureSubpages(template);
    setStatusMessage({ text: `New country "${template.countryName}" with all subpages created successfully!`, type: 'success' });
  };

  // Helper for updating subpage fields
  const updateSubPage = (tab: 'webDev' | 'digitalMarketing' | 'seoPage', updater: (prev: CountrySubPageData) => CountrySubPageData) => {
    if (!currentData) return;
    const fallback = tab === 'webDev' 
      ? generateDefaultWebDevData(currentData.countryName, currentData.flag, currentData.slug)
      : tab === 'digitalMarketing'
      ? generateDefaultDigitalMarketingData(currentData.countryName, currentData.flag, currentData.slug)
      : generateDefaultSEOData(currentData.countryName, currentData.flag, currentData.slug);

    const prevSub = currentData[tab] || fallback;
    const updated = updater(prevSub);
    setCurrentData({
      ...currentData,
      [tab]: updated
    });
  };

  if (loading || !currentData) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-violet-600"></div>
      </div>
    );
  }

  // Active subpage data if in sub-tab
  const currentSubPage: CountrySubPageData = 
    activeSubTab === 'webDev' 
      ? (currentData.webDev || generateDefaultWebDevData(currentData.countryName, currentData.flag, currentData.slug))
      : activeSubTab === 'digitalMarketing'
      ? (currentData.digitalMarketing || generateDefaultDigitalMarketingData(currentData.countryName, currentData.flag, currentData.slug))
      : activeSubTab === 'seo'
      ? (currentData.seoPage || generateDefaultSEOData(currentData.countryName, currentData.flag, currentData.slug))
      : ({} as any);

  const getActiveLiveUrl = () => {
    if (activeSubTab === 'main') return `/${currentData.slug}`;
    if (activeSubTab === 'webDev') return `/${currentData.slug}/web-development-company-in-${currentData.slug}`;
    if (activeSubTab === 'digitalMarketing') return `/${currentData.slug}/digital-marketing-services-in-${currentData.slug}`;
    if (activeSubTab === 'seo') return `/${currentData.slug}/seo-company-in-${currentData.slug}`;
    return `/${currentData.slug}`;
  };

  return (
    <div className="space-y-6">
      {/* Top Controls Toolbar */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200 space-y-4">
        {/* Country Selector & Add Button */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <label className="text-sm font-bold text-gray-700">Country:</label>
            <div className="flex gap-2 flex-wrap">
              {pages.map(p => (
                <button
                  key={p.slug}
                  onClick={() => handleSelectCountry(p.slug)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
                    selectedSlug === p.slug
                      ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span>{p.flag || '🌐'}</span>
                  <span>{p.countryName}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border border-emerald-200 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-all shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>+ Add New Country</span>
            </button>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <a
              href={getActiveLiveUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-all"
            >
              <Eye className="w-4 h-4" />
              <span>View Live Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={handleResetToDefault}
              className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl text-sm font-medium flex items-center gap-1 transition-all"
              title="Reset content to initial template"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>

            {pages.length > 1 && (
              <button
                onClick={handleDelete}
                className="px-3 py-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-xl text-sm font-medium flex items-center gap-1 transition-all"
                title="Delete this country page"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Page / Sub-Page Tabs Selector */}
        <div className="border-t border-gray-100 pt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mr-2">Edit Page:</span>
          
          <button
            onClick={() => setActiveSubTab('main')}
            className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
              activeSubTab === 'main'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Layout className="w-4 h-4" />
            <span>🏠 Main Country Landing Page</span>
          </button>

          <button
            onClick={() => setActiveSubTab('webDev')}
            className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
              activeSubTab === 'webDev'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>💻 Web Development Page</span>
          </button>

          <button
            onClick={() => setActiveSubTab('digitalMarketing')}
            className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
              activeSubTab === 'digitalMarketing'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
            }`}
          >
            <Target className="w-4 h-4" />
            <span>📈 Digital Marketing Page</span>
          </button>

          <button
            onClick={() => setActiveSubTab('seo')}
            className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
              activeSubTab === 'seo'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>🔍 SEO Services Page</span>
          </button>
        </div>
      </div>

      {/* Status Alert */}
      {statusMessage && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-xl flex items-center gap-3 text-sm font-semibold shadow-sm ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          {statusMessage.type === 'success' ? <Check className="w-5 h-5 text-emerald-600" /> : <AlertCircle className="w-5 h-5 text-red-600" />}
          <span>{statusMessage.text}</span>
        </motion.div>
      )}

      {/* =========================================================================
          MAIN COUNTRY PAGE EDITING
      ========================================================================= */}
      {activeSubTab === 'main' && (
        <div className="space-y-4">
          {/* 1. SEO Metadata Accordion */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('seo')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-violet-100 text-violet-600 flex items-center justify-center font-bold text-xs">SEO</div>
                <div>
                  <h3 className="font-bold text-gray-900">1. SEO & Meta Tags</h3>
                  <p className="text-xs text-gray-500">Page title, meta description, search keywords, canonical URL</p>
                </div>
              </div>
              {expandedSections.seo ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.seo && (
              <div className="p-6 space-y-4 border-t border-gray-100">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Meta Title</label>
                  <input
                    type="text"
                    value={currentData.seo.title || ''}
                    onChange={e => setCurrentData({ ...currentData, seo: { ...currentData.seo, title: e.target.value } })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Meta Description</label>
                  <textarea
                    rows={2}
                    value={currentData.seo.description || ''}
                    onChange={e => setCurrentData({ ...currentData, seo: { ...currentData.seo, description: e.target.value } })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Meta Keywords</label>
                    <input
                      type="text"
                      value={currentData.seo.keywords || ''}
                      onChange={e => setCurrentData({ ...currentData, seo: { ...currentData.seo, keywords: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Canonical URL</label>
                    <input
                      type="text"
                      value={currentData.seo.canonical || ''}
                      onChange={e => setCurrentData({ ...currentData, seo: { ...currentData.seo, canonical: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. Hero Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('hero')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">HERO</div>
                <div>
                  <h3 className="font-bold text-gray-900">2. Hero Section, Stats & Floating Cards</h3>
                  <p className="text-xs text-gray-500">Badge, headline, CTAs, hero image, floating badges, stats, and KPIs</p>
                </div>
              </div>
              {expandedSections.hero ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.hero && (
              <div className="p-6 space-y-5 border-t border-gray-100">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge Country Name</label>
                    <input
                      type="text"
                      value={currentData.hero.badgeCountry || ''}
                      onChange={e => setCurrentData({ ...currentData, hero: { ...currentData.hero, badgeCountry: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge Flag Emoji</label>
                    <input
                      type="text"
                      value={currentData.hero.badgeFlag || ''}
                      onChange={e => setCurrentData({ ...currentData, hero: { ...currentData.hero, badgeFlag: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Title Prefix</label>
                    <input
                      type="text"
                      value={currentData.hero.titlePrefix || ''}
                      onChange={e => setCurrentData({ ...currentData, hero: { ...currentData.hero, titlePrefix: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Title Highlight (Gradient)</label>
                    <input
                      type="text"
                      value={currentData.hero.titleHighlight || ''}
                      onChange={e => setCurrentData({ ...currentData, hero: { ...currentData.hero, titleHighlight: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Title Suffix</label>
                    <input
                      type="text"
                      value={currentData.hero.titleSuffix || ''}
                      onChange={e => setCurrentData({ ...currentData, hero: { ...currentData.hero, titleSuffix: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Hero Description Paragraph</label>
                  <textarea
                    rows={3}
                    value={currentData.hero.description || ''}
                    onChange={e => setCurrentData({ ...currentData, hero: { ...currentData.hero, description: e.target.value } })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Primary CTA Text</label>
                    <input
                      type="text"
                      value={currentData.hero.primaryCtaText || ''}
                      onChange={e => setCurrentData({ ...currentData, hero: { ...currentData.hero, primaryCtaText: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Primary CTA Link</label>
                    <input
                      type="text"
                      value={currentData.hero.primaryCtaLink || ''}
                      onChange={e => setCurrentData({ ...currentData, hero: { ...currentData.hero, primaryCtaLink: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Secondary CTA Text</label>
                    <input
                      type="text"
                      value={currentData.hero.secondaryCtaText || ''}
                      onChange={e => setCurrentData({ ...currentData, hero: { ...currentData.hero, secondaryCtaText: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Secondary CTA Link</label>
                    <input
                      type="text"
                      value={currentData.hero.secondaryCtaLink || ''}
                      onChange={e => setCurrentData({ ...currentData, hero: { ...currentData.hero, secondaryCtaLink: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Hero Background Image URL</label>
                  <input
                    type="text"
                    value={currentData.hero.heroImage || ''}
                    onChange={e => setCurrentData({ ...currentData, hero: { ...currentData.hero, heroImage: e.target.value } })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                  />
                </div>

                {/* Floating Cards Settings */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
                  <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Floating Badge Cards</h4>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">HQ Badge Title</label>
                      <input
                        type="text"
                        value={currentData.hero.floatingCards?.hqTitle || ''}
                        onChange={e => setCurrentData({
                          ...currentData,
                          hero: {
                            ...currentData.hero,
                            floatingCards: {
                              hqTitle: e.target.value,
                              hqLocation: currentData.hero.floatingCards?.hqLocation || '',
                              growthTitle: currentData.hero.floatingCards?.growthTitle || '',
                              growthValue: currentData.hero.floatingCards?.growthValue || ''
                            }
                          }
                        })}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">HQ Location Text</label>
                      <input
                        type="text"
                        value={currentData.hero.floatingCards?.hqLocation || ''}
                        onChange={e => setCurrentData({
                          ...currentData,
                          hero: {
                            ...currentData.hero,
                            floatingCards: {
                              hqTitle: currentData.hero.floatingCards?.hqTitle || '',
                              hqLocation: e.target.value,
                              growthTitle: currentData.hero.floatingCards?.growthTitle || '',
                              growthValue: currentData.hero.floatingCards?.growthValue || ''
                            }
                          }
                        })}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">Growth Badge Title</label>
                      <input
                        type="text"
                        value={currentData.hero.floatingCards?.growthTitle || ''}
                        onChange={e => setCurrentData({
                          ...currentData,
                          hero: {
                            ...currentData.hero,
                            floatingCards: {
                              hqTitle: currentData.hero.floatingCards?.hqTitle || '',
                              hqLocation: currentData.hero.floatingCards?.hqLocation || '',
                              growthTitle: e.target.value,
                              growthValue: currentData.hero.floatingCards?.growthValue || ''
                            }
                          }
                        })}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">Growth Badge Value</label>
                      <input
                        type="text"
                        value={currentData.hero.floatingCards?.growthValue || ''}
                        onChange={e => setCurrentData({
                          ...currentData,
                          hero: {
                            ...currentData.hero,
                            floatingCards: {
                              hqTitle: currentData.hero.floatingCards?.hqTitle || '',
                              hqLocation: currentData.hero.floatingCards?.hqLocation || '',
                              growthTitle: currentData.hero.floatingCards?.growthTitle || '',
                              growthValue: e.target.value
                            }
                          }
                        })}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Hero Stats CRUD */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Hero Stats Counters</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const prev = currentData.hero.stats || [];
                        setCurrentData({
                          ...currentData,
                          hero: {
                            ...currentData.hero,
                            stats: [...prev, { iconName: 'Award', value: '100+', label: 'New Metric', color: 'from-cyan-400 to-blue-500' }]
                          }
                        });
                      }}
                      className="px-2.5 py-1 bg-violet-100 text-violet-700 hover:bg-violet-200 rounded-lg text-xs font-bold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Stat
                    </button>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {(currentData.hero.stats || []).map((stat, i) => (
                      <div key={i} className="p-3 bg-white rounded-xl border border-gray-200 space-y-2 relative">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (currentData.hero.stats || []).filter((_, idx) => idx !== i);
                            setCurrentData({ ...currentData, hero: { ...currentData.hero, stats: updated } });
                          }}
                          className="absolute top-2 right-2 text-red-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <div className="grid grid-cols-2 gap-2 pr-6">
                          <div>
                            <label className="block text-[10px] font-bold text-gray-500 uppercase">Value</label>
                            <input
                              type="text"
                              value={stat.value}
                              onChange={e => {
                                const list = [...(currentData.hero.stats || [])];
                                list[i] = { ...list[i], value: e.target.value };
                                setCurrentData({ ...currentData, hero: { ...currentData.hero, stats: list } });
                              }}
                              className="w-full px-2.5 py-1 bg-gray-50 border border-gray-300 rounded text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-gray-500 uppercase">Icon</label>
                            <input
                              type="text"
                              value={stat.iconName}
                              onChange={e => {
                                const list = [...(currentData.hero.stats || [])];
                                list[i] = { ...list[i], iconName: e.target.value };
                                setCurrentData({ ...currentData, hero: { ...currentData.hero, stats: list } });
                              }}
                              className="w-full px-2.5 py-1 bg-gray-50 border border-gray-300 rounded text-xs"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Label</label>
                          <input
                            type="text"
                            value={stat.label}
                            onChange={e => {
                              const list = [...(currentData.hero.stats || [])];
                              list[i] = { ...list[i], label: e.target.value };
                              setCurrentData({ ...currentData, hero: { ...currentData.hero, stats: list } });
                            }}
                            className="w-full px-2.5 py-1 bg-gray-50 border border-gray-300 rounded text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hero Mini KPIs CRUD */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Mini KPI Badges</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const prev = currentData.hero.kpis || [];
                        setCurrentData({
                          ...currentData,
                          hero: {
                            ...currentData.hero,
                            kpis: [...prev, { iconName: 'Monitor', label: 'New Metric', value: '99%' }]
                          }
                        });
                      }}
                      className="px-2.5 py-1 bg-violet-100 text-violet-700 hover:bg-violet-200 rounded-lg text-xs font-bold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add KPI
                    </button>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {(currentData.hero.kpis || []).map((kpi, i) => (
                      <div key={i} className="p-3 bg-white rounded-xl border border-gray-200 space-y-2 relative">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (currentData.hero.kpis || []).filter((_, idx) => idx !== i);
                            setCurrentData({ ...currentData, hero: { ...currentData.hero, kpis: updated } });
                          }}
                          className="absolute top-2 right-2 text-red-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Value</label>
                          <input
                            type="text"
                            value={kpi.value}
                            onChange={e => {
                              const list = [...(currentData.hero.kpis || [])];
                              list[i] = { ...list[i], value: e.target.value };
                              setCurrentData({ ...currentData, hero: { ...currentData.hero, kpis: list } });
                            }}
                            className="w-full px-2.5 py-1 bg-gray-50 border border-gray-300 rounded text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Label</label>
                          <input
                            type="text"
                            value={kpi.label}
                            onChange={e => {
                              const list = [...(currentData.hero.kpis || [])];
                              list[i] = { ...list[i], label: e.target.value };
                              setCurrentData({ ...currentData, hero: { ...currentData.hero, kpis: list } });
                            }}
                            className="w-full px-2.5 py-1 bg-gray-50 border border-gray-300 rounded text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. About Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('about')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">ABT</div>
                <div>
                  <h3 className="font-bold text-gray-900">3. About Our Practice</h3>
                  <p className="text-xs text-gray-500">Practice overview, paragraphs, badges, image, and trust counters</p>
                </div>
              </div>
              {expandedSections.about ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.about && (
              <div className="p-6 space-y-5 border-t border-gray-100">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Section Badge</label>
                    <input
                      type="text"
                      value={currentData.about.badge || ''}
                      onChange={e => setCurrentData({ ...currentData, about: { ...currentData.about, badge: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentData.about.headingHighlight || ''}
                      onChange={e => setCurrentData({ ...currentData, about: { ...currentData.about, headingHighlight: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentData.about.headingPrefix || ''}
                      onChange={e => setCurrentData({ ...currentData, about: { ...currentData.about, headingPrefix: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Suffix</label>
                    <input
                      type="text"
                      value={currentData.about.headingSuffix || ''}
                      onChange={e => setCurrentData({ ...currentData, about: { ...currentData.about, headingSuffix: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-bold text-gray-700 uppercase">Paragraphs</label>
                    <button
                      type="button"
                      onClick={() => {
                        const prev = currentData.about.paragraphs || [];
                        setCurrentData({ ...currentData, about: { ...currentData.about, paragraphs: [...prev, ''] } });
                      }}
                      className="px-2 py-0.5 bg-violet-100 text-violet-700 hover:bg-violet-200 rounded text-xs font-bold flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Add Paragraph
                    </button>
                  </div>
                  <div className="space-y-2">
                    {(currentData.about.paragraphs || []).map((p, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <textarea
                          rows={2}
                          value={p}
                          onChange={e => {
                            const newP = [...(currentData.about.paragraphs || [])];
                            newP[idx] = e.target.value;
                            setCurrentData({ ...currentData, about: { ...currentData.about, paragraphs: newP } });
                          }}
                          className="flex-1 px-4 py-2 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                        />
                        {(currentData.about.paragraphs || []).length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const newP = (currentData.about.paragraphs || []).filter((_, i) => i !== idx);
                              setCurrentData({ ...currentData, about: { ...currentData.about, paragraphs: newP } });
                            }}
                            className="p-2 text-red-400 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">About Image URL</label>
                    <input
                      type="text"
                      value={currentData.about.aboutImage || ''}
                      onChange={e => setCurrentData({ ...currentData, about: { ...currentData.about, aboutImage: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Trusted Badge Title</label>
                    <input
                      type="text"
                      value={currentData.about.trustedTitle || ''}
                      onChange={e => setCurrentData({ ...currentData, about: { ...currentData.about, trustedTitle: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Trusted Subtitle</label>
                    <input
                      type="text"
                      value={currentData.about.trustedSubtitle || ''}
                      onChange={e => setCurrentData({ ...currentData, about: { ...currentData.about, trustedSubtitle: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 4. Services Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('services')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">SVC</div>
                <div>
                  <h3 className="font-bold text-gray-900">4. Services Section & Offerings</h3>
                  <p className="text-xs text-gray-500">Service cards, descriptions, icons, links, and gradients</p>
                </div>
              </div>
              {expandedSections.services ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.services && (
              <div className="p-6 space-y-5 border-t border-gray-100">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentData.services.badge || ''}
                      onChange={e => setCurrentData({ ...currentData, services: { ...currentData.services, badge: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentData.services.headingPrefix || ''}
                      onChange={e => setCurrentData({ ...currentData, services: { ...currentData.services, headingPrefix: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentData.services.headingHighlight || ''}
                      onChange={e => setCurrentData({ ...currentData, services: { ...currentData.services, headingHighlight: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={currentData.services.description || ''}
                    onChange={e => setCurrentData({ ...currentData, services: { ...currentData.services, description: e.target.value } })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                  />
                </div>

                {/* Services List CRUD */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Service Cards</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const prev = currentData.services.services || [];
                        setCurrentData({
                          ...currentData,
                          services: {
                            ...currentData.services,
                            services: [
                              ...prev,
                              {
                                iconName: 'Globe2',
                                title: 'New Service',
                                description: 'Description of the new service.',
                                gradient: 'from-cyan-500 to-blue-600',
                                link: `/${currentData.slug}/web-development-company-in-${currentData.slug}`
                              }
                            ]
                          }
                        });
                      }}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-lg text-xs font-bold flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Service Card
                    </button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {(currentData.services.services || []).map((svc, i) => (
                      <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3 relative">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (currentData.services.services || []).filter((_, idx) => idx !== i);
                            setCurrentData({ ...currentData, services: { ...currentData.services, services: updated } });
                          }}
                          className="absolute top-3 right-3 text-red-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="grid grid-cols-2 gap-3 pr-8">
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Title</label>
                            <input
                              type="text"
                              value={svc.title}
                              onChange={e => {
                                const list = [...(currentData.services.services || [])];
                                list[i] = { ...list[i], title: e.target.value };
                                setCurrentData({ ...currentData, services: { ...currentData.services, services: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Icon Name</label>
                            <input
                              type="text"
                              value={svc.iconName}
                              onChange={e => {
                                const list = [...(currentData.services.services || [])];
                                list[i] = { ...list[i], iconName: e.target.value };
                                setCurrentData({ ...currentData, services: { ...currentData.services, services: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-1">Description</label>
                          <textarea
                            rows={2}
                            value={svc.description}
                            onChange={e => {
                              const list = [...(currentData.services.services || [])];
                              list[i] = { ...list[i], description: e.target.value };
                              setCurrentData({ ...currentData, services: { ...currentData.services, services: list } });
                            }}
                            className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Link Target URL</label>
                            <input
                              type="text"
                              value={svc.link || ''}
                              onChange={e => {
                                const list = [...(currentData.services.services || [])];
                                list[i] = { ...list[i], link: e.target.value };
                                setCurrentData({ ...currentData, services: { ...currentData.services, services: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Gradient Classes</label>
                            <input
                              type="text"
                              value={svc.gradient || ''}
                              onChange={e => {
                                const list = [...(currentData.services.services || [])];
                                list[i] = { ...list[i], gradient: e.target.value };
                                setCurrentData({ ...currentData, services: { ...currentData.services, services: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 5. Why Choose Us Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('whyChoose')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-xs">WHY</div>
                <div>
                  <h3 className="font-bold text-gray-900">5. Why Choose Us & Specialisations</h3>
                  <p className="text-xs text-gray-500">Key differentiators, security, and specialized local industry tags</p>
                </div>
              </div>
              {expandedSections.whyChoose ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.whyChoose && (
              <div className="p-6 space-y-5 border-t border-gray-100">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentData.whyChoose.badge || ''}
                      onChange={e => setCurrentData({ ...currentData, whyChoose: { ...currentData.whyChoose, badge: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentData.whyChoose.headingPrefix || ''}
                      onChange={e => setCurrentData({ ...currentData, whyChoose: { ...currentData.whyChoose, headingPrefix: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentData.whyChoose.headingHighlight || ''}
                      onChange={e => setCurrentData({ ...currentData, whyChoose: { ...currentData.whyChoose, headingHighlight: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={currentData.whyChoose.description || ''}
                    onChange={e => setCurrentData({ ...currentData, whyChoose: { ...currentData.whyChoose, description: e.target.value } })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                  />
                </div>

                {/* Features List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Features</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const prev = currentData.whyChoose.features || [];
                        setCurrentData({
                          ...currentData,
                          whyChoose: {
                            ...currentData.whyChoose,
                            features: [...prev, { iconName: 'ShieldCheck', title: 'New Feature', description: 'Feature description.' }]
                          }
                        });
                      }}
                      className="px-3 py-1.5 bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 rounded-lg text-xs font-bold flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Feature
                    </button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {(currentData.whyChoose.features || []).map((feat, i) => (
                      <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 relative">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (currentData.whyChoose.features || []).filter((_, idx) => idx !== i);
                            setCurrentData({ ...currentData, whyChoose: { ...currentData.whyChoose, features: updated } });
                          }}
                          className="absolute top-3 right-3 text-red-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="grid grid-cols-2 gap-2 pr-8">
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Title</label>
                            <input
                              type="text"
                              value={feat.title}
                              onChange={e => {
                                const list = [...(currentData.whyChoose.features || [])];
                                list[i] = { ...list[i], title: e.target.value };
                                setCurrentData({ ...currentData, whyChoose: { ...currentData.whyChoose, features: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Icon Name</label>
                            <input
                              type="text"
                              value={feat.iconName}
                              onChange={e => {
                                const list = [...(currentData.whyChoose.features || [])];
                                list[i] = { ...list[i], iconName: e.target.value };
                                setCurrentData({ ...currentData, whyChoose: { ...currentData.whyChoose, features: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-1">Description</label>
                          <textarea
                            rows={2}
                            value={feat.description}
                            onChange={e => {
                              const list = [...(currentData.whyChoose.features || [])];
                              list[i] = { ...list[i], description: e.target.value };
                              setCurrentData({ ...currentData, whyChoose: { ...currentData.whyChoose, features: list } });
                            }}
                            className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Industry Tags List */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Specialised Industry Badges</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const prev = currentData.whyChoose.industryTags || [];
                        setCurrentData({
                          ...currentData,
                          whyChoose: {
                            ...currentData.whyChoose,
                            industryTags: [...prev, { label: 'New Industry', iconName: 'Factory' }]
                          }
                        });
                      }}
                      className="px-2.5 py-1 bg-gray-200 text-gray-700 hover:bg-gray-300 rounded-lg text-xs font-bold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Industry Badge
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {(currentData.whyChoose.industryTags || []).map((tag, i) => (
                      <div key={i} className="p-2.5 bg-gray-50 rounded-lg border border-gray-200 space-y-1.5 relative">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (currentData.whyChoose.industryTags || []).filter((_, idx) => idx !== i);
                            setCurrentData({ ...currentData, whyChoose: { ...currentData.whyChoose, industryTags: updated } });
                          }}
                          className="absolute top-1 right-1 text-red-400 hover:text-red-600 p-0.5"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                        <input
                          type="text"
                          value={tag.label}
                          onChange={e => {
                            const list = [...(currentData.whyChoose.industryTags || [])];
                            list[i] = { ...list[i], label: e.target.value };
                            setCurrentData({ ...currentData, whyChoose: { ...currentData.whyChoose, industryTags: list } });
                          }}
                          placeholder="Label"
                          className="w-full px-2 py-1 bg-white border border-gray-300 rounded text-xs"
                        />
                        <input
                          type="text"
                          value={tag.iconName}
                          onChange={e => {
                            const list = [...(currentData.whyChoose.industryTags || [])];
                            list[i] = { ...list[i], iconName: e.target.value };
                            setCurrentData({ ...currentData, whyChoose: { ...currentData.whyChoose, industryTags: list } });
                          }}
                          placeholder="Icon"
                          className="w-full px-2 py-1 bg-white border border-gray-300 rounded text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 6. Industries We Serve */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('industries')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs">IND</div>
                <div>
                  <h3 className="font-bold text-gray-900">6. Industries We Serve</h3>
                  <p className="text-xs text-gray-500">Industry sectors, accordion details, and specialized capabilities</p>
                </div>
              </div>
              {expandedSections.industries ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.industries && (
              <div className="p-6 space-y-5 border-t border-gray-100">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentData.industries.badge || ''}
                      onChange={e => setCurrentData({ ...currentData, industries: { ...currentData.industries, badge: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentData.industries.headingPrefix || ''}
                      onChange={e => setCurrentData({ ...currentData, industries: { ...currentData.industries, headingPrefix: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentData.industries.headingHighlight || ''}
                      onChange={e => setCurrentData({ ...currentData, industries: { ...currentData.industries, headingHighlight: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={currentData.industries.description || ''}
                    onChange={e => setCurrentData({ ...currentData, industries: { ...currentData.industries, description: e.target.value } })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                  />
                </div>

                {/* Industries List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Industry Cards</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const prev = currentData.industries.industries || [];
                        setCurrentData({
                          ...currentData,
                          industries: {
                            ...currentData.industries,
                            industries: [
                              ...prev,
                              {
                                iconName: 'Building2',
                                title: 'New Sector',
                                description: 'Short summary of the industry sector.',
                                details: 'In-depth description of specific solutions provided.'
                              }
                            ]
                          }
                        });
                      }}
                      className="px-3 py-1.5 bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 rounded-lg text-xs font-bold flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Industry
                    </button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {(currentData.industries.industries || []).map((ind, i) => (
                      <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 relative">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (currentData.industries.industries || []).filter((_, idx) => idx !== i);
                            setCurrentData({ ...currentData, industries: { ...currentData.industries, industries: updated } });
                          }}
                          className="absolute top-3 right-3 text-red-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="grid grid-cols-2 gap-2 pr-8">
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Title</label>
                            <input
                              type="text"
                              value={ind.title}
                              onChange={e => {
                                const list = [...(currentData.industries.industries || [])];
                                list[i] = { ...list[i], title: e.target.value };
                                setCurrentData({ ...currentData, industries: { ...currentData.industries, industries: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Icon Name</label>
                            <input
                              type="text"
                              value={ind.iconName}
                              onChange={e => {
                                const list = [...(currentData.industries.industries || [])];
                                list[i] = { ...list[i], iconName: e.target.value };
                                setCurrentData({ ...currentData, industries: { ...currentData.industries, industries: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-1">Summary</label>
                          <textarea
                            rows={2}
                            value={ind.description}
                            onChange={e => {
                              const list = [...(currentData.industries.industries || [])];
                              list[i] = { ...list[i], description: e.target.value };
                              setCurrentData({ ...currentData, industries: { ...currentData.industries, industries: list } });
                            }}
                            className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-1">Expandable Details</label>
                          <textarea
                            rows={2}
                            value={typeof ind.details === 'string' ? ind.details : (ind.details || []).join(', ')}
                            onChange={e => {
                              const list = [...(currentData.industries.industries || [])];
                              list[i] = { ...list[i], details: e.target.value };
                              setCurrentData({ ...currentData, industries: { ...currentData.industries, industries: list } });
                            }}
                            className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 7. Business Benefits Tabs */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('benefits')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-100 text-green-600 flex items-center justify-center font-bold text-xs">BEN</div>
                <div>
                  <h3 className="font-bold text-gray-900">7. Business Benefits Tabs</h3>
                  <p className="text-xs text-gray-500">Interactive benefit tabs, content copy, and showcase imagery</p>
                </div>
              </div>
              {expandedSections.benefits ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.benefits && (
              <div className="p-6 space-y-5 border-t border-gray-100">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentData.benefits.badge || ''}
                      onChange={e => setCurrentData({ ...currentData, benefits: { ...currentData.benefits, badge: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentData.benefits.headingPrefix || ''}
                      onChange={e => setCurrentData({ ...currentData, benefits: { ...currentData.benefits, headingPrefix: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentData.benefits.headingHighlight || ''}
                      onChange={e => setCurrentData({ ...currentData, benefits: { ...currentData.benefits, headingHighlight: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={currentData.benefits.description || ''}
                    onChange={e => setCurrentData({ ...currentData, benefits: { ...currentData.benefits, description: e.target.value } })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                  />
                </div>

                {/* Tabs CRUD */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Benefit Tabs</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const prev = currentData.benefits.tabs || [];
                        setCurrentData({
                          ...currentData,
                          benefits: {
                            ...currentData.benefits,
                            tabs: [
                              ...prev,
                              {
                                title: `${prev.length + 1}. New Benefit`,
                                content: 'Benefit description text.',
                                image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&h=500&fit=crop'
                              }
                            ]
                          }
                        });
                      }}
                      className="px-3 py-1.5 bg-green-50 text-green-700 hover:bg-green-100 border border-green-200 rounded-lg text-xs font-bold flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Benefit Tab
                    </button>
                  </div>

                  <div className="space-y-3">
                    {(currentData.benefits.tabs || []).map((tab, i) => (
                      <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 relative">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (currentData.benefits.tabs || []).filter((_, idx) => idx !== i);
                            setCurrentData({ ...currentData, benefits: { ...currentData.benefits, tabs: updated } });
                          }}
                          className="absolute top-3 right-3 text-red-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="grid md:grid-cols-2 gap-3 pr-8">
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Tab Title</label>
                            <input
                              type="text"
                              value={tab.title}
                              onChange={e => {
                                const list = [...(currentData.benefits.tabs || [])];
                                list[i] = { ...list[i], title: e.target.value };
                                setCurrentData({ ...currentData, benefits: { ...currentData.benefits, tabs: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Image URL</label>
                            <input
                              type="text"
                              value={tab.image}
                              onChange={e => {
                                const list = [...(currentData.benefits.tabs || [])];
                                list[i] = { ...list[i], image: e.target.value };
                                setCurrentData({ ...currentData, benefits: { ...currentData.benefits, tabs: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-1">Tab Content</label>
                          <textarea
                            rows={3}
                            value={tab.content}
                            onChange={e => {
                              const list = [...(currentData.benefits.tabs || [])];
                              list[i] = { ...list[i], content: e.target.value };
                              setCurrentData({ ...currentData, benefits: { ...currentData.benefits, tabs: list } });
                            }}
                            className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 8. Process Timeline */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('process')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-cyan-100 text-cyan-600 flex items-center justify-center font-bold text-xs">PRO</div>
                <div>
                  <h3 className="font-bold text-gray-900">8. Process Timeline</h3>
                  <p className="text-xs text-gray-500">Step-by-step project lifecycle and delivery roadmap</p>
                </div>
              </div>
              {expandedSections.process ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.process && (
              <div className="p-6 space-y-5 border-t border-gray-100">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentData.process.badge || ''}
                      onChange={e => setCurrentData({ ...currentData, process: { ...currentData.process, badge: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentData.process.headingPrefix || ''}
                      onChange={e => setCurrentData({ ...currentData, process: { ...currentData.process, headingPrefix: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentData.process.headingHighlight || ''}
                      onChange={e => setCurrentData({ ...currentData, process: { ...currentData.process, headingHighlight: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={currentData.process.description || ''}
                    onChange={e => setCurrentData({ ...currentData, process: { ...currentData.process, description: e.target.value } })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                  />
                </div>

                {/* Steps CRUD */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Process Steps</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const prev = currentData.process.steps || [];
                        const stepNum = String(prev.length + 1).padStart(2, '0');
                        setCurrentData({
                          ...currentData,
                          process: {
                            ...currentData.process,
                            steps: [...prev, { step: stepNum, title: 'New Step', description: 'Step description.' }]
                          }
                        });
                      }}
                      className="px-3 py-1.5 bg-cyan-50 text-cyan-700 hover:bg-cyan-100 border border-cyan-200 rounded-lg text-xs font-bold flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Step
                    </button>
                  </div>

                  <div className="space-y-3">
                    {(currentData.process.steps || []).map((st, i) => (
                      <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 relative">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (currentData.process.steps || []).filter((_, idx) => idx !== i);
                            setCurrentData({ ...currentData, process: { ...currentData.process, steps: updated } });
                          }}
                          className="absolute top-3 right-3 text-red-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="grid grid-cols-4 gap-3 pr-8">
                          <div className="col-span-1">
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Step #</label>
                            <input
                              type="text"
                              value={st.step}
                              onChange={e => {
                                const list = [...(currentData.process.steps || [])];
                                list[i] = { ...list[i], step: e.target.value };
                                setCurrentData({ ...currentData, process: { ...currentData.process, steps: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            />
                          </div>
                          <div className="col-span-3">
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Title</label>
                            <input
                              type="text"
                              value={st.title}
                              onChange={e => {
                                const list = [...(currentData.process.steps || [])];
                                list[i] = { ...list[i], title: e.target.value };
                                setCurrentData({ ...currentData, process: { ...currentData.process, steps: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-1">Description</label>
                          <textarea
                            rows={2}
                            value={st.description}
                            onChange={e => {
                              const list = [...(currentData.process.steps || [])];
                              list[i] = { ...list[i], description: e.target.value };
                              setCurrentData({ ...currentData, process: { ...currentData.process, steps: list } });
                            }}
                            className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 9. Testimonials */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('testimonials')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-xs">TST</div>
                <div>
                  <h3 className="font-bold text-gray-900">9. Client Testimonials</h3>
                  <p className="text-xs text-gray-500">Client quotes, roles, star ratings, and location tags</p>
                </div>
              </div>
              {expandedSections.testimonials ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.testimonials && (
              <div className="p-6 space-y-5 border-t border-gray-100">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentData.testimonials.badge || ''}
                      onChange={e => setCurrentData({ ...currentData, testimonials: { ...currentData.testimonials, badge: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentData.testimonials.headingPrefix || ''}
                      onChange={e => setCurrentData({ ...currentData, testimonials: { ...currentData.testimonials, headingPrefix: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentData.testimonials.headingHighlight || ''}
                      onChange={e => setCurrentData({ ...currentData, testimonials: { ...currentData.testimonials, headingHighlight: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={currentData.testimonials.description || ''}
                    onChange={e => setCurrentData({ ...currentData, testimonials: { ...currentData.testimonials, description: e.target.value } })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                  />
                </div>

                {/* Testimonials List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Testimonial Cards</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const prev = currentData.testimonials.testimonials || [];
                        setCurrentData({
                          ...currentData,
                          testimonials: {
                            ...currentData.testimonials,
                            testimonials: [
                              ...prev,
                              {
                                name: 'New Client',
                                role: 'Managing Director',
                                feedback: 'Excellent results and professional communication throughout.',
                                stars: 5,
                                location: `${currentData.countryName}`
                              }
                            ]
                          }
                        });
                      }}
                      className="px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 rounded-lg text-xs font-bold flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Testimonial
                    </button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {(currentData.testimonials.testimonials || []).map((t, i) => (
                      <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 relative">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (currentData.testimonials.testimonials || []).filter((_, idx) => idx !== i);
                            setCurrentData({ ...currentData, testimonials: { ...currentData.testimonials, testimonials: updated } });
                          }}
                          className="absolute top-3 right-3 text-red-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="grid grid-cols-2 gap-2 pr-8">
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Name</label>
                            <input
                              type="text"
                              value={t.name}
                              onChange={e => {
                                const list = [...(currentData.testimonials.testimonials || [])];
                                list[i] = { ...list[i], name: e.target.value };
                                setCurrentData({ ...currentData, testimonials: { ...currentData.testimonials, testimonials: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Role / Company</label>
                            <input
                              type="text"
                              value={t.role}
                              onChange={e => {
                                const list = [...(currentData.testimonials.testimonials || [])];
                                list[i] = { ...list[i], role: e.target.value };
                                setCurrentData({ ...currentData, testimonials: { ...currentData.testimonials, testimonials: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Location</label>
                            <input
                              type="text"
                              value={t.location || ''}
                              onChange={e => {
                                const list = [...(currentData.testimonials.testimonials || [])];
                                list[i] = { ...list[i], location: e.target.value };
                                setCurrentData({ ...currentData, testimonials: { ...currentData.testimonials, testimonials: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Stars (1-5)</label>
                            <input
                              type="number"
                              min={1}
                              max={5}
                              value={t.stars}
                              onChange={e => {
                                const list = [...(currentData.testimonials.testimonials || [])];
                                list[i] = { ...list[i], stars: parseInt(e.target.value) || 5 };
                                setCurrentData({ ...currentData, testimonials: { ...currentData.testimonials, testimonials: list } });
                              }}
                              className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-1">Feedback Quote</label>
                          <textarea
                            rows={2}
                            value={t.feedback}
                            onChange={e => {
                              const list = [...(currentData.testimonials.testimonials || [])];
                              list[i] = { ...list[i], feedback: e.target.value };
                              setCurrentData({ ...currentData, testimonials: { ...currentData.testimonials, testimonials: list } });
                            }}
                            className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 10. FAQs */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('faqs')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center font-bold text-xs">FAQ</div>
                <div>
                  <h3 className="font-bold text-gray-900">10. Frequently Asked Questions</h3>
                  <p className="text-xs text-gray-500">FAQ accordion items, answers, and header copy</p>
                </div>
              </div>
              {expandedSections.faqs ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.faqs && (
              <div className="p-6 space-y-5 border-t border-gray-100">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentData.faqs.badge || ''}
                      onChange={e => setCurrentData({ ...currentData, faqs: { ...currentData.faqs, badge: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentData.faqs.headingPrefix || ''}
                      onChange={e => setCurrentData({ ...currentData, faqs: { ...currentData.faqs, headingPrefix: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentData.faqs.headingHighlight || ''}
                      onChange={e => setCurrentData({ ...currentData, faqs: { ...currentData.faqs, headingHighlight: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={currentData.faqs.description || ''}
                    onChange={e => setCurrentData({ ...currentData, faqs: { ...currentData.faqs, description: e.target.value } })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                  />
                </div>

                {/* FAQs List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Questions & Answers</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const prev = currentData.faqs.faqs || [];
                        setCurrentData({
                          ...currentData,
                          faqs: {
                            ...currentData.faqs,
                            faqs: [...prev, { q: 'New Question?', a: 'Detailed answer.' }]
                          }
                        });
                      }}
                      className="px-3 py-1.5 bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200 rounded-lg text-xs font-bold flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Question
                    </button>
                  </div>

                  <div className="space-y-3">
                    {(currentData.faqs.faqs || []).map((faq, i) => (
                      <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 relative">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (currentData.faqs.faqs || []).filter((_, idx) => idx !== i);
                            setCurrentData({ ...currentData, faqs: { ...currentData.faqs, faqs: updated } });
                          }}
                          className="absolute top-3 right-3 text-red-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="pr-8">
                          <label className="block text-[11px] font-semibold text-gray-600 mb-1">Question</label>
                          <input
                            type="text"
                            value={faq.q}
                            onChange={e => {
                              const list = [...(currentData.faqs.faqs || [])];
                              list[i] = { ...list[i], q: e.target.value };
                              setCurrentData({ ...currentData, faqs: { ...currentData.faqs, faqs: list } });
                            }}
                            className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-1">Answer</label>
                          <textarea
                            rows={2}
                            value={faq.a}
                            onChange={e => {
                              const list = [...(currentData.faqs.faqs || [])];
                              list[i] = { ...list[i], a: e.target.value };
                              setCurrentData({ ...currentData, faqs: { ...currentData.faqs, faqs: list } });
                            }}
                            className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 11. CTA Banner & Contacts */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('cta')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-pink-100 text-pink-600 flex items-center justify-center font-bold text-xs">CTA</div>
                <div>
                  <h3 className="font-bold text-gray-900">11. CTA Banner & Local Office Contact Details</h3>
                  <p className="text-xs text-gray-500">Contact phone numbers, office addresses, email, and inquiry links</p>
                </div>
              </div>
              {expandedSections.cta ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.cta && (
              <div className="p-6 space-y-5 border-t border-gray-100">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentData.ctaBanner.headingPrefix || ''}
                      onChange={e => setCurrentData({ ...currentData, ctaBanner: { ...currentData.ctaBanner, headingPrefix: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentData.ctaBanner.headingHighlight || ''}
                      onChange={e => setCurrentData({ ...currentData, ctaBanner: { ...currentData.ctaBanner, headingHighlight: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Description Paragraph</label>
                  <textarea
                    rows={2}
                    value={currentData.ctaBanner.description || ''}
                    onChange={e => setCurrentData({ ...currentData, ctaBanner: { ...currentData.ctaBanner, description: e.target.value } })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Primary CTA Text</label>
                    <input
                      type="text"
                      value={currentData.ctaBanner.primaryCtaText || ''}
                      onChange={e => setCurrentData({ ...currentData, ctaBanner: { ...currentData.ctaBanner, primaryCtaText: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Primary CTA Link</label>
                    <input
                      type="text"
                      value={currentData.ctaBanner.primaryCtaLink || ''}
                      onChange={e => setCurrentData({ ...currentData, ctaBanner: { ...currentData.ctaBanner, primaryCtaLink: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Secondary CTA Text</label>
                    <input
                      type="text"
                      value={currentData.ctaBanner.secondaryCtaText || ''}
                      onChange={e => setCurrentData({ ...currentData, ctaBanner: { ...currentData.ctaBanner, secondaryCtaText: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Secondary CTA Link</label>
                    <input
                      type="text"
                      value={currentData.ctaBanner.secondaryCtaLink || ''}
                      onChange={e => setCurrentData({ ...currentData, ctaBanner: { ...currentData.ctaBanner, secondaryCtaLink: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Local Phone Number</label>
                    <input
                      type="text"
                      value={currentData.ctaBanner.localPhone || ''}
                      onChange={e => setCurrentData({ ...currentData, ctaBanner: { ...currentData.ctaBanner, localPhone: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">India Phone Number</label>
                    <input
                      type="text"
                      value={currentData.ctaBanner.indiaPhone || ''}
                      onChange={e => setCurrentData({ ...currentData, ctaBanner: { ...currentData.ctaBanner, indiaPhone: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Address</label>
                    <input
                      type="text"
                      value={currentData.ctaBanner.email || ''}
                      onChange={e => setCurrentData({ ...currentData, ctaBanner: { ...currentData.ctaBanner, email: e.target.value } })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-2">
                    <label className="block text-xs font-bold text-gray-700 uppercase">Local Office</label>
                    <input
                      type="text"
                      value={currentData.ctaBanner.localOffice?.label || ''}
                      onChange={e => setCurrentData({
                        ...currentData,
                        ctaBanner: {
                          ...currentData.ctaBanner,
                          localOffice: {
                            label: e.target.value,
                            address: currentData.ctaBanner.localOffice?.address || ''
                          }
                        }
                      })}
                      placeholder="Label (e.g. Indiana Office)"
                      className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs"
                    />
                    <textarea
                      rows={2}
                      value={currentData.ctaBanner.localOffice?.address || ''}
                      onChange={e => setCurrentData({
                        ...currentData,
                        ctaBanner: {
                          ...currentData.ctaBanner,
                          localOffice: {
                            label: currentData.ctaBanner.localOffice?.label || '',
                            address: e.target.value
                          }
                        }
                      })}
                      placeholder="Address"
                      className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs"
                    />
                  </div>

                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-2">
                    <label className="block text-xs font-bold text-gray-700 uppercase">India Head Office</label>
                    <input
                      type="text"
                      value={currentData.ctaBanner.indiaOffice?.label || ''}
                      onChange={e => setCurrentData({
                        ...currentData,
                        ctaBanner: {
                          ...currentData.ctaBanner,
                          indiaOffice: {
                            label: e.target.value,
                            address: currentData.ctaBanner.indiaOffice?.address || ''
                          }
                        }
                      })}
                      placeholder="Label (e.g. India Head Office)"
                      className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs"
                    />
                    <textarea
                      rows={2}
                      value={currentData.ctaBanner.indiaOffice?.address || ''}
                      onChange={e => setCurrentData({
                        ...currentData,
                        ctaBanner: {
                          ...currentData.ctaBanner,
                          indiaOffice: {
                            label: currentData.ctaBanner.indiaOffice?.label || '',
                            address: e.target.value
                          }
                        }
                      })}
                      placeholder="Address"
                      className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
          SUB-PAGE EDITING (Web Dev, Digital Marketing, SEO)
      ========================================================================= */}
      {activeSubTab !== 'main' && (
        <div className="space-y-4">
          {/* Subpage Header Banner */}
          <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border border-blue-200 rounded-2xl p-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-blue-900 text-lg flex items-center gap-2">
                <span>Editing: {activeSubTab === 'webDev' ? 'Web Development Page' : activeSubTab === 'digitalMarketing' ? 'Digital Marketing Page' : 'SEO Services Page'}</span>
                <span className="text-base">{currentData.flag}</span>
              </h3>
              <p className="text-xs text-blue-700 mt-0.5">
                URL: <code className="bg-white/80 px-2 py-0.5 rounded font-mono text-blue-800">{getActiveLiveUrl()}</code>
              </p>
            </div>
            <a
              href={getActiveLiveUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow hover:bg-blue-700 transition-all"
            >
              <span>Preview Live</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* 1. Subpage SEO & Meta */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('subSeo')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-cyan-100 text-cyan-600 flex items-center justify-center font-bold text-xs">SEO</div>
                <div>
                  <h3 className="font-bold text-gray-900">1. Sub-Page SEO & Meta Tags</h3>
                  <p className="text-xs text-gray-500">Title tag, meta description, keywords, and canonical URL</p>
                </div>
              </div>
              {expandedSections.subSeo ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.subSeo && (
              <div className="p-6 space-y-4 border-t border-gray-100">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Meta Title</label>
                  <input
                    type="text"
                    value={currentSubPage.seo?.title || ''}
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({ ...prev, seo: { ...prev.seo, title: e.target.value } }));
                    }}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Meta Description</label>
                  <textarea
                    rows={2}
                    value={currentSubPage.seo?.description || ''}
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({ ...prev, seo: { ...prev.seo, description: e.target.value } }));
                    }}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Meta Keywords</label>
                    <input
                      type="text"
                      value={currentSubPage.seo?.keywords || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, seo: { ...prev.seo, keywords: e.target.value } }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Canonical URL</label>
                    <input
                      type="text"
                      value={currentSubPage.seo?.canonical || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, seo: { ...prev.seo, canonical: e.target.value } }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. Subpage Hero */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('subHero')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">HERO</div>
                <div>
                  <h3 className="font-bold text-gray-900">2. Sub-Page Hero Banner</h3>
                  <p className="text-xs text-gray-500">Hero title, highlight text, description, hero image, and CTA labels</p>
                </div>
              </div>
              {expandedSections.subHero ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.subHero && (
              <div className="p-6 space-y-4 border-t border-gray-100">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge Text</label>
                  <input
                    type="text"
                    value={currentSubPage.hero?.badge || ''}
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({ ...prev, hero: { ...prev.hero, badge: e.target.value } }));
                    }}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Title Prefix</label>
                    <input
                      type="text"
                      value={currentSubPage.hero?.titlePrefix || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, hero: { ...prev.hero, titlePrefix: e.target.value } }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Title Highlight (Gradient)</label>
                    <input
                      type="text"
                      value={currentSubPage.hero?.titleHighlight || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, hero: { ...prev.hero, titleHighlight: e.target.value } }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Title Suffix</label>
                    <input
                      type="text"
                      value={currentSubPage.hero?.titleSuffix || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, hero: { ...prev.hero, titleSuffix: e.target.value } }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Hero Description</label>
                  <textarea
                    rows={3}
                    value={currentSubPage.hero?.description || ''}
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({ ...prev, hero: { ...prev.hero, description: e.target.value } }));
                    }}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Primary CTA Button Text</label>
                    <input
                      type="text"
                      value={currentSubPage.hero?.primaryCtaText || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, hero: { ...prev.hero, primaryCtaText: e.target.value } }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Primary CTA Button Link</label>
                    <input
                      type="text"
                      value={currentSubPage.hero?.primaryCtaLink || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, hero: { ...prev.hero, primaryCtaLink: e.target.value } }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Secondary CTA Button Text</label>
                    <input
                      type="text"
                      value={currentSubPage.hero?.secondaryCtaText || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, hero: { ...prev.hero, secondaryCtaText: e.target.value } }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Secondary CTA Button Link</label>
                    <input
                      type="text"
                      value={currentSubPage.hero?.secondaryCtaLink || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, hero: { ...prev.hero, secondaryCtaLink: e.target.value } }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Hero Image URL</label>
                  <input
                    type="text"
                    value={currentSubPage.hero?.heroImage || ''}
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({ ...prev, hero: { ...prev.hero, heroImage: e.target.value } }));
                    }}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Floating Metric Badge Text</label>
                    <input
                      type="text"
                      value={currentSubPage.hero?.floatingBadgeText || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, hero: { ...prev.hero, floatingBadgeText: e.target.value } }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Floating Metric Badge Subtext</label>
                    <input
                      type="text"
                      value={currentSubPage.hero?.floatingBadgeSubtext || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, hero: { ...prev.hero, floatingBadgeSubtext: e.target.value } }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Tech / Keyword Stack Pills (Comma-separated)</label>
                  <input
                    type="text"
                    value={Array.isArray(currentSubPage.hero?.techPills) ? currentSubPage.hero.techPills.join(', ') : ''}
                    placeholder="e.g. React, Node.js, Python, TypeScript, AWS"
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      const pills = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                      updateSubPage(tabKey, prev => ({ ...prev, hero: { ...prev.hero, techPills: pills } }));
                    }}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* 3. Subpage Services Offerings */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('subServices')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs">SVC</div>
                <div>
                  <h3 className="font-bold text-gray-900">3. Services Offerings List ({currentSubPage.services?.services?.length || 0})</h3>
                  <p className="text-xs text-gray-500">Service cards, descriptions, icon names, and bullet items</p>
                </div>
              </div>
              {expandedSections.subServices ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.subServices && (
              <div className="p-6 space-y-4 border-t border-gray-100">
                <div className="grid md:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentSubPage.services?.badge || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, services: { ...prev.services, badge: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentSubPage.services?.headingPrefix || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, services: { ...prev.services, headingPrefix: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentSubPage.services?.headingHighlight || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, services: { ...prev.services, headingHighlight: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Suffix</label>
                    <input
                      type="text"
                      value={currentSubPage.services?.headingSuffix || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, services: { ...prev.services, headingSuffix: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={currentSubPage.services?.description || ''}
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({ ...prev, services: { ...prev.services, description: e.target.value } }));
                    }}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                  />
                </div>

                <div className="flex justify-between items-center pt-2">
                  <h4 className="text-xs font-bold text-gray-700 uppercase">Service Cards List</h4>
                  <button
                    type="button"
                    onClick={() => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({
                        ...prev,
                        services: {
                          ...prev.services,
                          services: [
                            ...prev.services.services,
                            { title: 'New Service', iconName: 'Code2', description: 'Service description...' }
                          ]
                        }
                      }));
                    }}
                    className="px-3 py-1.5 bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Service</span>
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {currentSubPage.services?.services?.map((svc, sIdx) => (
                    <div key={sIdx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 relative group">
                      <button
                        type="button"
                        onClick={() => {
                          const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                          updateSubPage(tabKey, prev => {
                            const newSvcs = prev.services.services.filter((_, idx) => idx !== sIdx);
                            return { ...prev, services: { ...prev.services, services: newSvcs } };
                          });
                        }}
                        className="absolute top-3 right-3 text-gray-400 hover:text-red-600 p-1 rounded-lg transition-colors"
                        title="Delete Service"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-3 gap-2 pr-6">
                        <div className="col-span-2">
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Title</label>
                          <input
                            type="text"
                            value={svc.title}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newSvcs = [...prev.services.services];
                                newSvcs[sIdx] = { ...newSvcs[sIdx], title: e.target.value };
                                return { ...prev, services: { ...prev.services, services: newSvcs } };
                              });
                            }}
                            className="w-full font-bold px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            placeholder="Service Title"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Icon Name</label>
                          <input
                            type="text"
                            value={svc.iconName || 'Code2'}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newSvcs = [...prev.services.services];
                                newSvcs[sIdx] = { ...newSvcs[sIdx], iconName: e.target.value };
                                return { ...prev, services: { ...prev.services, services: newSvcs } };
                              });
                            }}
                            className="w-full font-mono text-xs px-2 py-1.5 bg-white border border-gray-300 rounded-lg"
                            placeholder="e.g. Code2"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase">Description</label>
                        <textarea
                          rows={2}
                          value={svc.description}
                          onChange={e => {
                            const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                            updateSubPage(tabKey, prev => {
                              const newSvcs = [...prev.services.services];
                              newSvcs[sIdx] = { ...newSvcs[sIdx], description: e.target.value };
                              return { ...prev, services: { ...prev.services, services: newSvcs } };
                            });
                          }}
                          className="w-full text-xs px-3 py-1.5 bg-white border border-gray-300 rounded-lg"
                          placeholder="Service Description"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase">Bullet Points / Details (One per line or comma-separated)</label>
                        <textarea
                          rows={2}
                          value={Array.isArray(svc.details) ? svc.details.join('\n') : (typeof svc.details === 'string' ? svc.details : '')}
                          placeholder="Feature point 1&#10;Feature point 2"
                          onChange={e => {
                            const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                            const lines = e.target.value.split('\n').map(l => l.trim()).filter(Boolean);
                            updateSubPage(tabKey, prev => {
                              const newSvcs = [...prev.services.services];
                              newSvcs[sIdx] = { ...newSvcs[sIdx], details: lines };
                              return { ...prev, services: { ...prev.services, services: newSvcs } };
                            });
                          }}
                          className="w-full text-xs px-3 py-1.5 bg-white border border-gray-300 rounded-lg font-sans"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 4. Subpage Why Choose Us */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('subWhyChoose')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">WHY</div>
                <div>
                  <h3 className="font-bold text-gray-900">4. Why Choose Us Section ({currentSubPage.whyChoose?.features?.length || 0})</h3>
                  <p className="text-xs text-gray-500">Key differentiators, advantages, badges, and descriptions</p>
                </div>
              </div>
              {expandedSections.subWhyChoose ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.subWhyChoose && (
              <div className="p-6 space-y-4 border-t border-gray-100">
                <div className="grid md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentSubPage.whyChoose?.badge || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, whyChoose: { ...prev.whyChoose, badge: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentSubPage.whyChoose?.headingPrefix || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, whyChoose: { ...prev.whyChoose, headingPrefix: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentSubPage.whyChoose?.headingHighlight || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, whyChoose: { ...prev.whyChoose, headingHighlight: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={currentSubPage.whyChoose?.description || ''}
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({ ...prev, whyChoose: { ...prev.whyChoose, description: e.target.value } }));
                    }}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                  />
                </div>

                <div className="flex justify-between items-center pt-2">
                  <h4 className="text-xs font-bold text-gray-700 uppercase">Features List</h4>
                  <button
                    type="button"
                    onClick={() => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({
                        ...prev,
                        whyChoose: {
                          ...prev.whyChoose,
                          features: [
                            ...prev.whyChoose.features,
                            { title: 'New Advantage', iconName: 'ShieldCheck', description: 'Advantage description...' }
                          ]
                        }
                      }));
                    }}
                    className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Feature</span>
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {currentSubPage.whyChoose?.features?.map((feat, fIdx) => (
                    <div key={fIdx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 relative group">
                      <button
                        type="button"
                        onClick={() => {
                          const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                          updateSubPage(tabKey, prev => {
                            const newFeats = prev.whyChoose.features.filter((_, idx) => idx !== fIdx);
                            return { ...prev, whyChoose: { ...prev.whyChoose, features: newFeats } };
                          });
                        }}
                        className="absolute top-3 right-3 text-gray-400 hover:text-red-600 p-1 rounded-lg transition-colors"
                        title="Delete Feature"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-3 gap-2 pr-6">
                        <div className="col-span-2">
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Title</label>
                          <input
                            type="text"
                            value={feat.title}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newFeats = [...prev.whyChoose.features];
                                newFeats[fIdx] = { ...newFeats[fIdx], title: e.target.value };
                                return { ...prev, whyChoose: { ...prev.whyChoose, features: newFeats } };
                              });
                            }}
                            className="w-full font-bold px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            placeholder="Feature Title"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Icon Name</label>
                          <input
                            type="text"
                            value={feat.iconName || 'Target'}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newFeats = [...prev.whyChoose.features];
                                newFeats[fIdx] = { ...newFeats[fIdx], iconName: e.target.value };
                                return { ...prev, whyChoose: { ...prev.whyChoose, features: newFeats } };
                              });
                            }}
                            className="w-full font-mono text-xs px-2 py-1.5 bg-white border border-gray-300 rounded-lg"
                            placeholder="e.g. Target"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase">Description</label>
                        <textarea
                          rows={2}
                          value={feat.description}
                          onChange={e => {
                            const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                            updateSubPage(tabKey, prev => {
                              const newFeats = [...prev.whyChoose.features];
                              newFeats[fIdx] = { ...newFeats[fIdx], description: e.target.value };
                              return { ...prev, whyChoose: { ...prev.whyChoose, features: newFeats } };
                            });
                          }}
                          className="w-full text-xs px-3 py-1.5 bg-white border border-gray-300 rounded-lg"
                          placeholder="Feature Description"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 5. Subpage Technologies & Stack */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('subTechnologies')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center font-bold text-xs">TECH</div>
                <div>
                  <h3 className="font-bold text-gray-900">5. Technologies / Tools / Platforms ({currentSubPage.technologies?.technologies?.length || 0})</h3>
                  <p className="text-xs text-gray-500">Frameworks, platforms, audit tools, and feature bullet lists</p>
                </div>
              </div>
              {expandedSections.subTechnologies ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.subTechnologies && (
              <div className="p-6 space-y-4 border-t border-gray-100">
                <div className="grid md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentSubPage.technologies?.badge || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, technologies: { ...prev.technologies, badge: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentSubPage.technologies?.headingPrefix || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, technologies: { ...prev.technologies, headingPrefix: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentSubPage.technologies?.headingHighlight || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, technologies: { ...prev.technologies, headingHighlight: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={currentSubPage.technologies?.description || ''}
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({ ...prev, technologies: { ...prev.technologies, description: e.target.value } }));
                    }}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                  />
                </div>

                <div className="flex justify-between items-center pt-2">
                  <h4 className="text-xs font-bold text-gray-700 uppercase">Technology / Tool Cards</h4>
                  <button
                    type="button"
                    onClick={() => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({
                        ...prev,
                        technologies: {
                          ...prev.technologies,
                          technologies: [
                            ...prev.technologies.technologies,
                            { name: 'New Tech', iconName: 'Code2', color: 'from-blue-500 to-indigo-600', features: ['Feature 1', 'Feature 2'] }
                          ]
                        }
                      }));
                    }}
                    className="px-3 py-1.5 bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Technology / Tool</span>
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {currentSubPage.technologies?.technologies?.map((tech, tIdx) => (
                    <div key={tIdx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 relative group">
                      <button
                        type="button"
                        onClick={() => {
                          const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                          updateSubPage(tabKey, prev => {
                            const newTechs = prev.technologies.technologies.filter((_, idx) => idx !== tIdx);
                            return { ...prev, technologies: { ...prev.technologies, technologies: newTechs } };
                          });
                        }}
                        className="absolute top-3 right-3 text-gray-400 hover:text-red-600 p-1 rounded-lg transition-colors"
                        title="Delete Tech"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-3 gap-2 pr-6">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Name</label>
                          <input
                            type="text"
                            value={tech.name}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newTechs = [...prev.technologies.technologies];
                                newTechs[tIdx] = { ...newTechs[tIdx], name: e.target.value };
                                return { ...prev, technologies: { ...prev.technologies, technologies: newTechs } };
                              });
                            }}
                            className="w-full font-bold px-2 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            placeholder="Tech Name"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Icon</label>
                          <input
                            type="text"
                            value={tech.iconName || 'Code2'}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newTechs = [...prev.technologies.technologies];
                                newTechs[tIdx] = { ...newTechs[tIdx], iconName: e.target.value };
                                return { ...prev, technologies: { ...prev.technologies, technologies: newTechs } };
                              });
                            }}
                            className="w-full font-mono text-xs px-2 py-1.5 bg-white border border-gray-300 rounded-lg"
                            placeholder="e.g. Code2"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Color Gradient</label>
                          <input
                            type="text"
                            value={tech.color || 'from-blue-500 to-indigo-600'}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newTechs = [...prev.technologies.technologies];
                                newTechs[tIdx] = { ...newTechs[tIdx], color: e.target.value };
                                return { ...prev, technologies: { ...prev.technologies, technologies: newTechs } };
                              });
                            }}
                            className="w-full text-xs px-2 py-1.5 bg-white border border-gray-300 rounded-lg font-mono"
                            placeholder="from-blue-500 to-indigo-600"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase">Features Bullet List (One per line or comma-separated)</label>
                        <textarea
                          rows={2}
                          value={Array.isArray(tech.features) ? tech.features.join('\n') : ''}
                          placeholder="Feature 1&#10;Feature 2"
                          onChange={e => {
                            const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                            const lines = e.target.value.split('\n').map(l => l.trim()).filter(Boolean);
                            updateSubPage(tabKey, prev => {
                              const newTechs = [...prev.technologies.technologies];
                              newTechs[tIdx] = { ...newTechs[tIdx], features: lines };
                              return { ...prev, technologies: { ...prev.technologies, technologies: newTechs } };
                            });
                          }}
                          className="w-full text-xs px-3 py-1.5 bg-white border border-gray-300 rounded-lg font-sans"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 6. Subpage Industries We Serve */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('subIndustries')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-xs">IND</div>
                <div>
                  <h3 className="font-bold text-gray-900">6. Industries We Serve ({currentSubPage.industries?.industries?.length || 0})</h3>
                  <p className="text-xs text-gray-500">Industry verticals, descriptions, and specific feature detail bullets</p>
                </div>
              </div>
              {expandedSections.subIndustries ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.subIndustries && (
              <div className="p-6 space-y-4 border-t border-gray-100">
                <div className="grid md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentSubPage.industries?.badge || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, industries: { ...prev.industries, badge: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentSubPage.industries?.headingPrefix || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, industries: { ...prev.industries, headingPrefix: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentSubPage.industries?.headingHighlight || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, industries: { ...prev.industries, headingHighlight: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={currentSubPage.industries?.description || ''}
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({ ...prev, industries: { ...prev.industries, description: e.target.value } }));
                    }}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                  />
                </div>

                <div className="flex justify-between items-center pt-2">
                  <h4 className="text-xs font-bold text-gray-700 uppercase">Industries List</h4>
                  <button
                    type="button"
                    onClick={() => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({
                        ...prev,
                        industries: {
                          ...prev.industries,
                          industries: [
                            ...prev.industries.industries,
                            { title: 'New Industry', iconName: 'Building2', description: 'Industry description...', details: ['Detail point 1', 'Detail point 2'] }
                          ]
                        }
                      }));
                    }}
                    className="px-3 py-1.5 bg-orange-50 text-orange-700 hover:bg-orange-100 border border-orange-200 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Industry</span>
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {currentSubPage.industries?.industries?.map((ind, iIdx) => (
                    <div key={iIdx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 relative group">
                      <button
                        type="button"
                        onClick={() => {
                          const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                          updateSubPage(tabKey, prev => {
                            const newInds = prev.industries.industries.filter((_, idx) => idx !== iIdx);
                            return { ...prev, industries: { ...prev.industries, industries: newInds } };
                          });
                        }}
                        className="absolute top-3 right-3 text-gray-400 hover:text-red-600 p-1 rounded-lg transition-colors"
                        title="Delete Industry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-3 gap-2 pr-6">
                        <div className="col-span-2">
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Title</label>
                          <input
                            type="text"
                            value={ind.title}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newInds = [...prev.industries.industries];
                                newInds[iIdx] = { ...newInds[iIdx], title: e.target.value };
                                return { ...prev, industries: { ...prev.industries, industries: newInds } };
                              });
                            }}
                            className="w-full font-bold px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            placeholder="Industry Name"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Icon</label>
                          <input
                            type="text"
                            value={ind.iconName || 'Building2'}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newInds = [...prev.industries.industries];
                                newInds[iIdx] = { ...newInds[iIdx], iconName: e.target.value };
                                return { ...prev, industries: { ...prev.industries, industries: newInds } };
                              });
                            }}
                            className="w-full font-mono text-xs px-2 py-1.5 bg-white border border-gray-300 rounded-lg"
                            placeholder="e.g. Building2"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase">Description</label>
                        <textarea
                          rows={2}
                          value={ind.description}
                          onChange={e => {
                            const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                            updateSubPage(tabKey, prev => {
                              const newInds = [...prev.industries.industries];
                              newInds[iIdx] = { ...newInds[iIdx], description: e.target.value };
                              return { ...prev, industries: { ...prev.industries, industries: newInds } };
                            });
                          }}
                          className="w-full text-xs px-3 py-1.5 bg-white border border-gray-300 rounded-lg"
                          placeholder="Industry Description"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase">Details / Bullet Items (One per line or comma-separated)</label>
                        <textarea
                          rows={2}
                          value={Array.isArray(ind.details) ? ind.details.join('\n') : (typeof ind.details === 'string' ? ind.details : '')}
                          placeholder="Bullet detail 1&#10;Bullet detail 2"
                          onChange={e => {
                            const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                            const lines = e.target.value.split('\n').map(l => l.trim()).filter(Boolean);
                            updateSubPage(tabKey, prev => {
                              const newInds = [...prev.industries.industries];
                              newInds[iIdx] = { ...newInds[iIdx], details: lines };
                              return { ...prev, industries: { ...prev.industries, industries: newInds } };
                            });
                          }}
                          className="w-full text-xs px-3 py-1.5 bg-white border border-gray-300 rounded-lg font-sans"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 7. Subpage Process Steps */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('subProcess')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">PROC</div>
                <div>
                  <h3 className="font-bold text-gray-900">7. Process Steps & Methodology ({currentSubPage.process?.steps?.length || 0})</h3>
                  <p className="text-xs text-gray-500">Step sequence numbers, step titles, and methodology descriptions</p>
                </div>
              </div>
              {expandedSections.subProcess ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.subProcess && (
              <div className="p-6 space-y-4 border-t border-gray-100">
                <div className="grid md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentSubPage.process?.badge || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, process: { ...prev.process, badge: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentSubPage.process?.headingPrefix || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, process: { ...prev.process, headingPrefix: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentSubPage.process?.headingHighlight || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, process: { ...prev.process, headingHighlight: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={currentSubPage.process?.description || ''}
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({ ...prev, process: { ...prev.process, description: e.target.value } }));
                    }}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                  />
                </div>

                <div className="flex justify-between items-center pt-2">
                  <h4 className="text-xs font-bold text-gray-700 uppercase">Process Steps</h4>
                  <button
                    type="button"
                    onClick={() => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => {
                        const nextNum = String(prev.process.steps.length + 1).padStart(2, '0');
                        return {
                          ...prev,
                          process: {
                            ...prev.process,
                            steps: [
                              ...prev.process.steps,
                              { step: nextNum, title: 'New Process Step', description: 'Step description...' }
                            ]
                          }
                        };
                      });
                    }}
                    className="px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Step</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {currentSubPage.process?.steps?.map((st, pIdx) => (
                    <div key={pIdx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 relative group">
                      <button
                        type="button"
                        onClick={() => {
                          const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                          updateSubPage(tabKey, prev => {
                            const newSteps = prev.process.steps.filter((_, idx) => idx !== pIdx);
                            return { ...prev, process: { ...prev.process, steps: newSteps } };
                          });
                        }}
                        className="absolute top-3 right-3 text-gray-400 hover:text-red-600 p-1 rounded-lg transition-colors"
                        title="Delete Step"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-4 gap-3 pr-6">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Step #</label>
                          <input
                            type="text"
                            value={st.step}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newSteps = [...prev.process.steps];
                                newSteps[pIdx] = { ...newSteps[pIdx], step: e.target.value };
                                return { ...prev, process: { ...prev.process, steps: newSteps } };
                              });
                            }}
                            className="w-full font-mono font-bold px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            placeholder="01"
                          />
                        </div>
                        <div className="col-span-3">
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Step Title</label>
                          <input
                            type="text"
                            value={st.title}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newSteps = [...prev.process.steps];
                                newSteps[pIdx] = { ...newSteps[pIdx], title: e.target.value };
                                return { ...prev, process: { ...prev.process, steps: newSteps } };
                              });
                            }}
                            className="w-full font-bold px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            placeholder="Step Title"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase">Step Description</label>
                        <textarea
                          rows={2}
                          value={st.description}
                          onChange={e => {
                            const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                            updateSubPage(tabKey, prev => {
                              const newSteps = [...prev.process.steps];
                              newSteps[pIdx] = { ...newSteps[pIdx], description: e.target.value };
                              return { ...prev, process: { ...prev.process, steps: newSteps } };
                            });
                          }}
                          className="w-full text-xs px-3 py-1.5 bg-white border border-gray-300 rounded-lg"
                          placeholder="Step Description"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 8. Subpage Testimonials */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('subTestimonials')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-xs">REV</div>
                <div>
                  <h3 className="font-bold text-gray-900">8. Client Testimonials & Reviews ({currentSubPage.testimonials?.testimonials?.length || 0})</h3>
                  <p className="text-xs text-gray-500">Client names, roles, feedback quotes, star ratings, and locations</p>
                </div>
              </div>
              {expandedSections.subTestimonials ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.subTestimonials && (
              <div className="p-6 space-y-4 border-t border-gray-100">
                <div className="grid md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentSubPage.testimonials?.badge || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, testimonials: { ...prev.testimonials, badge: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentSubPage.testimonials?.headingPrefix || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, testimonials: { ...prev.testimonials, headingPrefix: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentSubPage.testimonials?.headingHighlight || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, testimonials: { ...prev.testimonials, headingHighlight: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={currentSubPage.testimonials?.description || ''}
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({ ...prev, testimonials: { ...prev.testimonials, description: e.target.value } }));
                    }}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                  />
                </div>

                <div className="flex justify-between items-center pt-2">
                  <h4 className="text-xs font-bold text-gray-700 uppercase">Testimonials List</h4>
                  <button
                    type="button"
                    onClick={() => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({
                        ...prev,
                        testimonials: {
                          ...prev.testimonials,
                          testimonials: [
                            ...prev.testimonials.testimonials,
                            { name: 'Client Name', role: 'Business Owner', feedback: 'Great service and communication!', stars: 5, location: `${currentData.countryName} ${currentData.flag}` }
                          ]
                        }
                      }));
                    }}
                    className="px-3 py-1.5 bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Testimonial</span>
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {currentSubPage.testimonials?.testimonials?.map((t, tIdx) => (
                    <div key={tIdx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 relative group">
                      <button
                        type="button"
                        onClick={() => {
                          const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                          updateSubPage(tabKey, prev => {
                            const newTests = prev.testimonials.testimonials.filter((_, idx) => idx !== tIdx);
                            return { ...prev, testimonials: { ...prev.testimonials, testimonials: newTests } };
                          });
                        }}
                        className="absolute top-3 right-3 text-gray-400 hover:text-red-600 p-1 rounded-lg transition-colors"
                        title="Delete Testimonial"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-3 gap-2 pr-6">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Client Name</label>
                          <input
                            type="text"
                            value={t.name}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newTests = [...prev.testimonials.testimonials];
                                newTests[tIdx] = { ...newTests[tIdx], name: e.target.value };
                                return { ...prev, testimonials: { ...prev.testimonials, testimonials: newTests } };
                              });
                            }}
                            className="w-full font-bold px-2 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Role / Company</label>
                          <input
                            type="text"
                            value={t.role}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newTests = [...prev.testimonials.testimonials];
                                newTests[tIdx] = { ...newTests[tIdx], role: e.target.value };
                                return { ...prev, testimonials: { ...prev.testimonials, testimonials: newTests } };
                              });
                            }}
                            className="w-full text-xs px-2 py-1.5 bg-white border border-gray-300 rounded-lg"
                            placeholder="CTO, Tech Co"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase">Stars (1-5)</label>
                          <input
                            type="number"
                            min="1"
                            max="5"
                            value={t.stars || 5}
                            onChange={e => {
                              const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                              updateSubPage(tabKey, prev => {
                                const newTests = [...prev.testimonials.testimonials];
                                newTests[tIdx] = { ...newTests[tIdx], stars: parseInt(e.target.value) || 5 };
                                return { ...prev, testimonials: { ...prev.testimonials, testimonials: newTests } };
                              });
                            }}
                            className="w-full font-bold px-2 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase">Feedback Quote</label>
                        <textarea
                          rows={2}
                          value={t.feedback}
                          onChange={e => {
                            const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                            updateSubPage(tabKey, prev => {
                              const newTests = [...prev.testimonials.testimonials];
                              newTests[tIdx] = { ...newTests[tIdx], feedback: e.target.value };
                              return { ...prev, testimonials: { ...prev.testimonials, testimonials: newTests } };
                            });
                          }}
                          className="w-full text-xs px-3 py-1.5 bg-white border border-gray-300 rounded-lg italic"
                          placeholder="Feedback quote..."
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase">Location</label>
                        <input
                          type="text"
                          value={t.location || ''}
                          onChange={e => {
                            const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                            updateSubPage(tabKey, prev => {
                              const newTests = [...prev.testimonials.testimonials];
                              newTests[tIdx] = { ...newTests[tIdx], location: e.target.value };
                              return { ...prev, testimonials: { ...prev.testimonials, testimonials: newTests } };
                            });
                          }}
                          className="w-full text-xs px-3 py-1.5 bg-white border border-gray-300 rounded-lg"
                          placeholder="e.g. Indiana, USA"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 9. Subpage FAQs */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('subFaqs')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-pink-100 text-pink-600 flex items-center justify-center font-bold text-xs">FAQ</div>
                <div>
                  <h3 className="font-bold text-gray-900">9. Frequently Asked Questions (FAQs) ({currentSubPage.faqs?.faqs?.length || 0})</h3>
                  <p className="text-xs text-gray-500">Subpage question & answer accordion items</p>
                </div>
              </div>
              {expandedSections.subFaqs ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.subFaqs && (
              <div className="p-6 space-y-4 border-t border-gray-100">
                <div className="grid md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Badge</label>
                    <input
                      type="text"
                      value={currentSubPage.faqs?.badge || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, faqs: { ...prev.faqs, badge: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentSubPage.faqs?.headingPrefix || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, faqs: { ...prev.faqs, headingPrefix: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentSubPage.faqs?.headingHighlight || ''}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({ ...prev, faqs: { ...prev.faqs, headingHighlight: e.target.value } }));
                      }}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={currentSubPage.faqs?.description || ''}
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({ ...prev, faqs: { ...prev.faqs, description: e.target.value } }));
                    }}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                  />
                </div>

                <div className="flex justify-between items-center pt-2">
                  <h4 className="text-xs font-bold text-gray-700 uppercase">FAQs List</h4>
                  <button
                    type="button"
                    onClick={() => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({
                        ...prev,
                        faqs: {
                          ...prev.faqs,
                          faqs: [
                            ...prev.faqs.faqs,
                            { q: 'New question here?', a: 'Detailed answer here...' }
                          ]
                        }
                      }));
                    }}
                    className="px-3 py-1.5 bg-pink-50 text-pink-700 hover:bg-pink-100 border border-pink-200 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add FAQ</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {currentSubPage.faqs?.faqs?.map((faq, fIdx) => (
                    <div key={fIdx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 relative group">
                      <button
                        type="button"
                        onClick={() => {
                          const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                          updateSubPage(tabKey, prev => {
                            const newFaqs = prev.faqs.faqs.filter((_, idx) => idx !== fIdx);
                            return { ...prev, faqs: { ...prev.faqs, faqs: newFaqs } };
                          });
                        }}
                        className="absolute top-3 right-3 text-gray-400 hover:text-red-600 p-1 rounded-lg transition-colors"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="pr-6">
                        <label className="block text-[10px] font-bold text-gray-500 uppercase">Question (Q)</label>
                        <input
                          type="text"
                          value={faq.q}
                          onChange={e => {
                            const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                            updateSubPage(tabKey, prev => {
                              const newFaqs = [...prev.faqs.faqs];
                              newFaqs[fIdx] = { ...newFaqs[fIdx], q: e.target.value };
                              return { ...prev, faqs: { ...prev.faqs, faqs: newFaqs } };
                            });
                          }}
                          className="w-full font-bold px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm"
                          placeholder="Question?"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase">Answer (A)</label>
                        <textarea
                          rows={3}
                          value={faq.a}
                          onChange={e => {
                            const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                            updateSubPage(tabKey, prev => {
                              const newFaqs = [...prev.faqs.faqs];
                              newFaqs[fIdx] = { ...newFaqs[fIdx], a: e.target.value };
                              return { ...prev, faqs: { ...prev.faqs, faqs: newFaqs } };
                            });
                          }}
                          className="w-full text-xs px-3 py-1.5 bg-white border border-gray-300 rounded-lg"
                          placeholder="Answer..."
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 10. Subpage CTA Banner */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection('subCta')}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-xs">CTA</div>
                <div>
                  <h3 className="font-bold text-gray-900">10. Sub-Page Call to Action (CTA) Banner</h3>
                  <p className="text-xs text-gray-500">CTA headline, description text, and inquiry buttons</p>
                </div>
              </div>
              {expandedSections.subCta ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {expandedSections.subCta && (
              <div className="p-6 space-y-4 border-t border-gray-100">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Prefix</label>
                    <input
                      type="text"
                      value={currentSubPage.ctaBanner?.headingPrefix || 'Ready to Grow Your Business in '}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({
                          ...prev,
                          ctaBanner: {
                            ...(prev.ctaBanner || (currentData.ctaBanner as any)),
                            headingPrefix: e.target.value
                          }
                        }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Heading Highlight</label>
                    <input
                      type="text"
                      value={currentSubPage.ctaBanner?.headingHighlight || `${currentData.countryName}?`}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({
                          ...prev,
                          ctaBanner: {
                            ...(prev.ctaBanner || (currentData.ctaBanner as any)),
                            headingHighlight: e.target.value
                          }
                        }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">CTA Description</label>
                  <textarea
                    rows={2}
                    value={currentSubPage.ctaBanner?.description || ''}
                    onChange={e => {
                      const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                      updateSubPage(tabKey, prev => ({
                        ...prev,
                        ctaBanner: {
                          ...(prev.ctaBanner || (currentData.ctaBanner as any)),
                          description: e.target.value
                        }
                      }));
                    }}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Primary Button Text</label>
                    <input
                      type="text"
                      value={currentSubPage.ctaBanner?.primaryCtaText || 'Get Free Consultation'}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({
                          ...prev,
                          ctaBanner: {
                            ...(prev.ctaBanner || (currentData.ctaBanner as any)),
                            primaryCtaText: e.target.value
                          }
                        }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Primary Button Link</label>
                    <input
                      type="text"
                      value={currentSubPage.ctaBanner?.primaryCtaLink || '#contact'}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({
                          ...prev,
                          ctaBanner: {
                            ...(prev.ctaBanner || (currentData.ctaBanner as any)),
                            primaryCtaLink: e.target.value
                          }
                        }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Secondary Button Text</label>
                    <input
                      type="text"
                      value={currentSubPage.ctaBanner?.secondaryCtaText || `Contact Our ${currentData.countryName} Team`}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({
                          ...prev,
                          ctaBanner: {
                            ...(prev.ctaBanner || (currentData.ctaBanner as any)),
                            secondaryCtaText: e.target.value
                          }
                        }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Secondary Button Link</label>
                    <input
                      type="text"
                      value={currentSubPage.ctaBanner?.secondaryCtaLink || '/contact'}
                      onChange={e => {
                        const tabKey = activeSubTab === 'webDev' ? 'webDev' : activeSubTab === 'digitalMarketing' ? 'digitalMarketing' : 'seoPage';
                        updateSubPage(tabKey, prev => ({
                          ...prev,
                          ctaBanner: {
                            ...(prev.ctaBanner || (currentData.ctaBanner as any)),
                            secondaryCtaLink: e.target.value
                          }
                        }));
                      }}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sticky Save Bar */}
      <div className="sticky bottom-6 z-40 bg-white/95 backdrop-blur-md border border-gray-200 p-4 rounded-2xl shadow-xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Sparkles className="w-4 h-4 text-violet-600" />
          <span>Country: <strong className="text-gray-900">{currentData.countryName} {currentData.flag}</strong></span>
          <span>·</span>
          <span>Active Tab: <strong className="text-violet-600 uppercase">{activeSubTab}</strong></span>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="px-8 py-3 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 text-white font-bold rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:-translate-y-0.5 transition-all flex items-center gap-2 disabled:opacity-50"
        >
          <Save className="w-5 h-5" />
          <span>{saving ? 'Saving All Pages...' : 'Save All Changes'}</span>
        </button>
      </div>

      {/* + Add New Country Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-gray-100"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center text-white font-bold">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Create New Country & Sub-Pages</h3>
                  <p className="text-xs text-gray-500">Auto-generates Main, Web Dev, Digital Marketing, and SEO pages</p>
                </div>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600 p-1 rounded-lg">✕</button>
            </div>

            <form onSubmit={handleCreateNewCountry} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Country Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Germany, Australia, Canada, UAE"
                  value={newCountryForm.countryName}
                  onChange={e => setNewCountryForm({ ...newCountryForm, countryName: e.target.value })}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Flag Emoji</label>
                  <input
                    type="text"
                    placeholder="🇩🇪"
                    value={newCountryForm.flag}
                    onChange={e => setNewCountryForm({ ...newCountryForm, flag: e.target.value })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">URL Slug</label>
                  <input
                    type="text"
                    placeholder="e.g. germany"
                    value={newCountryForm.slug}
                    onChange={e => setNewCountryForm({ ...newCountryForm, slug: e.target.value })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Office City / Hub</label>
                <input
                  type="text"
                  placeholder="e.g. Berlin, Munich, Sydney"
                  value={newCountryForm.officeCity}
                  onChange={e => setNewCountryForm({ ...newCountryForm, officeCity: e.target.value })}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-violet-500 outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 text-gray-600 hover:bg-gray-100 rounded-xl text-sm font-semibold transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Create All 4 Pages</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
