import React, { useState, useEffect } from 'react';
import { Star, Compass, Heart, Briefcase, Activity, DollarSign, Sparkles } from 'lucide-react';
import { api } from '../services/api';

export const DailyHoroscopePage: React.FC = () => {
  const [selectedSign, setSelectedSign] = useState<string>('Gemini');
  const [horoscopeData, setHoroscopeData] = useState<any>(null);
  const [compatSign1, setCompatSign1] = useState('Aries');
  const [compatSign2, setCompatSign2] = useState('Leo');
  const [compatResult, setCompatResult] = useState<any>(null);

  const zodiacList = [
    { name: 'Aries', symbol: '♈' },
    { name: 'Taurus', symbol: '♉' },
    { name: 'Gemini', symbol: '♊' },
    { name: 'Cancer', symbol: '♋' },
    { name: 'Leo', symbol: '♌' },
    { name: 'Virgo', symbol: '♍' },
    { name: 'Libra', symbol: '♎' },
    { name: 'Scorpio', symbol: '♏' },
    { name: 'Sagittarius', symbol: '♐' },
    { name: 'Capricorn', symbol: '♑' },
    { name: 'Aquarius', symbol: '♒' },
    { name: 'Pisces', symbol: '♓' },
  ];

  useEffect(() => {
    fetchDailyHoroscope(selectedSign);
  }, [selectedSign]);

  const fetchDailyHoroscope = async (sign: string) => {
    try {
      const res: any = await api.get(`/numerology/horoscope/${sign.toLowerCase()}`);
      setHoroscopeData(res?.data || res);
    } catch (e) {
      console.error(e);
      // Fallback fallback data if offline
      setHoroscopeData({
        sign,
        summary: 'A great day for communication and exploration. Focus on your goals and your positive energy will attract new opportunities.',
        ratings: { love: 5, career: 4, health: 5, money: 4 },
        luckyNumber: '3',
        luckyColor: 'Saffron Gold',
        luckyTime: '11:00 AM',
      });
    }
  };

  const handleCheckCompatibility = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res: any = await api.get('/numerology/compatibility', {
        params: { sign1: compatSign1, sign2: compatSign2 },
      });
      setCompatResult(res?.data || res);
    } catch (e) {
      setCompatResult({
        percentage: 88,
        verdict: 'Excellent Cosmic Harmony',
        description: `${compatSign1} and ${compatSign2} share complementary elemental energies, creating natural respect and enduring affection.`,
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] py-8 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#DFD4BE] text-[#C85A32] text-xs font-bold mb-2 shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              Planetary Transits & Rashis
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1D1823] tracking-tight">Daily Horoscope</h1>
            <p className="text-xs sm:text-sm text-[#484152] mt-1 font-medium">Cosmic planetary alignments & predictive wisdom</p>
          </div>
          <div className="text-xs text-[#9A3A17] font-bold px-4 py-2 rounded-xl bg-white border border-[#DFD4BE] shadow-xs self-start sm:self-auto">
            {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
        </div>

        {/* 12 Zodiac Sign Tabs */}
        <div className="flex gap-2.5 overflow-x-auto pb-4 mb-8 no-scrollbar touch-pan-x">
          {zodiacList.map((z) => (
            <button
              key={z.name}
              onClick={() => setSelectedSign(z.name)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition flex flex-col items-center gap-1 shrink-0 ${
                selectedSign === z.name
                  ? 'bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white shadow-md shadow-terracotta-500/20 scale-105'
                  : 'bg-white text-[#484152] border border-[#DFD4BE] hover:border-[#C85A32] hover:text-[#C85A32] shadow-xs'
              }`}
            >
              <span className="text-lg">{z.symbol}</span>
              <span>{z.name}</span>
            </button>
          ))}
        </div>

        {/* Selected Sign Card (Floating Card) */}
        {horoscopeData && (
          <div className="rounded-3xl p-8 bg-white border border-[#DFD4BE] shadow-floating-lg mb-10 relative overflow-hidden">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-[#F9ECE5] text-[#C85A32] border border-[#F3D5C7] flex items-center justify-center font-black text-2xl shadow-xs">
                {zodiacList.find((x) => x.name === selectedSign)?.symbol || '♊'}
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-[#1D1823]">{selectedSign}</h2>
                <span className="text-xs text-[#C85A32] font-semibold">
                  {selectedSign === 'Gemini' ? 'May 21 - Jun 20' : 'Vedic Celestial Transit'}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#484152] leading-relaxed mb-8 max-w-2xl font-medium">
              {horoscopeData.summary}
            </p>

            {/* Ratings Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] mb-8">
              <div>
                <span className="text-[11px] text-[#7E7688] font-bold block mb-1 flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-rose-500" /> Love
                </span>
                <div className="flex text-[#D48B28] text-xs">★★★★★</div>
              </div>
              <div>
                <span className="text-[11px] text-[#7E7688] font-bold block mb-1 flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-[#C85A32]" /> Career
                </span>
                <div className="flex text-[#D48B28] text-xs">★★★★☆</div>
              </div>
              <div>
                <span className="text-[11px] text-[#7E7688] font-bold block mb-1 flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-emerald-600" /> Health
                </span>
                <div className="flex text-[#D48B28] text-xs">★★★★★</div>
              </div>
              <div>
                <span className="text-[11px] text-[#7E7688] font-bold block mb-1 flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5 text-[#B06B1A]" /> Money
                </span>
                <div className="flex text-[#D48B28] text-xs">★★★★☆</div>
              </div>
            </div>

            {/* 3 Lucky Attributes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#F9ECE5] border border-[#F3D5C7] text-center">
                <span className="text-xs text-[#7E7688] font-semibold block mb-1">Lucky Number</span>
                <span className="text-2xl font-black text-[#C85A32]">{horoscopeData.luckyNumber}</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#FDF1D5] border border-[#FAE1A7] text-center">
                <span className="text-xs text-[#7E7688] font-semibold block mb-1">Lucky Color</span>
                <span className="text-xl font-bold text-[#B06B1A]">{horoscopeData.luckyColor}</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] text-center">
                <span className="text-xs text-[#7E7688] font-semibold block mb-1">Lucky Time</span>
                <span className="text-xl font-bold text-[#1D1823]">{horoscopeData.luckyTime}</span>
              </div>
            </div>
          </div>
        )}

        {/* Sign Compatibility Section */}
        <div className="card-floating rounded-3xl p-8 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-[#1D1823] flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#C85A32]" /> Check Zodiac Compatibility
            </h3>
            <p className="text-xs text-[#7E7688] mt-1 font-medium">Discover cosmic elemental chemistry between two signs</p>
          </div>

          <form onSubmit={handleCheckCompatibility} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1D1823] mb-1.5">Your Sign</label>
              <select
                value={compatSign1}
                onChange={(e) => setCompatSign1(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] text-xs font-semibold focus:outline-none focus:border-[#C85A32]"
              >
                {zodiacList.map((z) => (
                  <option key={z.name} value={z.name}>{z.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1D1823] mb-1.5">Partner's Sign</label>
              <select
                value={compatSign2}
                onChange={(e) => setCompatSign2(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] text-xs font-semibold focus:outline-none focus:border-[#C85A32]"
              >
                {zodiacList.map((z) => (
                  <option key={z.name} value={z.name}>{z.name}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-extrabold text-xs hover:from-[#B64A22] hover:to-[#9A3A17] transition shadow-md shadow-terracotta-500/20"
              >
                Check Compatibility
              </button>
            </div>
          </form>

          {compatResult && (
            <div className="p-5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] flex items-center justify-between gap-4">
              <div>
                <span className="text-xs text-[#C85A32] font-bold block">{compatResult.verdict}</span>
                <p className="text-xs text-[#484152] mt-1 font-medium">{compatResult.description}</p>
              </div>
              <span className="text-3xl font-black text-[#C85A32]">{compatResult.percentage}%</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
