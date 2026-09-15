import React, { useState, useEffect } from 'react';
import { Sparkles, Star, Heart, Briefcase, Activity, DollarSign, Clock, Compass } from 'lucide-react';
import { api } from '../services/api';

export const DailyHoroscopePage: React.FC = () => {
  const [signs, setSigns] = useState<any[]>([]);
  const [selectedSign, setSelectedSign] = useState('Gemini');
  const [horoscopeData, setHoroscopeData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Compatibility Tool State
  const [compatSign1, setCompatSign1] = useState('Aries');
  const [compatSign2, setCompatSign2] = useState('Leo');
  const [compatResult, setCompatResult] = useState<any>(null);

  useEffect(() => {
    fetchSigns();
  }, []);

  useEffect(() => {
    fetchDailyHoroscope(selectedSign);
  }, [selectedSign]);

  const fetchSigns = async () => {
    try {
      const res: any = await api.get('/numerology/horoscope/signs');
      setSigns(res?.data || []);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchDailyHoroscope = async (signName: string) => {
    setLoading(true);
    try {
      const res: any = await api.get('/numerology/horoscope/daily', {
        params: { sign: signName },
      });
      setHoroscopeData(res?.data || res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckCompatibility = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res: any = await api.post('/numerology/horoscope/compatibility', {
        sign1: compatSign1,
        sign2: compatSign2,
      });
      setCompatResult(res?.data || res);
    } catch (e) {
      console.error(e);
    }
  };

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

  return (
    <div className="min-h-screen bg-[#070B18] text-white py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header (Matching UI Screen 12) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Daily Horoscope</h1>
            <p className="text-xs text-gray-400 mt-1">Cosmic planetary alignments & predictive wisdom</p>
          </div>
          <div className="text-xs text-amber-300 font-semibold px-4 py-2 rounded-xl bg-white/5 border border-white/10">
            {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
        </div>

        {/* 12 Zodiac Sign Tabs (Matching UI Screen 12) */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {zodiacList.map((z) => (
            <button
              key={z.name}
              onClick={() => setSelectedSign(z.name)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition flex flex-col items-center gap-1 shrink-0 ${
                selectedSign === z.name
                  ? 'bg-amber-400 text-black shadow-lg shadow-amber-500/20'
                  : 'bg-[#0E1428] text-gray-300 border border-white/10 hover:border-amber-400/40'
              }`}
            >
              <span className="text-base">{z.symbol}</span>
              <span>{z.name}</span>
            </button>
          ))}
        </div>

        {/* Selected Sign Card (Matching UI Screen 12) */}
        {horoscopeData && (
          <div className="rounded-3xl p-8 bg-gradient-to-br from-[#151C38] via-[#0E1428] to-[#0A0E1F] border border-amber-500/30 shadow-2xl mb-12 relative overflow-hidden">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-black font-black text-2xl shadow-lg">
                {zodiacList.find((x) => x.name === selectedSign)?.symbol || '♊'}
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white">{selectedSign}</h2>
                <span className="text-xs text-amber-300 font-medium">
                  {selectedSign === 'Gemini' ? 'May 21 - Jun 20' : 'Vedic Celestial Transit'}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-gray-200 leading-relaxed mb-8 max-w-2xl">
              {horoscopeData.summary}
            </p>

            {/* Ratings Grid: Love, Career, Health, Money */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-black/40 border border-white/10 mb-8">
              <div>
                <span className="text-[11px] text-gray-400 font-semibold block mb-1 flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-rose-400" /> Love
                </span>
                <div className="flex text-amber-400 text-xs">★★★★★</div>
              </div>
              <div>
                <span className="text-[11px] text-gray-400 font-semibold block mb-1 flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-amber-400" /> Career
                </span>
                <div className="flex text-amber-400 text-xs">★★★★☆</div>
              </div>
              <div>
                <span className="text-[11px] text-gray-400 font-semibold block mb-1 flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" /> Health
                </span>
                <div className="flex text-amber-400 text-xs">★★★★★</div>
              </div>
              <div>
                <span className="text-[11px] text-gray-400 font-semibold block mb-1 flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5 text-yellow-400" /> Money
                </span>
                <div className="flex text-amber-400 text-xs">★★★★☆</div>
              </div>
            </div>

            {/* 3 Lucky Attributes Cards (Matching UI Screen 12) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
                <span className="text-xs text-gray-400 block mb-1">Lucky Number</span>
                <span className="text-2xl font-black text-amber-400">{horoscopeData.luckyNumber}</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
                <span className="text-xs text-gray-400 block mb-1">Lucky Color</span>
                <span className="text-xl font-bold text-emerald-400">{horoscopeData.luckyColor}</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
                <span className="text-xs text-gray-400 block mb-1">Lucky Time</span>
                <span className="text-xl font-bold text-yellow-300">{horoscopeData.luckyTime}</span>
              </div>
            </div>
          </div>
        )}

        {/* Sign Compatibility Section (from legacy logic) */}
        <div className="rounded-3xl p-8 bg-[#0E1428] border border-white/10 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-amber-400" /> Check Zodiac Compatibility
            </h3>
            <p className="text-xs text-gray-400 mt-1">Discover cosmic elemental chemistry between two signs</p>
          </div>

          <form onSubmit={handleCheckCompatibility} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Your Sign</label>
              <select
                value={compatSign1}
                onChange={(e) => setCompatSign1(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-xs"
              >
                {zodiacList.map((z) => (
                  <option key={z.name} value={z.name} className="bg-[#0E1428]">{z.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Partner's Sign</label>
              <select
                value={compatSign2}
                onChange={(e) => setCompatSign2(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-xs"
              >
                {zodiacList.map((z) => (
                  <option key={z.name} value={z.name} className="bg-[#0E1428]">{z.name}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold text-xs hover:from-amber-500 hover:to-amber-600 transition"
              >
                Check Compatibility
              </button>
            </div>
          </form>

          {compatResult && (
            <div className="p-5 rounded-2xl bg-white/5 border border-amber-500/30 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs text-amber-300 font-bold block">{compatResult.verdict}</span>
                <p className="text-xs text-gray-300 mt-1">{compatResult.description}</p>
              </div>
              <span className="text-3xl font-black text-amber-400">{compatResult.percentage}%</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
