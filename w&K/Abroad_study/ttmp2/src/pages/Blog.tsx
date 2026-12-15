import { useState, useMemo } from 'react';
import { blogPosts } from '../data';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

const categories = ['All', 'Study Guides', 'Test Prep', 'Application Tips', 'Visa Guides', 'Finance', 'Student Life', 'Comparisons'];

export default function Blog({ navigate }: Props) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => blogPosts.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  }), [activeCategory, search]);

  const featured = blogPosts[0];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-[#0b1437] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-2">Expert Knowledge</p>
          <h1 className="font-display text-5xl text-white font-bold mb-4">Blog & <span className="italic text-[#e8a735]">Resources</span></h1>
          <p className="text-white/60 max-w-xl">Study abroad guides, application tips, visa guidance, and student life insights from our expert counsellors.</p>
        </div>
      </section>

      {/* Featured post */}
      <section className="py-10 bg-[#fafaf7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm grid md:grid-cols-2 card-hover cursor-pointer" onClick={() => navigate('blog')}>
            <div className="relative h-64 md:h-auto overflow-hidden">
              <img src={featured.image} alt={featured.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-[#e8a735] text-[#0b1437] text-xs font-bold px-3 py-1.5 rounded-full">
                Featured
              </div>
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="text-[#e8a735] font-semibold text-xs uppercase tracking-wider">{featured.category}</span>
              <h2 className="font-display text-2xl text-[#0b1437] font-bold mt-2 mb-3">{featured.title}</h2>
              <p className="text-[#0b1437]/60 text-sm leading-relaxed mb-5">{featured.excerpt}</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#0b1437] flex items-center justify-center text-white text-xs font-bold">
                  {featured.author[0]}
                </div>
                <div>
                  <div className="text-[#0b1437] font-medium text-sm">{featured.author}</div>
                  <div className="text-[#0b1437]/40 text-xs">{featured.date} · {featured.readTime} read</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & search */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat ? 'bg-[#0b1437] text-white' : 'bg-gray-100 text-[#0b1437]/70 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search articles..."
            className="px-4 py-2 border-2 border-gray-100 rounded-xl text-sm w-full sm:w-56 focus:border-[#e8a735] focus:outline-none"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.length === 0 ? (
            <div className="col-span-3 text-center py-16">
              <div className="text-5xl mb-3">📝</div>
              <h3 className="font-display text-xl text-[#0b1437] font-bold">No articles found</h3>
              <p className="text-[#0b1437]/40 text-sm mt-1">Try a different category or search term</p>
            </div>
          ) : filtered.map(post => (
            <div key={post.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 card-hover cursor-pointer" onClick={() => navigate('blog')}>
              <div className="relative h-44 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
                <div className="absolute top-3 left-3 bg-white text-[#0b1437] text-xs font-semibold px-2.5 py-1 rounded-full shadow">
                  {post.category}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-[#0b1437] font-bold text-lg mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-[#0b1437]/55 text-sm line-clamp-3 mb-4">{post.excerpt}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {post.tags.map(tag => (
                    <span key={tag} className="text-xs bg-[#f5f0e8] text-[#0b1437]/70 px-2.5 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-[#0b1437]/40">
                  <span>✍️ {post.author}</span>
                  <span>📖 {post.readTime} read</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter CTA */}
      <section className="py-14 bg-[#0b1437]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl text-white font-bold mb-3">Get Study Abroad Tips in Your Inbox</h2>
          <p className="text-white/50 text-sm mb-6">Weekly updates on scholarships, visa changes, and expert advice.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input type="email" placeholder="your@email.com" className="flex-1 px-4 py-3 rounded-xl text-sm text-[#0b1437] outline-none" />
            <button className="px-5 py-3 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors text-sm whitespace-nowrap">Subscribe →</button>
          </div>
        </div>
      </section>
    </div>
  );
}
