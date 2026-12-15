import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    LayoutDashboard,
    Package,
    BookOpen,
    Image as ImageIcon,
    MapPin,
    MessageSquare,
    Settings,
    Database,
    LogOut,
    Plus,
    Edit2,
    Trash2,
    Search,
    ExternalLink,
    CheckCircle,
    Clock,
    XCircle,
    Download,
    Upload,
    RefreshCw,
    Compass,
    Eye,
    Filter
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import './Admin.css';

export default function AdminDashboard() {
    const navigate = useNavigate();
    const {
        packages,
        blogs,
        gallery,
        destinations,
        inquiries,
        settings,
        isAdminLoggedIn,
        logoutAdmin,

        addPackage,
        updatePackage,
        deletePackage,

        addBlog,
        updateBlog,
        deleteBlog,

        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,

        addDestination,
        updateDestination,
        deleteDestination,

        updateInquiryStatus,
        deleteInquiry,

        updateSettings,
        exportData,
        importData,
        resetToDefaults
    } = useData();

    // Check Auth
    useEffect(() => {
        if (!isAdminLoggedIn) {
            navigate('/admin/login');
        }
    }, [isAdminLoggedIn, navigate]);

    // Active Tab State
    const [activeTab, setActiveTab] = useState('overview');
    const [searchQuery, setSearchQuery] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');

    // Modals state
    const [activeModal, setActiveModal] = useState(null); // 'addPackage', 'editPackage', 'addBlog', 'editBlog', 'addGallery', 'addDestination', 'editDestination'
    const [editingItem, setEditingItem] = useState(null);

    // Form states
    const [packageForm, setPackageForm] = useState({
        title: '',
        location: '',
        days: '5N/6D',
        persons: '2-6',
        price: '₹25,000',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600',
        categories: ['Domestic', 'Family'],
        rating: 5,
        reviews: 120
    });

    const [blogForm, setBlogForm] = useState({
        title: '',
        category: 'Travel Tips',
        summary: '',
        author: 'WorldNest Team',
        readTime: '5 min read',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800',
        tags: ['Travel', 'Guide']
    });

    const [galleryForm, setGalleryForm] = useState({
        title: '',
        category: 'Tour Photos',
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800'
    });

    const [destForm, setDestForm] = useState({
        name: '',
        category: 'Domestic',
        description: '',
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800',
        highlights: ['Scenic Spots', 'Cultural Tour']
    });

    const [settingsForm, setSettingsForm] = useState({ ...settings });
    useEffect(() => {
        setSettingsForm({ ...settings });
    }, [settings]);

    if (!isAdminLoggedIn) return null;

    // Handlers
    const handleOpenEditPackage = (pkg) => {
        setEditingItem(pkg);
        setPackageForm({
            title: pkg.title,
            location: pkg.location,
            days: pkg.days,
            persons: pkg.persons,
            price: pkg.price,
            image: pkg.image,
            categories: pkg.categories ? pkg.categories.join(', ') : '',
            rating: pkg.rating,
            reviews: pkg.reviews
        });
        setActiveModal('editPackage');
    };

    const handleSavePackage = (e) => {
        e.preventDefault();
        if (activeModal === 'addPackage') {
            addPackage(packageForm);
        } else if (activeModal === 'editPackage' && editingItem) {
            updatePackage(editingItem.id, packageForm);
        }
        setActiveModal(null);
        setEditingItem(null);
    };

    const handleOpenEditBlog = (blog) => {
        setEditingItem(blog);
        setBlogForm({
            title: blog.title,
            category: blog.category,
            summary: blog.summary,
            author: blog.author,
            readTime: blog.readTime,
            image: blog.image,
            tags: blog.tags ? blog.tags.join(', ') : ''
        });
        setActiveModal('editBlog');
    };

    const handleSaveBlog = (e) => {
        e.preventDefault();
        if (activeModal === 'addBlog') {
            addBlog(blogForm);
        } else if (activeModal === 'editBlog' && editingItem) {
            updateBlog(editingItem.id, blogForm);
        }
        setActiveModal(null);
        setEditingItem(null);
    };

    const handleOpenEditGallery = (item) => {
        setEditingItem(item);
        setGalleryForm({
            title: item.title || '',
            category: item.category || 'Tour Photos',
            url: item.url || ''
        });
        setActiveModal('editGallery');
    };

    const handleSaveGallery = (e) => {
        e.preventDefault();
        if (activeModal === 'addGallery') {
            addGalleryItem(galleryForm);
        } else if (activeModal === 'editGallery' && editingItem) {
            updateGalleryItem(editingItem.id, galleryForm);
        }
        setActiveModal(null);
        setEditingItem(null);
        setGalleryForm({ title: '', category: 'Tour Photos', url: '' });
    };

    const handleOpenEditDest = (dest) => {
        setEditingItem(dest);
        setDestForm({
            name: dest.name,
            category: dest.category,
            description: dest.description,
            image: dest.image,
            highlights: dest.highlights ? dest.highlights.join(', ') : ''
        });
        setActiveModal('editDestination');
    };

    const handleSaveDestination = (e) => {
        e.preventDefault();
        if (activeModal === 'addDestination') {
            addDestination(destForm);
        } else if (activeModal === 'editDestination' && editingItem) {
            updateDestination(editingItem.id, destForm);
        }
        setActiveModal(null);
        setEditingItem(null);
    };

    const handleSaveSettings = (e) => {
        e.preventDefault();
        updateSettings(settingsForm);
        alert('Settings updated successfully!');
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    const res = importData(data);
                    if (res.success) {
                        alert('Data imported successfully!');
                    } else {
                        alert('Failed to import data: ' + res.message);
                    }
                } catch (err) {
                    alert('Invalid JSON file');
                }
            };
            reader.readAsText(file);
        }
    };

    // Filtered data helpers
    const filteredPackages = packages.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.location.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCat = filterCategory === 'All' || (p.categories && p.categories.includes(filterCategory));
        return matchesSearch && matchesCat;
    });

    const filteredBlogs = blogs.filter(b =>
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const pendingInquiriesCount = inquiries.filter(i => i.status === 'Pending').length;

    return (
        <div className="admin-container">
            {/* ADMIN SIDEBAR */}
            <aside className="admin-sidebar">
                <div className="admin-brand">
                    <Compass className="admin-brand-icon spin-slow" size={28} />
                    <div className="admin-brand-text">
                        <h3>WorldNest</h3>
                        <span>Admin Console</span>
                    </div>
                </div>

                <nav className="admin-nav">
                    <button
                        className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('overview'); setSearchQuery(''); }}
                    >
                        <LayoutDashboard size={20} />
                        <span>Overview</span>
                    </button>

                    <button
                        className={`nav-item ${activeTab === 'packages' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('packages'); setSearchQuery(''); }}
                    >
                        <Package size={20} />
                        <span>Packages ({packages.length})</span>
                    </button>

                    <button
                        className={`nav-item ${activeTab === 'blogs' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('blogs'); setSearchQuery(''); }}
                    >
                        <BookOpen size={20} />
                        <span>Blogs & Articles ({blogs.length})</span>
                    </button>

                    <button
                        className={`nav-item ${activeTab === 'gallery' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('gallery'); setSearchQuery(''); }}
                    >
                        <ImageIcon size={20} />
                        <span>Photo Gallery ({gallery.length})</span>
                    </button>

                    <button
                        className={`nav-item ${activeTab === 'destinations' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('destinations'); setSearchQuery(''); }}
                    >
                        <MapPin size={20} />
                        <span>Destinations ({destinations.length})</span>
                    </button>

                    <button
                        className={`nav-item ${activeTab === 'inquiries' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('inquiries'); setSearchQuery(''); }}
                    >
                        <MessageSquare size={20} />
                        <span>Inquiries & Bookings</span>
                        {pendingInquiriesCount > 0 && (
                            <span className="badge warning">{pendingInquiriesCount}</span>
                        )}
                    </button>

                    <button
                        className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('settings'); setSearchQuery(''); }}
                    >
                        <Settings size={20} />
                        <span>Site Settings</span>
                    </button>

                    <button
                        className={`nav-item ${activeTab === 'data' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('data'); setSearchQuery(''); }}
                    >
                        <Database size={20} />
                        <span>Backup & Restore</span>
                    </button>
                </nav>

                <div className="admin-sidebar-footer">
                    <button className="logout-btn" onClick={logoutAdmin}>
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT AREA */}
            <main className="admin-main">
                {/* TOP BAR */}
                <header className="admin-topbar">
                    <div className="topbar-left">
                        <h2 className="page-title">{activeTab.toUpperCase()}</h2>
                        <span className="subtitle">Real-Time Data Management Engine</span>
                    </div>

                    <div className="topbar-right">
                        <Link to="/" target="_blank" className="admin-btn secondary">
                            <ExternalLink size={16} />
                            <span>View Live Site</span>
                        </Link>
                        <button className="admin-btn primary" onClick={exportData}>
                            <Download size={16} />
                            <span>Export Data</span>
                        </button>
                    </div>
                </header>

                <div className="admin-body">
                    {/* OVERVIEW TAB */}
                    {activeTab === 'overview' && (
                        <div className="overview-tab">
                            <div className="stats-grid">
                                <div className="stat-card">
                                    <div className="stat-icon icon-blue"><Package size={24} /></div>
                                    <div className="stat-info">
                                        <h4>Total Packages</h4>
                                        <h3>{packages.length}</h3>
                                        <p>Domestic & International</p>
                                    </div>
                                </div>

                                <div className="stat-card">
                                    <div className="stat-icon icon-purple"><BookOpen size={24} /></div>
                                    <div className="stat-info">
                                        <h4>Published Blogs</h4>
                                        <h3>{blogs.length}</h3>
                                        <p>Travel tips & guides</p>
                                    </div>
                                </div>

                                <div className="stat-card">
                                    <div className="stat-icon icon-green"><ImageIcon size={24} /></div>
                                    <div className="stat-info">
                                        <h4>Gallery Photos</h4>
                                        <h3>{gallery.length}</h3>
                                        <p>Customer & Tour memories</p>
                                    </div>
                                </div>

                                <div className="stat-card">
                                    <div className="stat-icon icon-orange"><MessageSquare size={24} /></div>
                                    <div className="stat-info">
                                        <h4>Pending Inquiries</h4>
                                        <h3>{pendingInquiriesCount}</h3>
                                        <p>Requires attention</p>
                                    </div>
                                </div>
                            </div>

                            <div className="admin-grid-2">
                                {/* Recent Inquiries */}
                                <div className="admin-card">
                                    <div className="card-header">
                                        <h3>Recent Booking Inquiries</h3>
                                        <button className="link-btn" onClick={() => setActiveTab('inquiries')}>View All</button>
                                    </div>
                                    <div className="inquiries-list">
                                        {inquiries.slice(0, 4).map(inq => (
                                            <div key={inq.id} className="inquiry-item">
                                                <div className="inq-info">
                                                    <strong>{inq.name}</strong>
                                                    <p>{inq.package} ({inq.travelDate})</p>
                                                    <span className="inq-date">{inq.createdAt}</span>
                                                </div>
                                                <span className={`status-badge ${inq.status.toLowerCase()}`}>
                                                    {inq.status}
                                                </span>
                                            </div>
                                        ))}
                                        {inquiries.length === 0 && <p className="empty-msg">No inquiries received yet.</p>}
                                    </div>
                                </div>

                                {/* Quick Controls */}
                                <div className="admin-card">
                                    <div className="card-header">
                                        <h3>Quick Management Actions</h3>
                                    </div>
                                    <div className="quick-actions-list">
                                        <button className="quick-btn" onClick={() => { setActiveTab('packages'); setPackageForm({ title: '', location: '', days: '5N/6D', persons: '2-6', price: '₹25,000', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600', categories: 'Domestic, Family', rating: 5, reviews: 100 }); setActiveModal('addPackage'); }}>
                                            <Plus size={18} />
                                            <span>Add New Tour Package</span>
                                        </button>
                                        <button className="quick-btn" onClick={() => { setActiveTab('blogs'); setBlogForm({ title: '', category: 'Travel Tips', summary: '', author: 'WorldNest Team', readTime: '5 min read', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800', tags: 'Travel, Guide' }); setActiveModal('addBlog'); }}>
                                            <Plus size={18} />
                                            <span>Create New Blog Article</span>
                                        </button>
                                        <button className="quick-btn" onClick={() => { setActiveTab('gallery'); setActiveModal('addGallery'); }}>
                                            <Plus size={18} />
                                            <span>Upload Photo to Gallery</span>
                                        </button>
                                        <button className="quick-btn" onClick={() => { setActiveTab('destinations'); setDestForm({ name: '', category: 'Domestic', description: '', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800', highlights: 'Beach, Culture' }); setActiveModal('addDestination'); }}>
                                            <Plus size={18} />
                                            <span>Add New Destination</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* PACKAGES TAB */}
                    {activeTab === 'packages' && (
                        <div className="packages-tab">
                            <div className="action-bar">
                                <div className="search-box">
                                    <Search size={18} />
                                    <input
                                        type="text"
                                        placeholder="Search packages by title or location..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>

                                <div className="filter-box">
                                    <Filter size={18} />
                                    <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                                        <option value="All">All Categories</option>
                                        <option value="Domestic">Domestic</option>
                                        <option value="International">International</option>
                                        <option value="Honeymoon">Honeymoon</option>
                                        <option value="Family">Family</option>
                                        <option value="Budget">Budget</option>
                                        <option value="Luxury">Luxury</option>
                                    </select>
                                </div>

                                <button className="admin-btn primary" onClick={() => { setPackageForm({ title: '', location: '', days: '5N/6D', persons: '2-6', price: '₹25,000', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600', categories: 'Domestic, Family', rating: 5, reviews: 100 }); setActiveModal('addPackage'); }}>
                                    <Plus size={18} />
                                    <span>Add New Package</span>
                                </button>
                            </div>

                            <div className="table-responsive">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Image</th>
                                            <th>Title</th>
                                            <th>Location</th>
                                            <th>Duration</th>
                                            <th>Price</th>
                                            <th>Categories</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredPackages.map(pkg => (
                                            <tr key={pkg.id}>
                                                <td>
                                                    <img src={pkg.image} alt={pkg.title} className="tbl-thumb" />
                                                </td>
                                                <td><strong>{pkg.title}</strong></td>
                                                <td>{pkg.location}</td>
                                                <td>{pkg.days}</td>
                                                <td><span className="price-tag">{pkg.price}</span></td>
                                                <td>
                                                    <div className="tags-cell">
                                                        {pkg.categories && pkg.categories.map((c, i) => (
                                                            <span key={i} className="cat-chip">{c}</span>
                                                        ))}
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="action-btns">
                                                        <button className="icon-btn edit" title="Edit" onClick={() => handleOpenEditPackage(pkg)}>
                                                            <Edit2 size={16} />
                                                        </button>
                                                        <button className="icon-btn delete" title="Delete" onClick={() => { if (window.confirm('Delete package "' + pkg.title + '"?')) deletePackage(pkg.id); }}>
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        {filteredPackages.length === 0 && (
                                            <tr>
                                                <td colSpan="7" className="text-center p-6">No tour packages match your search query.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* BLOGS TAB */}
                    {activeTab === 'blogs' && (
                        <div className="blogs-tab">
                            <div className="action-bar">
                                <div className="search-box">
                                    <Search size={18} />
                                    <input
                                        type="text"
                                        placeholder="Search blogs by title or category..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                                <button className="admin-btn primary" onClick={() => { setBlogForm({ title: '', category: 'Travel Tips', summary: '', author: 'WorldNest Team', readTime: '5 min read', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800', tags: 'Travel, Guide' }); setActiveModal('addBlog'); }}>
                                    <Plus size={18} />
                                    <span>Create New Blog Article</span>
                                </button>
                            </div>

                            <div className="blogs-admin-grid">
                                {filteredBlogs.map(blog => (
                                    <div key={blog.id} className="blog-admin-card">
                                        <div className="blog-card-img" style={{ backgroundImage: `url(${blog.image})` }}>
                                            <span className="blog-category-badge">{blog.category}</span>
                                        </div>
                                        <div className="blog-card-body">
                                            <h4>{blog.title}</h4>
                                            <p className="blog-summary">{blog.summary}</p>
                                            <div className="blog-meta">
                                                <span>By {blog.author}</span> • <span>{blog.date}</span>
                                            </div>
                                        </div>
                                        <div className="blog-card-footer">
                                            <button className="admin-btn secondary sm" onClick={() => handleOpenEditBlog(blog)}>
                                                <Edit2 size={14} /> Edit
                                            </button>
                                            <button className="admin-btn danger sm" onClick={() => { if (window.confirm('Delete blog article "' + blog.title + '"?')) deleteBlog(blog.id); }}>
                                                <Trash2 size={14} /> Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* GALLERY TAB */}
                    {activeTab === 'gallery' && (
                        <div className="gallery-tab">
                            <div className="action-bar">
                                <h3>Photo Gallery Items ({gallery.length})</h3>
                                <button className="admin-btn primary" onClick={() => setActiveModal('addGallery')}>
                                    <Plus size={18} />
                                    <span>Add Photo to Gallery</span>
                                </button>
                            </div>

                            <div className="gallery-admin-grid">
                                {gallery.map(item => (
                                    <div key={item.id} className="gallery-admin-card">
                                        <img src={item.url} alt={item.title || 'Gallery item'} />
                                        <div className="gallery-overlay">
                                            <span className="gal-cat">{item.category}</span>
                                            <p>{item.title}</p>
                                            <div className="gal-btns" style={{ display: 'flex', gap: '0.4rem', marginTop: '0.4rem' }}>
                                                <button className="admin-btn secondary sm" onClick={() => handleOpenEditGallery(item)}>
                                                    <Edit2 size={14} /> Edit
                                                </button>
                                                <button className="delete-gal-btn" onClick={() => deleteGalleryItem(item.id)}>
                                                    <Trash2 size={14} /> Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* DESTINATIONS TAB */}
                    {activeTab === 'destinations' && (
                        <div className="destinations-tab">
                            <div className="action-bar">
                                <h3>Managed Destinations ({destinations.length})</h3>
                                <button className="admin-btn primary" onClick={() => { setDestForm({ name: '', category: 'Domestic', description: '', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800', highlights: 'Beach, Culture' }); setActiveModal('addDestination'); }}>
                                    <Plus size={18} />
                                    <span>Add Destination</span>
                                </button>
                            </div>

                            <div className="destinations-admin-grid">
                                {destinations.map(d => (
                                    <div key={d.id} className="dest-admin-card">
                                        <img src={d.image} alt={d.name} />
                                        <div className="dest-card-content">
                                            <span className="cat-chip">{d.category}</span>
                                            <h4>{d.name}</h4>
                                            <p>{d.description}</p>
                                            <div className="highlights-list">
                                                {d.highlights && d.highlights.map((h, idx) => (
                                                    <span key={idx} className="hl-tag">• {h}</span>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="dest-card-footer">
                                            <button className="admin-btn secondary sm" onClick={() => handleOpenEditDest(d)}>
                                                <Edit2 size={14} /> Edit
                                            </button>
                                            <button className="admin-btn danger sm" onClick={() => { if (window.confirm('Delete destination ' + d.name + '?')) deleteDestination(d.id); }}>
                                                <Trash2 size={14} /> Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* INQUIRIES TAB */}
                    {activeTab === 'inquiries' && (
                        <div className="inquiries-tab">
                            <div className="action-bar">
                                <h3>Customer Inquiries & Form Submissions</h3>
                            </div>

                            <div className="table-responsive">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Type</th>
                                            <th>Customer Name</th>
                                            <th>Contact Info</th>
                                            <th>Requested Package/Date</th>
                                            <th>Message</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {inquiries.map(inq => (
                                            <tr key={inq.id}>
                                                <td><span className="type-badge">{inq.type}</span></td>
                                                <td><strong>{inq.name}</strong></td>
                                                <td>
                                                    <div>📞 {inq.mobile}</div>
                                                    <div>✉️ {inq.email}</div>
                                                </td>
                                                <td>
                                                    <strong>{inq.package}</strong>
                                                    <div className="text-muted">Date: {inq.travelDate} ({inq.guests} Guests)</div>
                                                </td>
                                                <td className="msg-cell">{inq.message}</td>
                                                <td>
                                                    <select
                                                        className={`status-select ${inq.status.toLowerCase()}`}
                                                        value={inq.status}
                                                        onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                                                    >
                                                        <option value="Pending">Pending</option>
                                                        <option value="Contacted">Contacted</option>
                                                        <option value="Confirmed">Confirmed</option>
                                                        <option value="Cancelled">Cancelled</option>
                                                    </select>
                                                </td>
                                                <td>
                                                    <button className="icon-btn delete" onClick={() => { if (window.confirm('Delete inquiry record?')) deleteInquiry(inq.id); }}>
                                                        <Trash2 size={16} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        {inquiries.length === 0 && (
                                            <tr>
                                                <td colSpan="7" className="text-center p-6">No customer inquiries submitted yet.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* SETTINGS TAB */}
                    {activeTab === 'settings' && (
                        <div className="settings-tab">
                            <form onSubmit={handleSaveSettings} className="settings-form admin-card">
                                <h3>Website & Business Contact Settings</h3>

                                <div className="form-grid-2">
                                    <div className="form-group">
                                        <label>Company Name</label>
                                        <input
                                            type="text"
                                            value={settingsForm.companyName || ''}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, companyName: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Primary Phone Number</label>
                                        <input
                                            type="text"
                                            value={settingsForm.phonePrimary || ''}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, phonePrimary: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="form-grid-2">
                                    <div className="form-group">
                                        <label>Secondary Phone Number</label>
                                        <input
                                            type="text"
                                            value={settingsForm.phoneSecondary || ''}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, phoneSecondary: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>WhatsApp Number (without + symbol)</label>
                                        <input
                                            type="text"
                                            value={settingsForm.whatsappNumber || ''}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="form-grid-2">
                                    <div className="form-group">
                                        <label>Official Email</label>
                                        <input
                                            type="email"
                                            value={settingsForm.email || ''}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Office Address</label>
                                        <input
                                            type="text"
                                            value={settingsForm.address || ''}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Hero Announcement Banner Notice</label>
                                    <textarea
                                        rows="2"
                                        value={settingsForm.announcementNotice || ''}
                                        onChange={(e) => setSettingsForm({ ...settingsForm, announcementNotice: e.target.value })}
                                    />
                                </div>

                                <div className="form-grid-2">
                                    <div className="form-group">
                                        <label>Admin Username</label>
                                        <input
                                            type="text"
                                            value={settingsForm.adminUsername || 'admin'}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, adminUsername: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Admin Password</label>
                                        <input
                                            type="text"
                                            value={settingsForm.adminPassword || 'admin123'}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, adminPassword: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <button type="submit" className="admin-btn primary">Save All Settings</button>
                            </form>
                        </div>
                    )}

                    {/* DATA BACKUP & RESTORE TAB */}
                    {activeTab === 'data' && (
                        <div className="data-tab">
                            <div className="admin-grid-2">
                                <div className="admin-card">
                                    <h3>Export Data Backup</h3>
                                    <p>Download a full backup of all current tour packages, blogs, photos, destinations, and settings as a JSON file.</p>
                                    <button className="admin-btn primary" onClick={exportData}>
                                        <Download size={18} />
                                        <span>Download JSON Backup</span>
                                    </button>
                                </div>

                                <div className="admin-card">
                                    <h3>Import Backup JSON File</h3>
                                    <p>Upload a previously exported JSON backup to restore website content.</p>
                                    <label className="admin-btn secondary upload-btn">
                                        <Upload size={18} />
                                        <span>Choose & Restore JSON File</span>
                                        <input type="file" accept=".json" onChange={handleFileUpload} style={{ display: 'none' }} />
                                    </label>
                                </div>
                            </div>

                            <div className="admin-card danger-zone mt-6">
                                <h3>⚠️ Reset System to Factory Defaults</h3>
                                <p>This will erase all custom edits and restore original default data for packages, blogs, gallery, and settings.</p>
                                <button className="admin-btn danger" onClick={() => { if (window.confirm('Are you sure you want to reset all data to default? This cannot be undone.')) resetToDefaults(); }}>
                                    <RefreshCw size={18} />
                                    <span>Reset to Default Data</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {/* MODALS */}
            {activeModal && (
                <div className="admin-modal-overlay">
                    <div className="admin-modal-card">
                        <div className="modal-header">
                            <h3>
                                {activeModal === 'addPackage' && 'Add New Tour Package'}
                                {activeModal === 'editPackage' && 'Edit Tour Package'}
                                {activeModal === 'addBlog' && 'Create Blog Article'}
                                {activeModal === 'editBlog' && 'Edit Blog Article'}
                                {activeModal === 'addGallery' && 'Add Gallery Photo'}
                                {activeModal === 'editGallery' && 'Edit Gallery Photo'}
                                {activeModal === 'addDestination' && 'Add Destination'}
                                {activeModal === 'editDestination' && 'Edit Destination'}
                            </h3>
                            <button className="modal-close" onClick={() => setActiveModal(null)}>×</button>
                        </div>

                        {/* Package Modal Form */}
                        {(activeModal === 'addPackage' || activeModal === 'editPackage') && (
                            <form onSubmit={handleSavePackage} className="modal-form">
                                <div className="form-group">
                                    <label>Package Title</label>
                                    <input
                                        type="text"
                                        required
                                        value={packageForm.title}
                                        onChange={(e) => setPackageForm({ ...packageForm, title: e.target.value })}
                                    />
                                </div>

                                <div className="form-grid-2">
                                    <div className="form-group">
                                        <label>Location / Itinerary</label>
                                        <input
                                            type="text"
                                            required
                                            value={packageForm.location}
                                            onChange={(e) => setPackageForm({ ...packageForm, location: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Duration (e.g. 5N/6D)</label>
                                        <input
                                            type="text"
                                            required
                                            value={packageForm.days}
                                            onChange={(e) => setPackageForm({ ...packageForm, days: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="form-grid-2">
                                    <div className="form-group">
                                        <label>Price (e.g. ₹24,999)</label>
                                        <input
                                            type="text"
                                            required
                                            value={packageForm.price}
                                            onChange={(e) => setPackageForm({ ...packageForm, price: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Group Capacity (e.g. 2-6)</label>
                                        <input
                                            type="text"
                                            value={packageForm.persons}
                                            onChange={(e) => setPackageForm({ ...packageForm, persons: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Image URL</label>
                                    <input
                                        type="url"
                                        required
                                        value={packageForm.image}
                                        onChange={(e) => setPackageForm({ ...packageForm, image: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Categories (Comma separated: Domestic, International, Honeymoon, Family, Budget, Luxury)</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. International, Luxury, Honeymoon"
                                        value={typeof packageForm.categories === 'string' ? packageForm.categories : packageForm.categories.join(', ')}
                                        onChange={(e) => setPackageForm({ ...packageForm, categories: e.target.value })}
                                    />
                                </div>

                                <div className="modal-actions">
                                    <button type="button" className="admin-btn secondary" onClick={() => setActiveModal(null)}>Cancel</button>
                                    <button type="submit" className="admin-btn primary">Save Package</button>
                                </div>
                            </form>
                        )}

                        {/* Blog Modal Form */}
                        {(activeModal === 'addBlog' || activeModal === 'editBlog') && (
                            <form onSubmit={handleSaveBlog} className="modal-form">
                                <div className="form-group">
                                    <label>Article Title</label>
                                    <input
                                        type="text"
                                        required
                                        value={blogForm.title}
                                        onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                                    />
                                </div>

                                <div className="form-grid-2">
                                    <div className="form-group">
                                        <label>Category</label>
                                        <input
                                            type="text"
                                            required
                                            value={blogForm.category}
                                            onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Read Time (e.g. 6 min read)</label>
                                        <input
                                            type="text"
                                            value={blogForm.readTime}
                                            onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Article Summary</label>
                                    <textarea
                                        rows="3"
                                        required
                                        value={blogForm.summary}
                                        onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Cover Image URL</label>
                                    <input
                                        type="url"
                                        required
                                        value={blogForm.image}
                                        onChange={(e) => setBlogForm({ ...blogForm, image: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Author Name</label>
                                    <input
                                        type="text"
                                        value={blogForm.author}
                                        onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                                    />
                                </div>

                                <div className="modal-actions">
                                    <button type="button" className="admin-btn secondary" onClick={() => setActiveModal(null)}>Cancel</button>
                                    <button type="submit" className="admin-btn primary">Save Blog Article</button>
                                </div>
                            </form>
                        )}

                        {/* Gallery Modal Form */}
                        {(activeModal === 'addGallery' || activeModal === 'editGallery') && (
                            <form onSubmit={handleSaveGallery} className="modal-form">
                                <div className="form-group">
                                    <label>Photo Caption / Title</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Beach Sunset View"
                                        value={galleryForm.title}
                                        onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Category</label>
                                    <select
                                        value={galleryForm.category}
                                        onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                                    >
                                        <option value="Tour Photos">Tour Photos</option>
                                        <option value="Group & Adventure Tours">Group & Adventure Tours</option>
                                        <option value="Customer Memories">Customer Memories</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Image URL</label>
                                    <input
                                        type="url"
                                        required
                                        value={galleryForm.url}
                                        onChange={(e) => setGalleryForm({ ...galleryForm, url: e.target.value })}
                                    />
                                </div>

                                <div className="modal-actions">
                                    <button type="button" className="admin-btn secondary" onClick={() => setActiveModal(null)}>Cancel</button>
                                    <button type="submit" className="admin-btn primary">Add to Gallery</button>
                                </div>
                            </form>
                        )}

                        {/* Destination Modal Form */}
                        {(activeModal === 'addDestination' || activeModal === 'editDestination') && (
                            <form onSubmit={handleSaveDestination} className="modal-form">
                                <div className="form-group">
                                    <label>Destination Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={destForm.name}
                                        onChange={(e) => setDestForm({ ...destForm, name: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Category</label>
                                    <select
                                        value={destForm.category}
                                        onChange={(e) => setDestForm({ ...destForm, category: e.target.value })}
                                    >
                                        <option value="Domestic">Domestic</option>
                                        <option value="International">International</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea
                                        rows="3"
                                        required
                                        value={destForm.description}
                                        onChange={(e) => setDestForm({ ...destForm, description: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Image URL</label>
                                    <input
                                        type="url"
                                        required
                                        value={destForm.image}
                                        onChange={(e) => setDestForm({ ...destForm, image: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Highlights (Comma separated)</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Beaches, Water Sports, Houseboats"
                                        value={typeof destForm.highlights === 'string' ? destForm.highlights : destForm.highlights.join(', ')}
                                        onChange={(e) => setDestForm({ ...destForm, highlights: e.target.value })}
                                    />
                                </div>

                                <div className="modal-actions">
                                    <button type="button" className="admin-btn secondary" onClick={() => setActiveModal(null)}>Cancel</button>
                                    <button type="submit" className="admin-btn primary">Save Destination</button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
