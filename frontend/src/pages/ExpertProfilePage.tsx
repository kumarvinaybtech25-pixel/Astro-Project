import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShieldCheck, PhoneCall, MessageSquare, Award, Clock, ChevronRight, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from '../components/auth/AuthModal';

export const ExpertProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [expert, setExpert] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'about' | 'reviews' | 'expertise' | 'availability'>('about');
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res: any = await api.get(`/consultations/experts/${id}`);
      setExpert(res?.data || res);
    } catch (e) {
      // Fallback
      const listRes: any = await api.get('/consultations/experts');
      const found = listRes?.data?.find((x: any) => x.id === id) || listRes?.data?.[0];
      setExpert(found);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !expert) {
    return (
      <div className="min-h-screen bg-[#070B18] flex items-center justify-center text-amber-400">
        Loading expert profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070B18] text-white py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-6">
          <Link to="/" className="hover:text-amber-400">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/consultations" className="hover:text-amber-400">Consultations</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-amber-400">{expert.fullName}</span>
        </div>

        {/* Profile Header Card (Matching UI Screen 10) */}
        <div className="rounded-3xl p-8 bg-[#0E1428] border border-amber-500/30 shadow-2xl mb-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <img
                src={expert.avatarUrl}
                alt={expert.fullName}
                className="w-32 h-32 rounded-3xl object-cover border-2 border-amber-400/50 shadow-xl"
              />
              <span className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full bg-emerald-500 text-black font-extrabold text-[10px]">
                ONLINE
              </span>
            </div>

            <div className="flex-1 text-center md:text-left space-y-2">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{expert.fullName}</h1>
                  <p className="text-xs text-amber-300 font-semibold mt-0.5">{expert.specialization}</p>
                  <p className="text-xs text-gray-400 mt-1">{expert.education || 'Certified Vedic Scholar'}</p>
                </div>
                <div className="text-center md:text-right">
                  <span className="text-3xl font-black text-amber-400">₹{expert.ratePerMinute}</span>
                  <span className="text-xs text-gray-400"> / min</span>
                </div>
              </div>

              {/* Stats Bar (245+ Happy Clients, 12+ Years Exp, 4.9 Rating, 98% Satisfaction) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 text-center">
                <div className="p-2.5 rounded-xl bg-white/5">
                  <span className="text-base font-extrabold text-white block">{expert.consultationsCount || 245}+</span>
                  <span className="text-[10px] text-gray-400">Happy Clients</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5">
                  <span className="text-base font-extrabold text-white block">{expert.experienceYears || 12}+</span>
                  <span className="text-[10px] text-gray-400">Years Exp</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5">
                  <span className="text-base font-extrabold text-amber-400 block flex items-center justify-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {expert.rating || 4.9}
                  </span>
                  <span className="text-[10px] text-gray-400">Rating</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5">
                  <span className="text-base font-extrabold text-emerald-400 block">98%</span>
                  <span className="text-[10px] text-gray-400">Satisfaction</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => navigate('/consultations')}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black font-extrabold text-sm shadow-md shadow-amber-500/20 transition flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  Consult Now
                </button>
                <button
                  onClick={() => alert(`Direct message request sent to ${expert.fullName}`)}
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/15 transition flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-amber-400" />
                  Message
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-white/10 mb-8 gap-8 text-sm font-semibold">
          {[
            { id: 'about', label: 'About' },
            { id: 'reviews', label: `Reviews (${expert.reviews?.length || 24})` },
            { id: 'expertise', label: 'Expertise & Skills' },
            { id: 'availability', label: 'Availability' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 transition relative ${
                activeTab === tab.id
                  ? 'text-amber-400 border-b-2 border-amber-400'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="rounded-3xl p-8 bg-[#0E1428] border border-white/10">
          {activeTab === 'about' && (
            <div className="space-y-6 text-sm text-gray-300 leading-relaxed">
              <h3 className="text-lg font-bold text-white">About {expert.fullName}</h3>
              <p>{expert.about}</p>
              <p>
                Having guided thousands of devotees globally, he holds deep reverence for the ancient Vedic traditions. His consultations blend scientific horoscopic precision with practical karmic remedies, gemstone recommendations, and mantra japa.
              </p>
              <div className="pt-4">
                <h4 className="font-bold text-white mb-2 text-xs uppercase tracking-wider text-amber-400">
                  Spiritual Languages
                </h4>
                <div className="flex gap-2">
                  {expert.languages?.map((lang: string) => (
                    <span key={lang} className="px-3 py-1 rounded-lg bg-white/5 text-xs text-white">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white mb-4">Devotee Reviews</h3>
              {[
                { name: 'Dr. Alok Verma', text: 'Remarkable accuracy in Kundli analysis. The remedy suggested brought immense peace to our family during a stressful transition.', rating: 5, date: '2 weeks ago' },
                { name: 'Sunita Reddy', text: 'Such a compassionate and patient listener. Answered every single question regarding my daughter’s marriage and career with great detail.', rating: 5, date: '1 month ago' },
              ].map((rev, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">{rev.name}</span>
                    <span className="text-gray-400">{rev.date}</span>
                  </div>
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-gray-300">{rev.text}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'expertise' && (
            <div className="space-y-4 text-sm">
              <h3 className="text-lg font-bold text-white mb-4">Areas of Spiritual Mastery</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Kundli & Birth Chart Analysis',
                  'Career & Financial Prosperity Astrology',
                  'Marriage Compatibility (Guna Milan)',
                  'Vedic Gemology & Rudraksha Guidance',
                  'Chaldean & Pythagorean Numerology',
                  'Vastu Shastra Rectification',
                ].map((skill, i) => (
                  <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'availability' && (
            <div className="space-y-4 text-sm">
              <h3 className="text-lg font-bold text-white">Daily Schedule & Slots</h3>
              <p className="text-xs text-gray-400">
                Regular consultation hours are Monday through Saturday, from 09:00 AM to 08:00 PM IST.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => navigate('/consultations')}
                  className="px-6 py-2.5 rounded-xl bg-amber-400 text-black font-bold text-xs"
                >
                  Book Next Available Slot
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};
