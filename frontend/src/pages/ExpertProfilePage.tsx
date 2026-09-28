import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  ShieldCheck,
  PhoneCall,
  Video,
  Clock,
  Calendar,
  MessageSquare,
  Award,
  ChevronRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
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
    fetchExpertProfile();
  }, [id]);

  const fetchExpertProfile = async () => {
    try {
      const listRes: any = await api.get('/consultations/experts');
      const found = listRes?.data?.find((x: any) => x.id === id) || listRes?.data?.[0];
      setExpert(found);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !expert) {
    return (
      <div className="min-h-screen bg-[#F5F0E6] flex items-center justify-center text-[#C85A32] font-bold">
        Loading expert profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-[#7E7688] mb-6">
          <Link to="/" className="hover:text-[#C85A32] transition">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#DFD4BE]" />
          <Link to="/consultations" className="hover:text-[#C85A32] transition">Consultations</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#DFD4BE]" />
          <span className="text-[#C85A32]">{expert.fullName}</span>
        </div>

        {/* Profile Header Card (Floating Card) */}
        <div className="card-floating rounded-3xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <img
                src={expert.avatarUrl}
                alt={expert.fullName}
                className="w-32 h-32 rounded-3xl object-cover border-2 border-[#DFD4BE] shadow-md"
              />
              <span className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold text-[10px] border border-white shadow-xs">
                ONLINE
              </span>
            </div>

            <div className="flex-1 text-center md:text-left space-y-2">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D1823]">{expert.fullName}</h1>
                  <p className="text-xs text-[#C85A32] font-bold mt-0.5">{expert.specialization}</p>
                  <p className="text-xs text-[#7E7688] mt-1 font-medium">{expert.education || 'Certified Vedic Scholar'}</p>
                </div>
                <div className="text-center md:text-right">
                  <span className="text-3xl font-black text-[#C85A32]">₹{expert.ratePerMinute}</span>
                  <span className="text-xs text-[#7E7688] font-semibold"> / min</span>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#F0E8D8] text-center">
                <div className="p-2.5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE]">
                  <span className="text-base font-extrabold text-[#1D1823] block">{expert.consultationsCount || 245}+</span>
                  <span className="text-[10px] text-[#7E7688] font-medium">Happy Clients</span>
                </div>
                <div className="p-2.5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE]">
                  <span className="text-base font-extrabold text-[#1D1823] block">{expert.experienceYears || 12}+</span>
                  <span className="text-[10px] text-[#7E7688] font-medium">Years Exp</span>
                </div>
                <div className="p-2.5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE]">
                  <span className="text-base font-extrabold text-[#D48B28] block flex items-center justify-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-[#D48B28]" /> {expert.rating || 4.9}
                  </span>
                  <span className="text-[10px] text-[#7E7688] font-medium">Rating</span>
                </div>
                <div className="p-2.5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE]">
                  <span className="text-base font-extrabold text-emerald-700 block">98%</span>
                  <span className="text-[10px] text-[#7E7688] font-medium">Satisfaction</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
                <button
                  onClick={() => navigate('/consultations')}
                  className="px-8 py-3 rounded-2xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-sm shadow-md shadow-terracotta-500/20 transition hover:scale-105 flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  Consult Now
                </button>
                <button
                  onClick={() => alert(`Direct message request sent to ${expert.fullName}`)}
                  className="px-6 py-3 rounded-2xl bg-[#FAF8F3] hover:bg-[#F5F0E6] text-[#1D1823] font-bold text-sm border border-[#DFD4BE] transition shadow-xs flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-[#C85A32]" />
                  Message
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#DFD4BE] mb-8 gap-6 sm:gap-8 text-sm font-bold overflow-x-auto no-scrollbar">
          {[
            { id: 'about', label: 'About' },
            { id: 'reviews', label: `Reviews (${expert.reviews?.length || 24})` },
            { id: 'expertise', label: 'Expertise & Skills' },
            { id: 'availability', label: 'Availability' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 transition whitespace-nowrap relative ${
                activeTab === tab.id
                  ? 'text-[#C85A32] border-b-2 border-[#C85A32]'
                  : 'text-[#7E7688] hover:text-[#1D1823]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents (Floating Card) */}
        <div className="card-floating rounded-3xl p-8">
          {activeTab === 'about' && (
            <div className="space-y-6 text-sm text-[#484152] leading-relaxed font-medium">
              <h3 className="text-lg font-bold text-[#1D1823]">About {expert.fullName}</h3>
              <p>{expert.about}</p>
              <p>
                Having guided thousands of devotees globally, he holds deep reverence for ancient Vedic traditions. His consultations blend scientific horoscopic precision with practical karmic remedies, gemstone recommendations, and mantra japa.
              </p>
              <div className="pt-4">
                <h4 className="font-bold text-[#1D1823] mb-2 text-xs uppercase tracking-wider text-[#C85A32]">
                  Spiritual Languages
                </h4>
                <div className="flex flex-wrap gap-2">
                  {expert.languages?.map((lang: string) => (
                    <span key={lang} className="px-3 py-1 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-xs font-semibold text-[#1D1823]">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-[#1D1823] mb-4">Devotee Reviews</h3>
              {[
                { name: 'Dr. Alok Verma', text: 'Remarkable accuracy in Kundli analysis. The remedy suggested brought immense peace to our family during a stressful transition.', rating: 5, date: '2 weeks ago' },
                { name: 'Sunita Reddy', text: 'Such a compassionate and patient listener. Answered every single question regarding my daughter’s marriage and career with great detail.', rating: 5, date: '1 month ago' },
              ].map((rev, i) => (
                <div key={i} className="p-5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#1D1823]">{rev.name}</span>
                    <span className="text-[#7E7688] font-medium">{rev.date}</span>
                  </div>
                  <div className="flex gap-1 text-[#D48B28]">
                    {[...Array(rev.rating)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-[#D48B28]" />
                    ))}
                  </div>
                  <p className="text-xs text-[#484152] font-medium leading-relaxed">{rev.text}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'expertise' && (
            <div className="space-y-4 text-sm">
              <h3 className="text-lg font-bold text-[#1D1823] mb-4">Areas of Spiritual Mastery</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Kundli & Birth Chart Analysis',
                  'Career & Financial Prosperity Astrology',
                  'Marriage Compatibility (Guna Milan)',
                  'Vedic Gemology & Rudraksha Guidance',
                  'Chaldean & Pythagorean Numerology',
                  'Vastu Shastra Rectification',
                ].map((skill, i) => (
                  <div key={i} className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] text-xs font-semibold text-[#1D1823]">
                    <CheckCircle2 className="w-4 h-4 text-[#C85A32] shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'availability' && (
            <div className="space-y-4 text-sm">
              <h3 className="text-lg font-bold text-[#1D1823]">Daily Schedule & Slots</h3>
              <p className="text-xs text-[#484152] font-medium">
                Regular consultation hours are Monday through Saturday, from 09:00 AM to 08:00 PM IST.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => navigate('/consultations')}
                  className="px-6 py-2.5 rounded-xl bg-[#C85A32] text-white font-bold text-xs shadow-md shadow-terracotta-500/20"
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
