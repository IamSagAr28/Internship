import { useState } from 'react';
import { Calendar, User, ArrowRight, Tag, BookOpen, Clock } from 'lucide-react';
import { useData } from '../context/DataContext';
import './PageBase.css';
import './Blog.css';

export default function Blog() {
  const { blogs } = useData();
  const [selectedPost, setSelectedPost] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Travel Tips', 'Itinerary Ideas', 'Budget Travel', 'Planning Advice', 'Tour Guides'];

  const filteredPosts = activeCategory === 'All'
    ? blogs
    : blogs.filter(post => post.category === activeCategory);

  return (
    <div className="page-wrapper">
      <div className="page-header blog-header">
        <div className="container">
          <h1>Travel Blog & Guides</h1>
          <p className="breadcrumbs">Home / Travel Blog</p>
        </div>
      </div>

      <section className="container section-content">
        <div className="blog-intro text-center mb-10 scroll-reveal">
          <h2 className="section-title gradient-text">Insider Guides & Expert Travel Advice</h2>
          <p className="section-subtitle">Read travel tips, destination itineraries, packing guidelines, and smart booking advice from the official World Nest Holidays blog.</p>
        </div>

        {/* Blog Category Filter */}
        <div className="category-filter scroll-reveal">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="blog-grid">
          {filteredPosts.map((post, idx) => (
            <article 
              key={post.id} 
              className="blog-card scroll-reveal"
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <div className="blog-card-image" style={{ backgroundImage: `url(${post.image})` }}>
                <span className="blog-card-category">{post.category}</span>
              </div>
              
              <div className="blog-card-body">
                <div className="blog-card-meta">
                  <span className="meta-item-blog"><Calendar size={14} /> {post.date}</span>
                  <span className="meta-item-blog"><Clock size={14} /> {post.readTime}</span>
                </div>
                
                <h3 className="blog-card-title">{post.title}</h3>
                <p className="blog-card-summary">{post.summary}</p>
                
                <div className="blog-tags-row">
                  {post.tags.map(t => (
                    <span key={t} className="blog-tag"><Tag size={12} /> {t}</span>
                  ))}
                </div>

                <div className="blog-card-footer">
                  <span className="blog-author"><User size={14} /> By {post.author}</span>
                  <button 
                    className="btn-read-more" 
                    onClick={() => setSelectedPost(post)}
                  >
                    Read Article <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Blog Lightbox Reader */}
      {selectedPost && (
        <div className="blog-lightbox" onClick={() => setSelectedPost(null)}>
          <div className="blog-lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="blog-lightbox-close" onClick={() => setSelectedPost(null)}>×</button>
            <div className="blog-lightbox-image" style={{ backgroundImage: `url(${selectedPost.image})` }}>
              <span className="blog-card-category">{selectedPost.category}</span>
            </div>
            <div className="blog-lightbox-body">
              <div className="blog-card-meta">
                <span className="meta-item-blog"><Calendar size={14} /> {selectedPost.date}</span>
                <span className="meta-item-blog"><User size={14} /> By {selectedPost.author}</span>
                <span className="meta-item-blog"><Clock size={14} /> {selectedPost.readTime}</span>
              </div>
              
              <h2 className="lightbox-post-title">{selectedPost.title}</h2>
              
              <div className="lightbox-post-text">
                <p className="lead-text">{selectedPost.summary}</p>
                
                <p>Planning a holiday can be a wonderful yet intricate experience. At World Nest Holidays, we design customized tour itineraries that match your exact interests, schedule, and budget. Our local experts are committed to ensuring a safe, exciting, and relaxing experience for all types of travelers.</p>
                
                <h3>Key Takeaways & Travel Recommendations:</h3>
                <ul>
                  <li><strong>Research Early</strong>: Secure visa requirements and booking confirmations at least 4-6 weeks prior to departure.</li>
                  <li><strong>Budgeting</strong>: Always set aside a contingency fund for emergency transfers and optional local sightseeing tours.</li>
                  <li><strong>Pack Smart</strong>: Roll your clothes to save space, and carry a basic first-aid kit alongside physical copies of your travel documents.</li>
                  <li><strong>Local Assistance</strong>: Avail our 24/7 dedicated support desk and travel guides for hassle-free updates on local transport.</li>
                </ul>

                <p>Have an upcoming trip in mind? Check out our premium Domestic and International Tour Packages, or get a custom free holiday quote from our support team today!</p>
              </div>

              <div className="lightbox-footer">
                <a href="/booking" className="btn btn-primary" onClick={() => setSelectedPost(null)}>Book Your Dream Trip Now</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
