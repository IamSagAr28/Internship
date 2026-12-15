import { useState } from 'react';
import { BLOG_POSTS } from '../data/constants';

interface BlogPageProps {
  onNavigate: (page: string) => void;
}

export default function BlogPage({ onNavigate }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Study Guides', 'Application Tips', 'Scholarships', 'Visa Guidance', 'Test Prep', 'Student Life', 'Career Advice'];

  const filtered = BLOG_POSTS.filter(post => {
    const matchCat = activeCategory === 'All' || post.category === activeCategory;
    const matchSearch = !searchQuery || post.title.toLowerCase().includes(searchQuery.toLowerCase()) || post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#FAFAF5] pt-24">
      <div className="bg-[#0B1B3E] py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-label text-[#F59E0B] mb-2">Expert Insights</div>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-3">
            Blog & <span className="italic text-[#F59E0B]">Resources</span>
          </h1>
          <p className="text-white/60 max-w-xl mb-6">Study abroad guides, visa tips, application advice, and student life stories from our expert counsellors and alumni.</p>
          <div className="max-w-md flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5">
            <svg className="w-4 h-4 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="flex-1 bg-transparent text-white placeholder:text-white/40 text-sm outline-none"
            />
          </div>
        </div>
      </div>

      {/* Category filters */}
      <div className="bg-white border-b border-gray-100 px-6 py-3 sticky top-16 z-20">
        <div className="max-w-7xl mx-auto flex gap-2 overflow-x-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${activeCategory === cat ? 'bg-[#E84B1A] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Featured post */}
        {filtered.length > 0 && activeCategory === 'All' && !searchQuery && (
          <div className="mb-10">
            <button
              onClick={() => onNavigate('blog')}
              className="w-full bg-white rounded-3xl overflow-hidden border border-gray-100 group text-left card-lift"
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-64 md:h-auto overflow-hidden">
                  <img src={filtered[0].image} alt={filtered[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <span className="inline-block bg-[#E84B1A] text-white text-xs font-semibold px-3 py-1 rounded-full mb-3 w-fit">{filtered[0].category}</span>
                  <h2 className="font-serif text-2xl md:text-3xl text-[#0B1B3E] leading-tight mb-3 group-hover:text-[#E84B1A] transition-colors">{filtered[0].title}</h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{filtered[0].excerpt}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span className="font-medium text-gray-600">{filtered[0].author}</span>
                    <span>·</span>
                    <span>{filtered[0].date}</span>
                    <span>·</span>
                    <span>{filtered[0].readTime} read</span>
                  </div>
                </div>
              </div>
            </button>
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(activeCategory === 'All' && !searchQuery ? filtered.slice(1) : filtered).map(post => (
            <button
              key={post.id}
              onClick={() => onNavigate('blog')}
              className="card-lift bg-white rounded-2xl overflow-hidden text-left group border border-gray-100"
            >
              <div className="relative h-44 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 bg-[#E84B1A] text-white text-xs font-semibold px-2.5 py-1 rounded-full">{post.category}</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-[#0B1B3E] text-sm leading-snug mb-2 group-hover:text-[#E84B1A] transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 mb-3">{post.excerpt}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {post.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-50">
                  <span className="font-medium text-gray-600">{post.author}</span>
                  <div className="flex items-center gap-1.5">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📰</div>
            <div className="font-bold text-[#0B1B3E] text-xl mb-2">No articles found</div>
            <div className="text-gray-400">Try a different search term or category</div>
          </div>
        )}

        {/* Newsletter */}
        <div className="mt-14 bg-[#0B1B3E] rounded-3xl p-8 text-center">
          <h2 className="font-serif text-3xl text-white mb-2">Get Articles Delivered to Your Inbox</h2>
          <p className="text-white/60 mb-6">Join 80,000+ students who get weekly study abroad tips.</p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input type="email" placeholder="Your email address" className="flex-1 px-4 py-3 rounded-xl text-sm outline-none text-gray-700 placeholder:text-gray-400" />
            <button className="bg-[#E84B1A] hover:bg-[#d43e10] text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors whitespace-nowrap">
              Subscribe →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
