import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, ShieldCheck, PhoneCall, Video, MessageCircle, Clock, Search, Filter, Sparkles, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from '../components/auth/AuthModal';

export const ConsultationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [experts, setExperts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All Experts');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Booking Consultation Modal State
  const [selectedExpert, setSelectedExpert] = useState<any>(null);
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [consultationDate, setConsultationDate] = useState(new Date().toISOString().split('T')[0]);
  const [consultationTime, setConsultationTime] = useState('03:30 PM');
  const [isBooking, setIsBooking] = useState(false);

  const categories = [
    'All Experts',
    'Astrologers',
    'Numerologists',
    'Tarot Readers',
    'Vastu Experts',
  ];

  useEffect(() => {
    fetchExperts();
  }, [selectedCategory]);

  const fetchExperts = async () => {
    setLoading(true);
    try {
      const res: any = await api.get('/consultations/experts', {
        params: {
          category: selectedCategory !== 'All Experts' ? selectedCategory : undefined,
        },
      });
      setExperts(res?.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleStartConsultation = async () => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }

    setIsBooking(true);
    try {
      // 1. Create Consultation
      const res: any = await api.post('/consultations', {
        expertId: selectedExpert.id,
        date: consultationDate,
        time: consultationTime,
        durationMinutes,
        topic: 'Personal Life & Cosmic Guidance',
      });

      const { consultation, paymentOrder } = res.data;

      // 2. Confirm simulated payment
      await api.post(`/consultations/${consultation.id}/confirm-payment`, {
        orderId: paymentOrder.orderId,
        paymentId: `pay_cons_${Date.now()}`,
        signature: 'verified_sig',
      });

      // 3. Navigate directly to Video Room!
      setSelectedExpert(null);
      navigate(`/consultations/room/${consultation.id}`);
    } catch (err: any) {
      alert(err?.message || 'Failed to book consultation');
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#DFD4BE] text-[#C85A32] text-xs font-bold mb-2 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            Verified Acharyas & Astrologers
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1D1823] tracking-tight">
            Live Consultations
          </h1>
          <p className="text-xs sm:text-sm text-[#484152] mt-1 font-medium">
            Connect with verified Vedic experts for immediate audio and video guidance
          </p>
        </div>

        {/* Category Pills (Warm Sand Theme) */}
        <div className="flex gap-2.5 overflow-x-auto pb-4 mb-6 no-scrollbar touch-pan-x">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white shadow-md shadow-terracotta-500/20 scale-105'
                  : 'bg-white text-[#484152] border border-[#DFD4BE] hover:border-[#C85A32] hover:text-[#C85A32] shadow-xs'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Reassurance Bar (Floating Card) */}
        <div className="py-3 px-6 rounded-2xl bg-white border border-[#DFD4BE] shadow-xs mb-8 flex flex-wrap items-center justify-around gap-4 text-xs font-semibold text-[#484152]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Secure Video & Voice Calls</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E5A93C]" />
            <span>Verified Masters from Kashi & Haridwar</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C85A32]" />
            <span>Private & Confidential End-to-End</span>
          </div>
        </div>

        {/* Experts List (Floating Anti-Gravity Cards) */}
        {loading ? (
          <div className="py-20 text-center text-[#C85A32] font-bold animate-pulse">
            Connecting with celestial experts...
          </div>
        ) : (
          <div className="space-y-4">
            {experts.map((exp) => (
              <div
                key={exp.id}
                className="card-floating rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6"
              >
                {/* Left: Avatar & Info */}
                <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                  <div className="relative">
                    <img
                      src={exp.avatarUrl}
                      alt={exp.fullName}
                      className="w-24 h-24 rounded-2xl object-cover border-2 border-[#DFD4BE] shadow-md"
                    />
                    <span className="absolute -bottom-1.5 -right-1.5 px-2 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold text-[9px] border border-white flex items-center gap-1 shadow-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> LIVE
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <Link to={`/experts/${exp.id}`} className="text-xl font-bold text-[#1D1823] hover:text-[#C85A32] transition">
                        {exp.fullName}
                      </Link>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F9ECE5] text-[#C85A32] text-[10px] font-bold border border-[#F3D5C7]">
                        {exp.specialization}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-[#484152]">
                      <span className="flex items-center text-[#D48B28] font-bold">
                        <Star className="w-3.5 h-3.5 fill-[#D48B28] mr-1" />
                        {exp.rating}
                      </span>
                      <span>•</span>
                      <span className="font-medium">{exp.experienceYears}+ Years Exp</span>
                      <span>•</span>
                      <span className="font-medium">{exp.consultationsCount}+ consultations</span>
                    </div>

                    <p className="text-xs text-[#484152] max-w-xl line-clamp-2 font-medium">
                      {exp.about}
                    </p>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1 text-[11px] text-[#7E7688]">
                      <span>Languages:</span>
                      {exp.languages?.map((lang: string) => (
                        <span key={lang} className="px-2 py-0.5 rounded-md bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] font-semibold text-[10px]">
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Rate & Action Buttons */}
                <div className="flex flex-col items-center sm:items-end gap-3 shrink-0">
                  <div className="text-center sm:text-right">
                    <span className="text-2xl font-black text-[#C85A32]">₹{exp.ratePerMinute}</span>
                    <span className="text-xs text-[#7E7688] font-semibold"> / min</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedExpert(exp)}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-xs shadow-md shadow-terracotta-500/20 transition hover:scale-105 flex items-center gap-1.5"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      Consult Now
                    </button>
                    <Link
                      to={`/experts/${exp.id}`}
                      className="px-4 py-2.5 rounded-xl bg-[#FAF8F3] hover:bg-[#F5F0E6] text-[#1D1823] font-bold text-xs border border-[#DFD4BE] transition shadow-xs"
                    >
                      View Profile
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Instant Consultation Booking Modal */}
      {selectedExpert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D1823]/40 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white border border-[#DFD4BE] p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F0E8D8] pb-4">
              <div>
                <h3 className="text-base font-bold text-[#1D1823]">Consult with {selectedExpert.fullName}</h3>
                <span className="text-xs text-[#C85A32] font-semibold">{selectedExpert.specialization} • ₹{selectedExpert.ratePerMinute}/min</span>
              </div>
              <button
                onClick={() => setSelectedExpert(null)}
                className="text-[#7E7688] hover:text-[#1D1823] p-1 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            {/* Select Duration */}
            <div>
              <label className="block text-xs font-bold text-[#1D1823] mb-2">Select Duration</label>
              <div className="grid grid-cols-3 gap-2">
                {[15, 30, 60].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setDurationMinutes(mins)}
                    className={`py-2.5 rounded-xl text-xs font-bold transition flex flex-col items-center ${
                      durationMinutes === mins
                        ? 'bg-[#C85A32] text-white shadow'
                        : 'bg-[#FAF8F3] text-[#484152] border border-[#DFD4BE]'
                    }`}
                  >
                    <span>{mins} Mins</span>
                    <span className="text-[10px] opacity-80">₹{selectedExpert.ratePerMinute * mins}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Total Fee & Guarantee */}
            <div className="p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] space-y-1.5 text-xs">
              <div className="flex justify-between font-bold">
                <span className="text-[#484152]">Total Consultation Fee</span>
                <span className="text-xl font-black text-[#C85A32]">
                  ₹{selectedExpert.ratePerMinute * durationMinutes}
                </span>
              </div>
              <p className="text-[11px] text-[#7E7688] font-medium">Includes private encrypted video room and astrologer notes.</p>
            </div>

            <button
              onClick={handleStartConsultation}
              disabled={isBooking}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-sm shadow-md shadow-terracotta-500/20 disabled:opacity-50 transition"
            >
              {isBooking ? 'Generating Private Room...' : `Pay ₹${selectedExpert.ratePerMinute * durationMinutes} & Join Room`}
            </button>
          </div>
        </div>
      )}

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
};
