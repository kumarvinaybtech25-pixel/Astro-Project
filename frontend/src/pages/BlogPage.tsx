import React, { useState } from 'react';
import { Calendar, User, ArrowRight, Sparkles } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState('All');

  const tags = ['All', 'Numerology', 'Astrology', 'Vastu', 'Rituals'];

  const articles = [
    {
      id: '1',
      title: 'Decoding the Significance of Rohini Nakshatra in Krishna Janmashtami',
      summary: 'Explore why Lord Krishna chose midnight during Rohini Nakshatra and the deep spiritual vibrations of this lunar mansion.',
      category: 'Rituals',
      author: 'Acharya Vidyadhar',
      date: 'Aug 28, 2026',
      image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: '2',
      title: 'Power of Master Numbers 11, 22, and 33 in Chaldean Numerology',
      summary: 'Understand the elevated spiritual mission, karmic gifts, and life challenges carried by individuals with master numbers.',
      category: 'Numerology',
      author: 'Neha Rao',
      date: 'Aug 24, 2026',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: '3',
      title: 'North-East (Ishanya) Vastu Rectification for Financial Growth',
      summary: 'Simple, non-demolition Vedic adjustments for clearing sacred water energy blockages in your home or workspace.',
      category: 'Vastu',
      author: 'Pandit Ramesh Ji',
      date: 'Aug 19, 2026',
      image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const filtered = selectedTag === 'All' ? articles : articles.filter((a) => a.category === selectedTag);

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#DFD4BE] text-[#C85A32] text-xs font-bold mb-2 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            Vedic Knowledge & Sacred Articles
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1D1823] tracking-tight">Latest Articles & Wisdom</h1>
          <p className="text-xs sm:text-sm text-[#484152] mt-1.5 font-medium">Insights on numerology, astrology, rituals, and living with spiritual alignment</p>
        </div>

        {/* Category Pills */}
        <div className="flex justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar touch-pan-x">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTag(t)}
              className={`px-5 py-2 rounded-2xl text-xs font-bold transition whitespace-nowrap ${
                selectedTag === t
                  ? 'bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white shadow-md shadow-terracotta-500/20'
                  : 'bg-white text-[#484152] border border-[#DFD4BE] hover:border-[#C85A32] hover:text-[#C85A32] shadow-xs'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Article Cards Grid (Floating Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filtered.map((art) => (
            <div
              key={art.id}
              className="card-floating rounded-3xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="h-48 overflow-hidden bg-[#FAF1E3]">
                  <img src={art.image} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#7E7688]">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F9ECE5] text-[#C85A32] text-[10px] font-bold border border-[#F3D5C7]">
                      {art.category}
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-[#C85A32]" /> {art.date}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#1D1823] group-hover:text-[#C85A32] transition leading-snug">
                    {art.title}
                  </h3>

                  <p className="text-xs text-[#484152] leading-relaxed line-clamp-3 font-medium">
                    {art.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-[#F0E8D8] mt-2 flex items-center justify-between text-xs">
                <span className="text-[#7E7688] font-semibold">By {art.author}</span>
                <span className="font-bold text-[#C85A32] group-hover:translate-x-1 transition flex items-center gap-1">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
