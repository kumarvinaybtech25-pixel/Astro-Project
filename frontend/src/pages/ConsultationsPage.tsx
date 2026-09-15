import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, ShieldCheck, PhoneCall, Video, MessageCircle, Clock, Search, Filter } from 'lucide-react';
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
    <div className="min-h-screen bg-[#070B18] text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold text-white">Live Consultations</h1>
          <p className="text-xs text-gray-400 mt-1">Connect with verified Vedic experts for immediate audio and video guidance</p>
        </div>

        {/* Category Pills (Matching UI Screen 4) */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-6 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-amber-400 text-black shadow-lg shadow-amber-500/20'
                  : 'bg-[#12182D] text-gray-300 border border-white/10 hover:border-amber-400/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Reassurance Bar (Matching UI Screen 4) */}
        <div className="py-3 px-6 rounded-2xl bg-white/[0.02] border border-white/10 mb-8 flex flex-wrap items-center justify-around gap-4 text-xs text-gray-300">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% Secure Video & Voice Calls</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>Verified Masters from Kashi & Haridwar</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-400" />
            <span>Private & Confidential End-to-End</span>
          </div>
        </div>

        {/* Experts List */}
        {loading ? (
          <div className="py-20 text-center text-amber-400 animate-pulse">
            Connecting with celestial experts...
          </div>
        ) : (
          <div className="space-y-4">
            {experts.map((exp) => (
              <div
                key={exp.id}
                className="rounded-3xl p-6 bg-[#0E1428] border border-amber-500/20 hover:border-amber-400/50 shadow-xl transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-6"
              >
                {/* Left: Avatar & Info */}
                <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                  <div className="relative">
                    <img
                      src={exp.avatarUrl}
                      alt={exp.fullName}
                      className="w-24 h-24 rounded-2xl object-cover border-2 border-amber-400/50 shadow-lg shadow-black"
                    />
                    <span className="absolute -bottom-1.5 -right-1.5 px-2 py-0.5 rounded-full bg-emerald-500 text-black font-extrabold text-[9px] border border-black flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-black" /> LIVE
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <Link to={`/experts/${exp.id}`} className="text-xl font-bold text-white hover:text-amber-300 transition">
                        {exp.fullName}
                      </Link>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 text-[10px] font-bold border border-amber-500/20">
                        {exp.specialization}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-gray-300">
                      <span className="flex items-center text-amber-400 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" />
                        {exp.rating}
                      </span>
                      <span>•</span>
                      <span>{exp.experienceYears}+ Years Exp</span>
                      <span>•</span>
                      <span>{exp.consultationsCount}+ consultations</span>
                    </div>

                    <p className="text-xs text-gray-400 max-w-xl line-clamp-2">
                      {exp.about}
                    </p>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1 text-[11px] text-gray-400">
                      <span className="text-gray-500">Languages:</span>
                      {exp.languages?.map((lang: string) => (
                        <span key={lang} className="px-2 py-0.5 rounded bg-white/5 text-gray-300">
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Rate & Action Buttons */}
                <div className="flex flex-col items-center sm:items-end gap-3 shrink-0">
                  <div className="text-center sm:text-right">
                    <span className="text-2xl font-black text-amber-400">₹{exp.ratePerMinute}</span>
                    <span className="text-xs text-gray-400"> / min</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedExpert(exp)}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black font-extrabold text-xs shadow-md shadow-amber-500/20 transition hover:scale-105 flex items-center gap-1.5"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      Consult Now
                    </button>
                    <Link
                      to={`/experts/${exp.id}`}
                      className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium text-xs border border-white/10 transition"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl bg-[#0E1428] border border-amber-500/30 p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">Consult with {selectedExpert.fullName}</h3>
                <span className="text-xs text-amber-400">{selectedExpert.specialization} • ₹{selectedExpert.ratePerMinute}/min</span>
              </div>
              <button
                onClick={() => setSelectedExpert(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Select Duration */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-2">Select Duration</label>
              <div className="grid grid-cols-3 gap-2">
                {[15, 30, 60].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setDurationMinutes(mins)}
                    className={`py-2.5 rounded-xl text-xs font-bold transition flex flex-col items-center ${
                      durationMinutes === mins
                        ? 'bg-amber-400 text-black shadow'
                        : 'bg-white/5 text-gray-300 border border-white/10'
                    }`}
                  >
                    <span>{mins} Mins</span>
                    <span className="text-[10px] opacity-80">₹{selectedExpert.ratePerMinute * mins}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Total Fee & Guarantee */}
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Total Consultation Fee</span>
                <span className="font-extrabold text-amber-400 text-base">
                  ₹{selectedExpert.ratePerMinute * durationMinutes}
                </span>
              </div>
              <p className="text-[11px] text-gray-400">Includes private encrypted video room and recording notes.</p>
            </div>

            <button
              onClick={handleStartConsultation}
              disabled={isBooking}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black font-extrabold text-sm shadow-lg shadow-amber-500/20 disabled:opacity-50 transition"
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
