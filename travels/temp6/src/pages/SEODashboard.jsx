import { useState } from 'react';
import { Check, Copy, Search, ShieldAlert, AlertCircle, Sparkles, ExternalLink } from 'lucide-react';
import seoMetadata from '../data/seoMetadata';
import './PageBase.css';
import './SEODashboard.css';

export default function SEODashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedStates, setCopiedStates] = useState({});

  const handleCopy = (pageKey, field, text) => {
    navigator.clipboard.writeText(text);
    const copyId = `${pageKey}-${field}`;
    setCopiedStates(prev => ({ ...prev, [copyId]: true }));
    setTimeout(() => {
      setCopiedStates(prev => ({ ...prev, [copyId]: false }));
    }, 2000);
  };

  const pagesArray = Object.entries(seoMetadata).map(([path, data]) => ({
    path,
    ...data
  }));

  const filteredPages = pagesArray.filter(page => 
    page.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    page.path.toLowerCase().includes(searchTerm.toLowerCase()) ||
    page.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Statistics calculation
  const totalPages = pagesArray.length;
  const goodTitles = pagesArray.filter(p => p.title.length <= 60).length;
  const goodDesc = pagesArray.filter(p => p.description.length <= 160).length;

  return (
    <div className="page-wrapper">
      <div className="page-header seo-header">
        <div className="container">
          <div className="seo-header-flex">
            <div>
              <h1>SEO Meta Tags Audit Panel</h1>
              <p className="breadcrumbs">Tools / SEO Dashboard</p>
            </div>
            <span className="seo-badge-version">v1.2.0 (Active)</span>
          </div>
        </div>
      </div>

      <section className="container section-content">
        <div className="seo-dashboard-intro scroll-reveal">
          <div className="intro-card-flex">
            <div>
              <h2>Hello SEO Team! 👋</h2>
              <p>This is a dedicated auditing panel to inspect, copy, and verify meta tags on World Nest Holidays. Feel free to copy these fields directly to your tracking spreadsheets.</p>
            </div>
            <div className="search-bar-wrapper">
              <Search className="search-icon" size={18} />
              <input 
                type="text" 
                placeholder="Search by page name, URL path..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="seo-search-input"
              />
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="stats-row scroll-reveal">
          <div className="stat-card-seo">
            <span className="stat-num">{totalPages}</span>
            <span className="stat-lbl">Audited Routes</span>
          </div>
          <div className={`stat-card-seo ${goodTitles === totalPages ? 'status-ok' : 'status-warning'}`}>
            <div className="stat-card-flex">
              <span className="stat-num">{goodTitles}/{totalPages}</span>
              {goodTitles === totalPages ? <Check size={18} color="green" /> : <AlertCircle size={18} color="orange" />}
            </div>
            <span className="stat-lbl">Titles Under 60 Chars</span>
          </div>
          <div className={`stat-card-seo ${goodDesc === totalPages ? 'status-ok' : 'status-warning'}`}>
            <div className="stat-card-flex">
              <span className="stat-num">{goodDesc}/{totalPages}</span>
              {goodDesc === totalPages ? <Check size={18} color="green" /> : <AlertCircle size={18} color="orange" />}
            </div>
            <span className="stat-lbl">Descriptions Under 160 Chars</span>
          </div>
        </div>

        {/* Page List & Auditing */}
        <div className="seo-pages-list">
          {filteredPages.map((page, idx) => {
            const titleLength = page.title.length;
            const descLength = page.description.length;
            const isTitleValid = titleLength <= 60;
            const isDescValid = descLength <= 160;

            return (
              <div 
                key={page.path} 
                className="seo-page-card scroll-reveal"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                {/* Header info */}
                <div className="seo-page-card-header">
                  <div>
                    <h3>{page.name}</h3>
                    <div className="seo-url-row">
                      <code className="seo-url-code">https://worldnestholidays.com{page.path}</code>
                      <a href={page.path} target="_blank" rel="noreferrer" className="seo-visit-link" title="Visit Page">
                        <ExternalLink size={14} /> Open
                      </a>
                    </div>
                  </div>
                  <div className="seo-badges-group">
                    <span className={`seo-status-indicator ${isTitleValid && isDescValid ? 'success' : 'warn'}`}>
                      {isTitleValid && isDescValid ? 'All OK' : 'Check Length'}
                    </span>
                  </div>
                </div>

                {/* Grid for parameters */}
                <div className="seo-card-grid">
                  {/* Title Block */}
                  <div className="seo-field-block">
                    <div className="seo-field-label">
                      <span>Meta Title</span>
                      <span className={`char-counter ${isTitleValid ? 'text-green' : 'text-red'}`}>
                        {titleLength} / 60 chars {!isTitleValid && <ShieldAlert size={12} style={{ display: 'inline', marginLeft: '2px' }} />}
                      </span>
                    </div>
                    <div className="seo-field-value-wrapper">
                      <div className="seo-field-text">{page.title}</div>
                      <button 
                        className={`btn-copy-seo ${copiedStates[`${page.path}-title`] ? 'copied' : ''}`}
                        onClick={() => handleCopy(page.path, 'title', page.title)}
                        title="Copy Title"
                      >
                        {copiedStates[`${page.path}-title`] ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>

                  {/* Description Block */}
                  <div className="seo-field-block">
                    <div className="seo-field-label">
                      <span>Meta Description</span>
                      <span className={`char-counter ${isDescValid ? 'text-green' : 'text-red'}`}>
                        {descLength} / 160 chars {!isDescValid && <ShieldAlert size={12} style={{ display: 'inline', marginLeft: '2px' }} />}
                      </span>
                    </div>
                    <div className="seo-field-value-wrapper">
                      <div className="seo-field-text desc-text">{page.description}</div>
                      <button 
                        className={`btn-copy-seo ${copiedStates[`${page.path}-desc`] ? 'copied' : ''}`}
                        onClick={() => handleCopy(page.path, 'desc', page.description)}
                        title="Copy Description"
                      >
                        {copiedStates[`${page.path}-desc`] ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>

                  {/* Keywords Block */}
                  <div className="seo-field-block span-2">
                    <div className="seo-field-label">Focus Keywords</div>
                    <div className="seo-field-value-wrapper">
                      <div className="seo-keywords-tags">
                        {page.keywords.split(',').map(keyword => (
                          <span key={keyword} className="seo-keyword-tag">{keyword.trim()}</span>
                        ))}
                      </div>
                      <button 
                        className={`btn-copy-seo ${copiedStates[`${page.path}-keywords`] ? 'copied' : ''}`}
                        onClick={() => handleCopy(page.path, 'keywords', page.keywords)}
                        title="Copy Keywords"
                      >
                        {copiedStates[`${page.path}-keywords`] ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Google Search Live Preview */}
                <div className="serp-preview-section">
                  <div className="serp-preview-label">
                    <Sparkles size={14} className="icon-orange" />
                    <span>Google Search SERP Preview</span>
                  </div>
                  <div className="serp-card">
                    <div className="serp-title">{page.title}</div>
                    <div className="serp-url">https://worldnestholidays.com{page.path}</div>
                    <div className="serp-desc">{page.description}</div>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredPages.length === 0 && (
            <div className="seo-no-results">
              <p>No audited routes found matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
