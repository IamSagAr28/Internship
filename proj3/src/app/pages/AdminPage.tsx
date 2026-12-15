import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Users, Mail, FileText, TrendingUp, Eye, Trash2, Edit, Plus, LogOut, Settings, Globe } from 'lucide-react';
import { CountryContentEditor } from '../components/admin/CountryContentEditor';

export function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [consultations, setConsultations] = useState<any[]>([]);
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [metaTags, setMetaTags] = useState<any[]>([]);
  const [showAddPost, setShowAddPost] = useState(false);
  const [showAddMeta, setShowAddMeta] = useState(false);
  const [blogForm, setBlogForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    image_url: '',
    tags: ''
  });
  const [metaForm, setMetaForm] = useState({
    id: 0,
    page_id: '',
    page_title: '',
    meta_keywords: '',
    meta_description: ''
  });
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ consultations: 0, blogs: 0, metaTags: 0, views: 0 });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);

  // Require fresh authentication per browser session (and clear legacy persistent localStorage login)
  useEffect(() => {
    localStorage.removeItem('admin_auth');
    localStorage.removeItem('admin_user');
    const auth = sessionStorage.getItem('admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }

    // Prevent search engines from indexing /admin
    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', 'noindex, nofollow');
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const validUsers = [
      { username: 'Brijesh', password: 'admin' },
      { username: 'admin', password: 'Limat@2026' }
    ];
    
    const user = validUsers.find(u => 
      u.username === loginForm.username && u.password === loginForm.password
    );
    
    if (user) {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_auth', 'true');
      sessionStorage.setItem('admin_user', loginForm.username);
      setLoginError('');
    } else {
      setLoginError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_auth');
    sessionStorage.removeItem('admin_user');
    localStorage.removeItem('admin_auth');
    localStorage.removeItem('admin_user');
    setActiveTab('dashboard');
  };

  // Fetch consultations
  useEffect(() => {
    if (isAuthenticated && activeTab === 'consultations') {
      setLoading(true);
      fetch('/Admin/get_consultations.php')
        .then(res => res.json())
        .then(data => {
          if (data.rc === '1') {
            setConsultations(data.data);
          }
        })
        .catch(err => console.error('Error fetching consultations:', err))
        .finally(() => setLoading(false));
    }
  }, [isAuthenticated, activeTab]);

  // Fetch blogs
  useEffect(() => {
    if (isAuthenticated && activeTab === 'blog') {
      setLoading(true);
      fetch('/Admin/get_blogs.php')
        .then(res => res.json())
        .then(data => {
          if (data.rc === '1') {
            setBlogPosts(data.data);
          }
        })
        .catch(err => console.error('Error fetching blogs:', err))
        .finally(() => setLoading(false));
    }
  }, [isAuthenticated, activeTab]);

  // Fetch meta tags
  useEffect(() => {
    if (isAuthenticated && activeTab === 'seo') {
      setLoading(true);
      fetch('/Admin/get_meta.php')
        .then(res => res.json())
        .then(data => {
          if (data.rc === '1') {
            setMetaTags(data.data);
          }
        })
        .catch(err => console.error('Error fetching meta tags:', err))
        .finally(() => setLoading(false));
    }
  }, [isAuthenticated, activeTab]);

  // Fetch stats for dashboard
  useEffect(() => {
    if (isAuthenticated && activeTab === 'dashboard') {
      Promise.all([
        fetch('/Admin/get_consultations.php').then(r => r.json()),
        fetch('/Admin/get_blogs.php').then(r => r.json()),
        fetch('/Admin/get_meta.php').then(r => r.json())
      ]).then(([consults, blogs, meta]) => {
        setStats({
          consultations: consults.rc === '1' ? consults.data.length : 0,
          blogs: blogs.rc === '1' ? blogs.data.length : 0,
          metaTags: meta.rc === '1' ? meta.data.length : 0,
          views: 12453
        });
      });
    }
  }, [isAuthenticated, activeTab]);

  // Delete functions
  const deleteConsultation = (id: number) => {
    if (confirm('Are you sure you want to delete this consultation?')) {
      const formData = new FormData();
      formData.append('id', id.toString());
      
      fetch('/Admin/delete_consultation.php', {
        method: 'POST',
        body: formData
      })
        .then(res => res.json())
        .then(data => {
          if (data.rc === '1') {
            setConsultations(consultations.filter(item => item.id !== id));
            alert('Consultation deleted successfully');
          } else {
            alert('Error deleting: ' + data.message);
          }
        })
        .catch(err => alert('Error: ' + err.message));
    }
  };

  const deleteBlog = (id: number) => {
    if (confirm('Are you sure you want to delete this blog?')) {
      const formData = new FormData();
      formData.append('id', id.toString());
      
      fetch('/Admin/delete_blog.php', {
        method: 'POST',
        body: formData
      })
        .then(res => res.json())
        .then(data => {
          if (data.rc === '1') {
            setBlogPosts(blogPosts.filter(item => item.id !== id));
            alert('Blog deleted successfully');
          } else {
            alert('Error deleting: ' + data.message);
          }
        })
        .catch(err => alert('Error: ' + err.message));
    }
  };

  const deleteMeta = (id: number) => {
    if (confirm('Are you sure you want to delete this meta tag?')) {
      const formData = new FormData();
      formData.append('id', id.toString());
      
      fetch('/Admin/delete_meta.php', {
        method: 'POST',
        body: formData
      })
        .then(res => res.json())
        .then(data => {
          if (data.rc === '1') {
            setMetaTags(metaTags.filter(item => item.id !== id));
            alert('Meta tag deleted successfully');
          } else {
            alert('Error deleting: ' + data.message);
          }
        })
        .catch(err => alert('Error: ' + err.message));
    }
  };

  // Add/Update blog
  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.content || !blogForm.category) {
      alert('Please fill in title, content, and category');
      return;
    }

    const formPayload = new FormData();
    formPayload.append('title', blogForm.title);
    formPayload.append('excerpt', blogForm.excerpt);
    formPayload.append('content', blogForm.content);
    formPayload.append('category', blogForm.category);
    formPayload.append('image_url', blogForm.image_url);
    formPayload.append('tags', blogForm.tags);

    try {
      const response = await fetch('/Admin/add_blog.php', {
        method: 'POST',
        body: formPayload
      });
      const data = await response.json();
      if (data.rc === '1') {
        alert('Blog created successfully!');
        setShowAddPost(false);
        setBlogForm({ title: '', excerpt: '', content: '', category: '', image_url: '', tags: '' });
        // Refresh blogs
        fetch('/Admin/get_blogs.php')
          .then(res => res.json())
          .then(data => {
            if (data.rc === '1') setBlogPosts(data.data);
          });
      } else {
        alert('Error: ' + data.message);
      }
    } catch (err) {
      alert('Error creating blog');
    }
  };

  // Add/Update meta tag
  const handleMetaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!metaForm.page_id || !metaForm.page_title) {
      alert('Please fill in page ID and page title');
      return;
    }

    const formPayload = new FormData();
    if (metaForm.id > 0) formPayload.append('id', metaForm.id.toString());
    formPayload.append('page_id', metaForm.page_id);
    formPayload.append('page_title', metaForm.page_title);
    formPayload.append('meta_keywords', metaForm.meta_keywords);
    formPayload.append('meta_description', metaForm.meta_description);

    try {
      const response = await fetch('/Admin/add_meta.php', {
        method: 'POST',
        body: formPayload
      });
      const data = await response.json();
      if (data.rc === '1') {
        alert(metaForm.id > 0 ? 'Meta tag updated successfully!' : 'Meta tag added successfully!');
        setShowAddMeta(false);
        setMetaForm({ id: 0, page_id: '', page_title: '', meta_keywords: '', meta_description: '' });
        // Refresh meta tags
        fetch('/Admin/get_meta.php')
          .then(res => res.json())
          .then(data => {
            if (data.rc === '1') setMetaTags(data.data);
          });
      } else {
        alert('Error: ' + data.message);
      }
    } catch (err) {
      alert('Error saving meta tag');
    }
  };

  // Edit meta tag
  const editMeta = (meta: any) => {
    setMetaForm({
      id: meta.id,
      page_id: meta.page_id,
      page_title: meta.page_title,
      meta_keywords: meta.meta_keywords || '',
      meta_description: meta.meta_description || ''
    });
    setShowAddMeta(true);
  };

  // View details modal
  const viewDetails = (item: any, type: string) => {
    setSelectedItem({ ...item, type });
    setShowModal(true);
  };

  // Filter data based on search
  const filteredConsultations = consultations.filter(item =>
    item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.company?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredMetaTags = metaTags.filter(item =>
    item.page_id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.page_title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-fuchsia-50 to-pink-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent mb-2">
              Admin Portal
            </h1>
            <p className="text-gray-600">Li-Mat SOFT SOLUTIONS</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                placeholder="Enter username"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                placeholder="Enter password"
                required
              />
            </div>

            {loginError && (
              <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
            >
              Login
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-sm text-gray-600">Li-Mat SOFT SOLUTIONS</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all font-semibold"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-6 py-4 font-semibold whitespace-nowrap transition-all border-b-2 ${
                activeTab === 'dashboard'
                  ? 'border-violet-600 text-violet-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('consultations')}
              className={`px-6 py-4 font-semibold whitespace-nowrap transition-all border-b-2 ${
                activeTab === 'consultations'
                  ? 'border-violet-600 text-violet-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Consultations ({consultations.length})
            </button>
            <button
              onClick={() => setActiveTab('blog')}
              className={`px-6 py-4 font-semibold whitespace-nowrap transition-all border-b-2 ${
                activeTab === 'blog'
                  ? 'border-violet-600 text-violet-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Blog Posts ({blogPosts.length})
            </button>
            <button
              onClick={() => setActiveTab('seo')}
              className={`px-6 py-4 font-semibold whitespace-nowrap transition-all border-b-2 ${
                activeTab === 'seo'
                  ? 'border-violet-600 text-violet-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              SEO / Meta Tags ({metaTags.length})
            </button>
            <button
              onClick={() => setActiveTab('country_cms')}
              className={`px-6 py-4 font-semibold whitespace-nowrap transition-all border-b-2 flex items-center gap-2 ${
                activeTab === 'country_cms'
                  ? 'border-violet-600 text-violet-600 bg-violet-50/50'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <Globe className="w-4 h-4 text-violet-600" />
              <span>Country Pages CMS</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Overview</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-violet-600" />
                  </div>
                  <span className="text-sm text-green-600 font-semibold">+{stats.consultations}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.consultations}</h3>
                <p className="text-gray-600 text-sm">Free Consultations</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-fuchsia-100 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-fuchsia-600" />
                  </div>
                  <span className="text-sm text-blue-600 font-semibold">Static</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.blogs}</h3>
                <p className="text-gray-600 text-sm">Blog Posts</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                    <Settings className="w-6 h-6 text-pink-600" />
                  </div>
                  <span className="text-sm text-purple-600 font-semibold">SEO</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.metaTags}</h3>
                <p className="text-gray-600 text-sm">Meta Tags</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-amber-600" />
                  </div>
                  <span className="text-sm text-blue-600 font-semibold">Est.</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.views.toLocaleString()}</h3>
                <p className="text-gray-600 text-sm">Page Views</p>
              </div>
            </div>

            {/* Quick Country CMS Callout */}
            <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-3xl p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Dynamic Content Generator</span>
                </div>
                <h3 className="text-2xl font-bold">Dynamic Country Pages CMS</h3>
                <p className="text-white/80 text-sm max-w-xl">
                  Easily create new country pages (e.g. Germany, UK, Australia) or customize copy and images for existing country pages with the exact Indiana page design layout.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('country_cms')}
                className="px-6 py-3 bg-white text-violet-700 font-bold rounded-xl shadow-lg hover:bg-gray-50 transition-all hover:scale-105 whitespace-nowrap"
              >
                Manage Country Pages →
              </button>
            </div>
          </div>
        )}

        {/* Consultations Tab */}
        {activeTab === 'consultations' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold text-gray-900">Free Consultation Requests ({consultations.length})</h3>
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-violet-500"
              />
            </div>

            {loading ? (
              <div className="p-12 text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-violet-600"></div>
              </div>
            ) : filteredConsultations.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl">
                <Mail className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">No consultation requests found</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Email</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Company</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Service</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredConsultations.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-sm text-gray-900">{item.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{item.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{item.company || 'N/A'}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{item.service || 'N/A'}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {new Date(item.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button 
                              onClick={() => viewDetails(item, 'consultation')}
                              className="p-2 hover:bg-violet-50 rounded-lg transition-colors"
                              title="View"
                            >
                              <Eye className="w-4 h-4 text-violet-600" />
                            </button>
                            <button 
                              onClick={() => deleteConsultation(item.id)}
                              className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Blog Tab */}
        {activeTab === 'blog' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold text-gray-900">Blog Posts ({blogPosts.length})</h3>
              <button
                onClick={() => setShowAddPost(true)}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                <Plus className="w-5 h-5" />
                Add New Post
              </button>
            </div>

            {loading ? (
              <div className="p-12 text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-violet-600"></div>
              </div>
            ) : blogPosts.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl">
                <FileText className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">No blog posts yet</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogPosts.map((blog) => (
                  <div key={blog.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-violet-100 to-fuchsia-100">
                      {blog.image_url && (
                        <img src={blog.image_url} alt={blog.title} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="p-6">
                      <span className="inline-block px-3 py-1 bg-violet-100 text-violet-700 text-xs font-semibold rounded-full mb-3">
                        {blog.category}
                      </span>
                      <h4 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{blog.title}</h4>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{blog.excerpt || 'No excerpt'}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                        <span>{new Date(blog.created_at).toLocaleDateString()}</span>
                        <span className={`px-2 py-1 rounded ${blog.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                          {blog.status}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => deleteBlog(blog.id)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SEO / Meta Tags Tab */}
        {activeTab === 'seo' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold text-gray-900">SEO Meta Tags ({metaTags.length})</h3>
              <button
                onClick={() => {
                  setMetaForm({ id: 0, page_id: '', page_title: '', meta_keywords: '', meta_description: '' });
                  setShowAddMeta(true);
                }}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                <Plus className="w-5 h-5" />
                Add Meta Tag
              </button>
            </div>

            {loading ? (
              <div className="p-12 text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-violet-600"></div>
              </div>
            ) : filteredMetaTags.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl">
                <Settings className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">No meta tags configured yet</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Page ID</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Title</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Keywords</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Description</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredMetaTags.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.page_id}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{item.page_title}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          <div className="max-w-xs truncate">{item.meta_keywords || 'N/A'}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          <div className="max-w-xs truncate">{item.meta_description || 'N/A'}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button 
                              onClick={() => editMeta(item)}
                              className="p-2 hover:bg-violet-50 rounded-lg transition-colors"
                              title="Edit"
                            >
                              <Edit className="w-4 h-4 text-violet-600" />
                            </button>
                            <button 
                              onClick={() => deleteMeta(item.id)}
                              className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Country Pages CMS Tab */}
        {activeTab === 'country_cms' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Dynamic Country Pages CMS</h2>
                <p className="text-sm text-gray-500">Create new country pages or edit content for existing country pages with Indiana design layout</p>
              </div>
            </div>
            <CountryContentEditor />
          </div>
        )}
      </main>

      {/* View Details Modal */}
      {showModal && selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Details</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              {Object.entries(selectedItem).filter(([key]) => key !== 'type').map(([key, value]) => (
                <div key={key}>
                  <p className="text-sm font-semibold text-gray-700 capitalize">{key.replace(/_/g, ' ')}</p>
                  <p className="text-gray-900 mt-1">{value as string || 'N/A'}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Blog Post Modal */}
      {showAddPost && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowAddPost(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Create New Blog Post</h3>
              <button onClick={() => setShowAddPost(false)} className="text-gray-400 hover:text-gray-600">
                ✕
              </button>
            </div>

            <form onSubmit={handleBlogSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Title *</label>
                <input
                  type="text"
                  value={blogForm.title}
                  onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-500"
                  placeholder="Enter blog title"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Excerpt</label>
                <textarea
                  value={blogForm.excerpt}
                  onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-500"
                  rows={2}
                  placeholder="Short description (optional)"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Content *</label>
                <textarea
                  value={blogForm.content}
                  onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-500"
                  rows={6}
                  placeholder="Write your blog content..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
                <select
                  value={blogForm.category}
                  onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-500"
                  required
                >
                  <option value="">Select category</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile Apps">Mobile Apps</option>
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Cyber Security">Cyber Security</option>
                  <option value="AI/ML">AI/ML</option>
                  <option value="Industry Trends">Industry Trends</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Image URL</label>
                <input
                  type="url"
                  value={blogForm.image_url}
                  onChange={(e) => setBlogForm({ ...blogForm, image_url: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-500"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Tags</label>
                <input
                  type="text"
                  value={blogForm.tags}
                  onChange={(e) => setBlogForm({ ...blogForm, tags: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-500"
                  placeholder="react, nodejs, typescript (comma separated)"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddPost(false)}
                  className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  Publish Blog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add/Edit Meta Tag Modal */}
      {showAddMeta && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowAddMeta(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                {metaForm.id > 0 ? 'Edit Meta Tag' : 'Add New Meta Tag'}
              </h3>
              <button onClick={() => setShowAddMeta(false)} className="text-gray-400 hover:text-gray-600">
                ✕
              </button>
            </div>

            <form onSubmit={handleMetaSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Page ID * (e.g., home, about, contact)</label>
                <input
                  type="text"
                  value={metaForm.page_id}
                  onChange={(e) => setMetaForm({ ...metaForm, page_id: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-500"
                  placeholder="home"
                  required
                  disabled={metaForm.id > 0}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Page Title *</label>
                <input
                  type="text"
                  value={metaForm.page_title}
                  onChange={(e) => setMetaForm({ ...metaForm, page_title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-500"
                  placeholder="LimatSoft Solutions - Web Development Services"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Meta Keywords</label>
                <textarea
                  value={metaForm.meta_keywords}
                  onChange={(e) => setMetaForm({ ...metaForm, meta_keywords: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-500"
                  rows={2}
                  placeholder="web development, mobile apps, digital marketing"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Meta Description</label>
                <textarea
                  value={metaForm.meta_description}
                  onChange={(e) => setMetaForm({ ...metaForm, meta_description: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-500"
                  rows={3}
                  placeholder="Professional web development and digital marketing services..."
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddMeta(false)}
                  className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  {metaForm.id > 0 ? 'Update' : 'Add'} Meta Tag
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
