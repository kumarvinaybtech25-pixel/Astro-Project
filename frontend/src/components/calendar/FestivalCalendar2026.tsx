import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Bell, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export interface FestivalEvent {
  id: string;
  name: string;
  dateStr: string;
  dayOfWeek: string;
  month: 'September' | 'October' | 'November' | 'December';
  description: string;
  deity: string;
  image: string;
  dakshina: number;
  featured?: boolean;
}

export const FESTIVALS_2026: FestivalEvent[] = [
  //
];

export const FestivalCalendar2026: React.FC = () => {
  const navigate = useNavigate();
  const [activeMonth, setActiveMonth] = useState<string>('All');
  const [selectedFestival, setSelectedFestival] = useState<FestivalEvent | null>(null);
  const [sankalpamConfirmed, setSankalpamConfirmed] = useState(false);

  const months = ['All', 'September', 'October', 'November', 'December'];

  const filtered = activeMonth === 'All'
    ? FESTIVALS_2026
    : FESTIVALS_2026.filter((f) => f.month === activeMonth);

  const handleSetReminder = (fest: FestivalEvent) => {
    setSelectedFestival(fest);
    setSankalpamConfirmed(false);
  };

  return (
    <section className="py-12 sm:py-20 bg-[#F5F0E6] border-y border-[#DFD4BE] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#E5A93C]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Banner Card Header */}
        <div className="rounded-3xl overflow-hidden border border-[#DFD4BE] mb-10 shadow-floating-lg relative bg-white">
          <div className="relative h-56 sm:h-72 lg:h-96 w-full">
            <img
              src="/festivals/festival_calendar_2026.jpg"
              alt="Upcoming Pooja and Festival Calendar 2026"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 text-white">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C85A32]/90 text-white text-xs font-bold border border-white/20 backdrop-blur-md shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  Sacred Vedic Calendar 2026
                </span>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight drop-shadow-md">
                  Upcoming Pooja & Festival Calendar
                </h2>
                <p className="text-xs sm:text-sm text-gray-200 max-w-xl font-medium drop-shadow">
                  Book authentic Pujas, Havans, and Muhurat Sankalpams for the 14 major upcoming festivals with verified Vedic purohits.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="hidden md:flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-[#DFD4BE] text-xs text-[#1D1823] font-bold shadow-md">
                  <Calendar className="w-4 h-4 text-[#C85A32]" />
                  <span>14 Auspicious Dates (Sep – Dec 2026)</span>
                </div>
                <button
                  onClick={() => navigate('/pooja-services')}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#C85A32] via-[#D96B43] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-black text-xs sm:text-sm shadow-xl shadow-black/40 hover:scale-105 transition flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>Click for More Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Month Filter Pills */}
        {/* <div className="flex gap-2.5 overflow-x-auto pb-4 mb-8 no-scrollbar touch-pan-x">
          {months.map((m) => {
            const count = m === 'All' ? FESTIVALS_2026.length : FESTIVALS_2026.filter((f) => f.month === m).length;
            const isActive = activeMonth === m;
            return (
              <button
                key={m}
                onClick={() => setActiveMonth(m)}
                className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-2 shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white shadow-md shadow-terracotta-500/20 scale-105'
                    : 'bg-white text-[#484152] border border-[#DFD4BE] hover:border-[#C85A32] hover:text-[#C85A32] shadow-xs'
                }`}
              >
                <span>{m}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                  isActive ? 'bg-white/25 text-white' : 'bg-[#FAF1E3] text-[#9A3A17]'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div> */}

        {/* Festivals Grid (Floating Anti-Gravity Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {filtered.map((fest) => (
            <div
              key={fest.id}
              className="card-floating rounded-3xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Festival Image */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-[#FAF1E3]">
                  <img
                    src={fest.image}
                    alt={fest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Date Badge */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#1D1823] border border-[#DFD4BE] flex items-center gap-1.5 shadow-sm">
                    <Calendar className="w-3.5 h-3.5 text-[#C85A32]" />
                    {fest.dateStr}
                  </div>

                  {fest.featured && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#C85A32] text-white text-[10px] font-black tracking-wider uppercase shadow-md">
                      Maha Utsav
                    </div>
                  )}

                  {/* Day of Week & Deity */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="font-semibold drop-shadow">{fest.dayOfWeek}</span>
                    <span className="px-2.5 py-0.5 rounded-lg bg-white/90 backdrop-blur-md text-[#C85A32] text-[10px] font-extrabold shadow-sm">
                      {fest.deity}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 sm:p-6 space-y-3">
                  <h3 className="text-xl font-bold text-[#1D1823] group-hover:text-[#C85A32] transition leading-snug">
                    {fest.name}
                  </h3>
                  <p className="text-xs text-[#484152] leading-relaxed line-clamp-3 font-medium">
                    {fest.description}
                  </p>

                  <div className="pt-2 flex items-center gap-4 text-xs text-[#7E7688] border-t border-[#F0E8D8]">
                    <span className="flex items-center gap-1 text-emerald-700 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Purohit Available
                    </span>
                    <span>•</span>
                    <span className="text-[#484152] font-semibold">Home & Online Live</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 sm:p-6 pt-0 border-t border-[#F0E8D8] mt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] text-[#7E7688] block font-semibold">Puja & Samagri Dakshina</span>
                  <span className="text-lg font-black text-[#C85A32]">₹{fest.dakshina}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleSetReminder(fest)}
                    className="flex-1 sm:flex-none p-2.5 rounded-xl bg-[#FAF8F3] hover:bg-[#F5F0E6] border border-[#DFD4BE] text-[#484152] hover:text-[#C85A32] transition flex items-center justify-center gap-1 text-xs font-semibold shadow-xs"
                    title="Set Reminder"
                  >
                    <Bell className="w-4 h-4 text-[#C85A32]" />
                    <span className="sm:hidden">Reminder</span>
                  </button>

                  <button
                    onClick={() => navigate('/pooja-services')}
                    className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-xs shadow-md shadow-terracotta-500/20 transition hover:scale-105 whitespace-nowrap text-center"
                  >
                    Book Puja
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Devotee Sankalpam Reminder Modal */}
      {selectedFestival && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D1823]/40 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white border border-[#DFD4BE] p-6 sm:p-8 space-y-5 shadow-2xl animate-in fade-in duration-200">
            <div className="flex justify-between items-start border-b border-[#F0E8D8] pb-4">
              <div>
                <span className="text-[10px] text-[#C85A32] font-extrabold uppercase tracking-wider">Auspicious Sankalpam Reminder</span>
                <h3 className="text-xl font-bold text-[#1D1823] mt-0.5">{selectedFestival.name}</h3>
                <p className="text-xs text-[#D48B28] font-bold">{selectedFestival.dateStr} ({selectedFestival.dayOfWeek})</p>
              </div>
              <button onClick={() => setSelectedFestival(null)} className="text-[#7E7688] hover:text-[#1D1823] p-1">
                ✕
              </button>
            </div>

            {sankalpamConfirmed ? (
              <div className="text-center py-4 space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-[#1D1823]">Sankalpam Pre-registered!</h4>
                <p className="text-xs text-[#484152] font-medium">
                  You will receive auspicious muhurat timings, fasting guidelines, and purohit booking alerts 48 hours prior to {selectedFestival.name}.
                </p>
                <button
                  onClick={() => setSelectedFestival(null)}
                  className="px-6 py-2.5 rounded-xl bg-[#C85A32] text-white font-bold text-xs mt-2"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                <div className="p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#484152] space-y-1.5 font-medium">
                  <span className="font-bold text-[#1D1823] block">Deity: {selectedFestival.deity}</span>
                  <p>{selectedFestival.description}</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[#1D1823] font-bold">Your WhatsApp Mobile / Email for Muhurat Alert</label>
                  <input
                    type="text"
                    defaultValue="+91 "
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD4BE] text-[#1D1823] text-xs focus:outline-none focus:border-[#C85A32]"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setSankalpamConfirmed(true)}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-extrabold text-xs shadow-md hover:scale-105 transition"
                  >
                    Confirm Free Reminder
                  </button>
                  <button
                    onClick={() => { setSelectedFestival(null); navigate('/pooja-services'); }}
                    className="px-4 py-3 rounded-xl bg-[#FAF8F3] text-[#1D1823] font-bold text-xs border border-[#DFD4BE] hover:bg-[#F5F0E6] transition"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
