import React, { useState } from 'react';
import { Sparkles, Clock, ChevronRight, User } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState('All');

  const tags = ['All', 'Astrology', 'Numerology', 'Pooja Vidhi', 'Vastu', 'Spirituality'];

  const articles = [
    {
      id: '1',
      title: 'Understanding Life Path Numbers and Their Significance',
      category: 'Numerology',
      readTime: '6 min read',
      date: 'May 20, 2026',
      author: 'Neha Rao',
      summary: 'Explore how your Life Path number acts as the cosmic compass for your purpose, relationships, and hidden potential.',
      image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: '2',
      title: 'Benefits of Navagraha Shanti Puja in Your Life',
      category: 'Pooja Vidhi',
      readTime: '8 min read',
      date: 'May 18, 2026',
      author: 'Dr. Arvind Sharma',
      summary: 'Discover how propitiating the nine celestial planets dissolves malefic obstacles and brings harmony to family and career.',
      image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: '3',
      title: 'How Vastu Can Bring Peace and Positivity in Your Home',
      category: 'Vastu',
      readTime: '5 min read',
      date: 'May 15, 2026',
      author: 'Pandit Ramesh Ji',
      summary: 'Simple, non-demolition Vedic adjustments for your main door, kitchen, and meditation corner to attract abundant prana.',
      image: 'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const filtered = selectedTag === 'All' ? articles : articles.filter((a) => a.category === selectedTag);

  return (
    <div className="min-h-screen bg-[#070B18] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">Vedic Knowledge</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Latest Articles & Wisdom</h1>
          <p className="text-xs text-gray-400 mt-2">Insights on numerology, astrology, rituals, and living with spiritual alignment</p>
        </div>

        {/* Category Pills (Matching UI Screen 13) */}
        <div className="flex justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTag(t)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition whitespace-nowrap ${
                selectedTag === t
                  ? 'bg-amber-400 text-black'
                  : 'bg-[#0E1428] text-gray-300 border border-white/10 hover:border-amber-400/40'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Article Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filtered.map((art) => (
            <div
              key={art.id}
              className="rounded-3xl overflow-hidden bg-[#0E1428] border border-amber-500/20 hover:border-amber-400/50 shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="h-48 overflow-hidden">
                  <img src={art.image} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-amber-300 font-semibold">
                    <span>{art.category}</span>
                    <span className="text-gray-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {art.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                    {art.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-white/5 mt-4 flex items-center justify-between text-xs text-gray-400">
                <span>By {art.author}</span>
                <span className="text-amber-400 font-bold group-hover:translate-x-1 transition flex items-center gap-1">
                  Read Article →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
