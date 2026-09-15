import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Flame,
  Star,
  Users,
  Award,
  ArrowRight,
  PhoneCall,
  Compass,
} from 'lucide-react';
import { api } from '../services/api';
import { FestivalCalendar2026 } from '../components/calendar/FestivalCalendar2026';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  // Numerology Calculator State
  const [calcTab, setCalcTab] = useState<'destiny' | 'lifepath' | 'name'>('destiny');
  const [nameInput, setNameInput] = useState('');
  const [dobInput, setDobInput] = useState('');
  const [calcLoading, setCalcLoading] = useState(false);
  const [numerologyResult, setNumerologyResult] = useState<any>(null);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    setCalcLoading(true);
    try {
      const birthDate = dobInput || '1995-08-20';
      const res: any = await api.post('/numerology/calculate', {
        name: nameInput,
        dateOfBirth: birthDate,
      });
      setNumerologyResult(res?.data || res);
    } catch (err) {
      console.error(err);
    } finally {
      setCalcLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] overflow-x-hidden">
      {/* 1. HERO SECTION (DharmaConnect Warm Sand & Anti-Gravity UI) */}
      <section className="relative overflow-hidden pt-8 pb-14 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 border-b border-[#E3D9C5]">
        {/* Soft Warm Sand Ambient Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1100px] h-[450px] bg-gradient-to-b from-[#FAF1E3] via-[#EFE5D0]/60 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/4 right-0 sm:right-10 w-64 h-64 bg-[#E5A93C]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-0 sm:left-10 w-64 h-64 bg-[#C85A32]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#DFD4BE] text-[#9A3A17] text-[11px] sm:text-xs font-bold tracking-wide shadow-sm backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
                Vedic Wisdom • Pujaris • Purpose • Community
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-[#1D1823]">
                Divine Guidance <br />
                <span className="bg-gradient-to-r from-[#C85A32] via-[#B64A22] to-[#D48B28] bg-clip-text text-transparent">
                  For Every Step of Life
                </span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#484152] max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Book authentic Vedic Pujas with verified Purohits, receive personalized live astrology consultations, and decode your sacred destiny with Shiva Numerology.
              </p>

              {/* CTAs in Rich Terracotta & Saffron */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  to="/pooja-services"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#C85A32] via-[#D96B43] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-sm sm:text-base shadow-lg shadow-terracotta-500/25 transition hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Flame className="w-5 h-5" />
                  Book a Pooja
                </Link>
                <Link
                  to="/consultations"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] font-bold text-sm sm:text-base transition hover:border-[#C85A32] shadow-sm flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-5 h-5 text-[#C85A32]" />
                  Talk to an Expert
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 sm:gap-7 pt-4 text-xs font-semibold text-[#484152] border-t border-[#DFD4BE]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C85A32] shrink-0" />
                  <span>Verified Purohits</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C85A32] shrink-0" />
                  <span>Secure & Trusted</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#C85A32] shrink-0" />
                  <span>100% Satisfaction</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image (Floating Anti-Gravity Card) */}
            <div className="lg:col-span-5 relative mt-4 lg:mt-0">
              <div className="relative mx-auto max-w-sm sm:max-w-md rounded-3xl overflow-hidden p-2 bg-gradient-to-tr from-[#C85A32]/20 via-white to-[#E5A93C]/20 shadow-floating-lg border border-[#DFD4BE]">
                <div className="rounded-2xl overflow-hidden bg-white relative">
                  <img
                    src="https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80"
                    alt="Sacred Puja Diya"
                    className="w-full h-72 sm:h-96 lg:h-[420px] object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E3D9C5] shadow-lg text-[#1D1823]">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 text-[#C85A32] font-extrabold">
                        <Flame className="w-4 h-4 animate-pulse" />
                        Auspicious Sankalpam
                      </div>
                      <span className="text-[11px] text-[#7E7688] font-semibold">Home & Online Video</span>
                    </div>
                    <p className="text-xs text-[#484152] mt-1 font-medium">
                      Pure Vedic mantras chanted with name, gotra, and sacred intentions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Activity Ticker in Floating Sand Card */}
          <div className="mt-8 sm:mt-12 py-3 px-4 sm:px-6 rounded-2xl bg-white/80 border border-[#DFD4BE] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#484152] text-center sm:text-left">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
              <span>
                <strong className="text-[#1D1823]">Recently booked:</strong> Ganesha Puja, Delhi (2 min ago)
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#9A3A17] font-bold">
              <Users className="w-4 h-4 shrink-0 text-[#C85A32]" />
              <span>120+ consultations happening right now</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. UPCOMING POOJA & FESTIVAL CALENDAR 2026 */}
      <div id="festivals">
        <FestivalCalendar2026 />
      </div>

      {/* 3. CORE SERVICES (Anti-Gravity Floating Cards) */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold">Our Sacred Offerings</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1D1823] mt-1">
            Everything you need for spiritual growth
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Service 1: Pooja Services */}
          <div className="card-floating rounded-3xl p-6 sm:p-8 flex flex-col justify-between group">
            <div>
              <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-[#F9ECE5] text-[#C85A32] flex items-center justify-center mb-5 shadow-xs border border-[#F3D5C7]">
                <Flame className="w-6 sm:w-7 h-6 sm:h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#1D1823] mb-2 group-hover:text-[#C85A32] transition">
                Pooja Services
              </h3>
              <p className="text-xs sm:text-sm text-[#484152] leading-relaxed mb-6">
                Book authentic Vedic rituals performed by verified and experienced purohits at your home or joined via interactive livestream.
              </p>
            </div>
            <Link
              to="/pooja-services"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#C85A32] hover:text-[#9A3A17] transition"
            >
              Explore Poojas <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </Link>
          </div>

          {/* Service 2: Live Consultations */}
          <div className="card-floating rounded-3xl p-6 sm:p-8 flex flex-col justify-between group">
            <div>
              <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-[#FDF1D5] text-[#D48B28] flex items-center justify-center mb-5 shadow-xs border border-[#FAE1A7]">
                <PhoneCall className="w-6 sm:w-7 h-6 sm:h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#1D1823] mb-2 group-hover:text-[#C85A32] transition">
                Live Consultations
              </h3>
              <p className="text-xs sm:text-sm text-[#484152] leading-relaxed mb-6">
                Connect 1-on-1 with verified Astrologers, Numerologists, and Vastu Masters instantly through private encrypted video sessions.
              </p>
            </div>
            <Link
              to="/consultations"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#C85A32] hover:text-[#9A3A17] transition"
            >
              Book a Session <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </Link>
          </div>

          {/* Service 3: Learn Numerology */}
          <div className="card-floating rounded-3xl p-6 sm:p-8 flex flex-col justify-between group">
            <div>
              <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-[#F9ECE5] text-[#C85A32] flex items-center justify-center mb-5 shadow-xs border border-[#F3D5C7]">
                <Compass className="w-6 sm:w-7 h-6 sm:h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#1D1823] mb-2 group-hover:text-[#C85A32] transition">
                Learn Numerology
              </h3>
              <p className="text-xs sm:text-sm text-[#484152] leading-relaxed mb-6">
                Master the sacred science of numbers with accredited masterclasses, comprehensive lesson modules, and completion certificates.
              </p>
            </div>
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#C85A32] hover:text-[#9A3A17] transition"
            >
              Start Learning <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SHIVA NUMEROLOGY DASHBOARD (Floating Sand Aesthetic) */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[#F5F0E6] via-[#ECE4D4] to-[#F5F0E6] border-y border-[#DFD4BE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#DFD4BE] text-[#C85A32] text-xs font-bold mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              Sacred Numerology Engine
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1D1823]">
              Shiva Numerology Calculator
            </h2>
            <p className="text-[#484152] text-xs sm:text-sm mt-1">
              Discover the vibrational code embedded in your name and date of birth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Numerology Calculation Card */}
            <div className="lg:col-span-7 rounded-3xl p-6 sm:p-8 bg-white border border-[#DFD4BE] shadow-floating-lg">
              {/* Tabs */}
              <div className="flex gap-1.5 p-1 rounded-xl bg-[#F5F0E6] border border-[#DFD4BE] text-[11px] sm:text-xs font-bold mb-6 overflow-x-auto">
                <button
                  onClick={() => setCalcTab('destiny')}
                  className={`flex-1 py-2 px-2 rounded-lg transition whitespace-nowrap ${
                    calcTab === 'destiny' ? 'bg-[#C85A32] text-white shadow' : 'text-[#484152] hover:text-[#C85A32]'
                  }`}
                >
                  Destiny Number
                </button>
                <button
                  onClick={() => setCalcTab('lifepath')}
                  className={`flex-1 py-2 px-2 rounded-lg transition whitespace-nowrap ${
                    calcTab === 'lifepath' ? 'bg-[#C85A32] text-white shadow' : 'text-[#484152] hover:text-[#C85A32]'
                  }`}
                >
                  Life Path
                </button>
                <button
                  onClick={() => setCalcTab('name')}
                  className={`flex-1 py-2 px-2 rounded-lg transition whitespace-nowrap ${
                    calcTab === 'name' ? 'bg-[#C85A32] text-white shadow' : 'text-[#484152] hover:text-[#C85A32]'
                  }`}
                >
                  Name Numerology
                </button>
              </div>

              {/* Calculator Form */}
              <form onSubmit={handleCalculate} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#1D1823] mb-1.5">Enter Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vinayak Sharma"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] text-sm focus:outline-none focus:border-[#C85A32] focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1D1823] mb-1.5">Date of Birth</label>
                  <input
                    type="date"
                    value={dobInput}
                    onChange={(e) => setDobInput(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] text-sm focus:outline-none focus:border-[#C85A32] focus:bg-white transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={calcLoading}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#C85A32] via-[#D96B43] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-sm shadow-md shadow-terracotta-500/20 transition disabled:opacity-50"
                >
                  {calcLoading ? 'Calculating Cosmic Numbers...' : 'Calculate Sacred Numbers'}
                </button>
              </form>

              {/* Result display */}
              {numerologyResult && (
                <div className="mt-6 pt-6 border-t border-[#DFD4BE] space-y-4 animate-in fade-in duration-300">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-3.5 rounded-2xl bg-[#F9ECE5] border border-[#F3D5C7]">
                      <span className="block text-[10px] sm:text-[11px] text-[#C85A32] uppercase tracking-wider font-extrabold">Destiny</span>
                      <span className="text-2xl font-black text-[#1D1823]">{numerologyResult.destinyNumber}</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#FDF1D5] border border-[#FAE1A7]">
                      <span className="block text-[10px] sm:text-[11px] text-[#B06B1A] uppercase tracking-wider font-extrabold">Life Path</span>
                      <span className="text-2xl font-black text-[#1D1823]">{numerologyResult.lifePathNumber}</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200">
                      <span className="block text-[10px] sm:text-[11px] text-emerald-800 uppercase tracking-wider font-extrabold">Lucky</span>
                      <span className="text-2xl font-black text-[#1D1823]">{numerologyResult.luckyNumber}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E3D9C5] text-xs text-[#484152] space-y-2">
                    <p className="font-bold text-[#C85A32]">{numerologyResult.summary}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="px-2 py-0.5 rounded-md bg-white border border-[#DFD4BE] text-[10px] font-semibold">Ruling: {numerologyResult.rulingPlanet}</span>
                      <span className="px-2 py-0.5 rounded-md bg-white border border-[#DFD4BE] text-[10px] font-semibold">Color: {numerologyResult.luckyColor}</span>
                      <span className="px-2 py-0.5 rounded-md bg-white border border-[#DFD4BE] text-[10px] font-semibold">Day: {numerologyResult.luckyDay}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Link
                      to="/consultations"
                      className="flex-1 py-3 rounded-xl bg-[#C85A32] text-white font-bold text-center text-xs hover:bg-[#B64A22] transition shadow-xs"
                    >
                      Talk to a Numerologist
                    </Link>
                    <button
                      onClick={() => alert(`Full report generated for ${numerologyResult.fullName}!`)}
                      className="flex-1 py-3 rounded-xl bg-white text-[#1D1823] font-bold text-center text-xs hover:bg-[#FAF8F3] transition border border-[#DFD4BE] shadow-xs"
                    >
                      Download Full Report
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Side: DharmaConnect AI Assistant Card */}
            <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-white via-[#FAF7F2] to-[#FAF1E3] border border-[#DFD4BE] shadow-floating-lg relative">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#C85A32] to-[#E5A93C] flex items-center justify-center text-white shadow-md">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1D1823] text-base">DharmaConnect AI</h3>
                  <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> 24/7 Spiritual Companion
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F5F0E6] border border-[#E3D9C5] text-xs text-[#484152] leading-relaxed mb-5 font-medium">
                "Ask me anything about Numerology, upcoming 2026 festivals, or auspicious muhurats for your sacred ceremonies."
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-bold text-[#C85A32] uppercase tracking-wider block mb-2">
                  Popular Questions:
                </span>
                {[
                  'What is my Life Path number?',
                  'Which color enhances my positive vibrations?',
                  'How to prepare for Krishna Janmashtami on Sep 4, 2026?',
                  'Which Puja pacifies Saturn (Shani)?',
                ].map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setNameInput(q.replace('?', ''));
                    }}
                    className="w-full text-left p-2.5 rounded-xl bg-white hover:bg-[#F9ECE5] border border-[#DFD4BE] hover:border-[#C85A32] text-xs text-[#484152] hover:text-[#C85A32] transition font-medium shadow-xs"
                  >
                    ✦ {q}
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#DFD4BE] text-center">
                <Link
                  to="/consultations"
                  className="text-xs font-bold text-[#C85A32] hover:text-[#9A3A17] inline-flex items-center gap-1.5"
                >
                  Consult certified Astrologers directly <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS (Floating Cards) */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold">Simple & Transparent</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1823] mt-1">How DharmaConnect Works</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Choose Service', desc: 'Select a Pooja, Live Consultation, or Numerology Report from certified options.' },
            { step: '02', title: 'Choose Expert / Date', desc: 'Pick your preferred Vedic Pandit, astrologer, and convenient time slot.' },
            { step: '03', title: 'Secure Payment', desc: 'Pay safely with transparent fees. No hidden costs or unverified charges.' },
            { step: '04', title: 'Receive Guidance', desc: 'Join online video ritual or consult 1-on-1 with sacred blessings delivered to you.' },
          ].map((item) => (
            <div key={item.step} className="card-floating rounded-3xl p-6 relative">
              <span className="text-3xl sm:text-4xl font-black text-[#DFD4BE] mb-2 block">{item.step}</span>
              <h4 className="text-base sm:text-lg font-bold text-[#1D1823] mb-2">{item.title}</h4>
              <p className="text-xs text-[#484152] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. VERIFIED EXPERTS */}
      <section className="py-14 sm:py-20 bg-white border-t border-[#DFD4BE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold">Top Guidance</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1823] mt-1">Talk to Verified Experts</h2>
            </div>
            <Link
              to="/consultations"
              className="mt-3 sm:mt-0 text-xs sm:text-sm font-bold text-[#C85A32] hover:text-[#9A3A17] inline-flex items-center gap-1.5"
            >
              View all Experts <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                id: '1',
                name: 'Dr. Arvind Sharma',
                title: 'Vedic Astrologer',
                rating: 4.9,
                consultations: 245,
                price: '₹29/min',
                img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
              },
              {
                id: '2',
                name: 'Neha Rao',
                title: 'Numerologist & Vastu',
                rating: 4.8,
                consultations: 180,
                price: '₹19/min',
                img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
              },
              {
                id: '3',
                name: 'Pandit Ramesh Ji',
                title: 'Vastu Expert & KP',
                rating: 4.7,
                consultations: 310,
                price: '₹35/min',
                img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
              },
            ].map((exp) => (
              <div key={exp.id} className="card-floating rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex gap-4 items-center mb-4">
                    <img src={exp.img} alt={exp.name} className="w-14 sm:w-16 h-14 sm:h-16 rounded-2xl object-cover border border-[#DFD4BE]" />
                    <div>
                      <h4 className="font-bold text-[#1D1823] text-base">{exp.name}</h4>
                      <p className="text-xs text-[#C85A32] font-semibold">{exp.title}</p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-[#7E7688]">
                        <span className="flex items-center text-[#D48B28] font-bold">
                          <Star className="w-3.5 h-3.5 fill-[#D48B28] mr-1" /> {exp.rating}
                        </span>
                        <span>•</span>
                        <span>{exp.consultations} consults</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs py-2 px-3 rounded-xl bg-[#FAF8F3] border border-[#E3D9C5] mb-4">
                    <span className="text-emerald-700 font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Available Now
                    </span>
                    <span className="font-extrabold text-[#C85A32] text-sm">{exp.price}</span>
                  </div>
                </div>

                <Link
                  to="/consultations"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-bold text-center text-xs hover:from-[#B64A22] hover:to-[#9A3A17] transition shadow-xs"
                >
                  Consult Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER REVIEWS */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold">Trusted Devotees</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1823] mt-1">What Our Community Says</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {[
            {
              name: 'Siddharth Mehra',
              city: 'Delhi NCR',
              text: 'The Maha Rudrabhishek booked through DharmaConnect was exceptionally authentic. Pandit ji explained every mantra and performed with pristine Vedic sanctity.',
              rating: 5,
              service: 'Maha Rudrabhishek',
            },
            {
              name: 'Ananya Deshmukh',
              city: 'Pune',
              text: 'Neha Rao gave life-changing insights into my Life Path and name numerology. Within 2 months of name correction, my business blockages cleared up!',
              rating: 5,
              service: 'Numerology Consultation',
            },
            {
              name: 'Raghavan Iyer',
              city: 'Bengaluru',
              text: 'Ganesha Puja before our startup launch was conducted with great devotion. The livestream link allowed all our remote team members to participate.',
              rating: 5,
              service: 'Ganesha Puja',
            },
          ].map((r, i) => (
            <div key={i} className="card-floating rounded-3xl p-6 space-y-4">
              <div className="flex gap-1 text-[#D48B28]">
                {[...Array(r.rating)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#D48B28]" />
                ))}
              </div>
              <p className="text-xs text-[#484152] italic leading-relaxed">"{r.text}"</p>
              <div className="pt-2 border-t border-[#F0E8D8] flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#1D1823] block">{r.name}</span>
                  <span className="text-[#7E7688] text-[11px]">{r.city}</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#F9ECE5] text-[#C85A32] text-[10px] font-bold">
                  {r.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FINAL CTA BANNER */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-14 bg-gradient-to-r from-[#FAF1E3] via-[#F5EAD4] to-[#FDF4E3] border border-[#DFD4BE] text-center relative overflow-hidden shadow-floating-lg">
          <h2 className="text-2xl sm:text-4xl font-black text-[#1D1823] mb-3">
            Ready to Bring Divine Peace to Your Life?
          </h2>
          <p className="text-xs sm:text-sm text-[#484152] max-w-xl mx-auto mb-6 sm:mb-8 font-medium">
            Experience verified Vedic pujas, consult certified astrologers, and unveil your sacred destiny with DharmaConnect today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5">
            <Link
              to="/pooja-services"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-xs sm:text-sm shadow-md shadow-terracotta-500/20 transition hover:scale-105 text-center"
            >
              Book a Pooja Now
            </Link>
            <Link
              to="/consultations"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white hover:bg-[#FAF8F3] text-[#1D1823] font-bold text-xs sm:text-sm border border-[#DFD4BE] transition text-center shadow-xs"
            >
              Consult an Expert
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
