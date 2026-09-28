import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, Clock, Filter, MessageSquare, Search, ChevronRight, X, Sparkles, Calendar, Bell, CheckCircle2, Flame } from 'lucide-react';
import { api } from '../services/api';
import { FESTIVALS_2026, type FestivalEvent } from '../components/calendar/FestivalCalendar2026';

export const PoojasPage: React.FC = () => {
  const navigate = useNavigate();
  const [poojas, setPoojas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedMonth, setSelectedMonth] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [sortBy, setSortBy] = useState('popular');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [selectedFestivalForReminder, setSelectedFestivalForReminder] = useState<FestivalEvent | null>(null);
  const [reminderConfirmed, setReminderConfirmed] = useState(false);

  useEffect(() => {
    fetchPoojas();
  }, [selectedCategory, maxPrice, sortBy]);

  const fetchPoojas = async () => {
    setLoading(true);
    try {
      const res: any = await api.get('/poojas', {
        params: {
          category: selectedCategory !== 'All' && selectedCategory !== '2026 Festivals' ? selectedCategory : undefined,
          search: searchTerm || undefined,
          maxPrice: maxPrice || undefined,
          sort: sortBy,
        },
      });
      setPoojas(res?.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPoojas();
  };

  // Filter 2026 festivals by month and search
  const filteredFestivals = FESTIVALS_2026.filter((fest) => {
    const matchesMonth = selectedMonth === 'All' || fest.month === selectedMonth;
    const matchesSearch = !searchTerm || fest.name.toLowerCase().includes(searchTerm.toLowerCase()) || fest.deity.toLowerCase().includes(searchTerm.toLowerCase()) || fest.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = fest.dakshina <= maxPrice;
    return matchesMonth && matchesSearch && matchesPrice;
  });

  const showFestivals = selectedCategory === 'All' || selectedCategory === '2026 Festivals';
  const showStandardPoojas = selectedCategory !== '2026 Festivals';

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-[#7E7688] mb-6">
          <Link to="/" className="hover:text-[#C85A32] transition">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#DFD4BE]" />
          <span className="text-[#C85A32]">Pooja Services & 2026 Calendar</span>
        </div>

        {/* Top Chat Promo Banner in Warm Sand / Terracotta Floating Card */}
        <div className="mb-8 p-5 sm:p-7 rounded-3xl bg-gradient-to-r from-[#FAF1E3] via-white to-[#FDF4E3] border border-[#DFD4BE] shadow-floating flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#F9ECE5] border border-[#F3D5C7] flex items-center justify-center text-[#C85A32] shrink-0 shadow-xs">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FDF1D5] text-[#9A3A17] text-[10px] font-extrabold uppercase mb-1">
                <Sparkles className="w-3 h-3 text-[#C85A32]" /> Instant Guidance
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#1D1823]">Chat with a Verified Purohit for FREE (2 mins)</h3>
              <p className="text-xs text-[#484152] font-medium mt-0.5">Ask questions about required samagri, gotra, family sankalpam, and auspicious muhurats.</p>
            </div>
          </div>
          <Link
            to="/consultations"
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-xs shadow-md shadow-terracotta-500/20 transition hover:scale-105 text-center whitespace-nowrap"
          >
            Chat with Purohit Now
          </Link>
        </div>

        {/* Page Title & Category Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1D1823] tracking-tight">
              Pooja Services & Festival Ceremonies
            </h1>
            <p className="text-xs sm:text-sm text-[#484152] mt-1.5 font-medium">
              Authentic Vedic rituals performed by verified Purohits with complete Puja Samagri included.
            </p>
          </div>

          {/* Quick Category Switcher */}
          <div className="flex p-1 rounded-2xl bg-white border border-[#DFD4BE] shadow-xs text-xs font-bold self-start md:self-auto">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-xl transition ${
                selectedCategory === 'All'
                  ? 'bg-[#C85A32] text-white shadow'
                  : 'text-[#484152] hover:text-[#C85A32]'
              }`}
            >
              All Offerings
            </button>
            <button
              onClick={() => setSelectedCategory('2026 Festivals')}
              className={`px-4 py-2 rounded-xl transition flex items-center gap-1.5 ${
                selectedCategory === '2026 Festivals'
                  ? 'bg-[#C85A32] text-white shadow'
                  : 'text-[#484152] hover:text-[#C85A32]'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" /> 2026 Festivals (14)
            </button>
          </div>
        </div>

        {/* Mobile Filter Trigger Button */}
        <div className="lg:hidden flex items-center justify-between mb-5 bg-white p-3.5 rounded-2xl border border-[#DFD4BE] shadow-xs">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="flex items-center gap-2 text-xs font-bold text-[#C85A32]"
          >
            <Filter className="w-4 h-4" />
            <span>Filters ({selectedCategory})</span>
          </button>
          <span className="text-xs font-semibold text-[#7E7688]">
            {filteredFestivals.length + poojas.length} Rituals Available
          </span>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Filter Sidebar (Warm Sand / White Floating Card) */}
          <div className="hidden lg:block lg:col-span-3 rounded-3xl p-6 bg-white border border-[#DFD4BE] shadow-floating space-y-6">
            <div className="flex items-center justify-between border-b border-[#F0E8D8] pb-3">
              <span className="font-bold text-sm text-[#1D1823] flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#C85A32]" /> Filters
              </span>
              <button
                onClick={() => { setSelectedCategory('All'); setSelectedMonth('All'); setSearchTerm(''); setMaxPrice(5000); }}
                className="text-[11px] text-[#C85A32] font-bold hover:underline"
              >
                Reset
              </button>
            </div>

            {/* Search */}
            <div>
              <label className="block text-xs font-bold text-[#1D1823] mb-2">Search Ritual or Deity</label>
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="e.g. Krishna, Ganesha, Navratri..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#DFD4BE] rounded-xl text-xs text-[#1D1823] focus:outline-none focus:border-[#C85A32] focus:bg-white transition"
                />
                <button type="submit" className="absolute right-3 top-3 text-[#7E7688] hover:text-[#C85A32]">
                  <Search className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

            {/* Categories */}
            <div>
              <label className="block text-xs font-bold text-[#1D1823] mb-2.5">Occasion / Category</label>
              <div className="space-y-1 text-xs font-medium">
                {[
                  'All',
                  '2026 Festivals',
                  'Ganesh Chaturthi',
                  'Navratri & Durga Puja',
                  'Diwali & Dhanteras',
                  'Griha Pravesh',
                  'Dosha Nivaran',
                  'Annaprashan',
                ].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-3 py-2 rounded-xl transition ${
                      selectedCategory === cat
                        ? 'bg-[#F9ECE5] text-[#C85A32] font-bold border border-[#F3D5C7]'
                        : 'text-[#484152] hover:bg-[#FAF8F3] hover:text-[#1D1823]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Month Filter for Festivals */}
            <div>
              <label className="block text-xs font-bold text-[#1D1823] mb-2">Festival Month (2026)</label>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {['All', 'September', 'October', 'November', 'December'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setSelectedMonth(m)}
                    className={`py-1.5 px-2.5 rounded-lg text-center font-semibold transition ${
                      selectedMonth === m
                        ? 'bg-[#C85A32] text-white shadow-xs'
                        : 'bg-[#FAF8F3] text-[#484152] border border-[#DFD4BE] hover:border-[#C85A32]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Dakshina Slider */}
            <div>
              <div className="flex justify-between text-xs font-bold text-[#1D1823] mb-2">
                <span>Max Dakshina</span>
                <span className="text-[#C85A32]">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min={1000}
                max={5000}
                step={200}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#C85A32] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#7E7688] mt-1 font-semibold">
                <span>₹1,000</span>
                <span>₹5,000</span>
              </div>
            </div>

            {/* Guarantee Box */}
            <div className="p-3.5 rounded-2xl bg-[#FAF1E3] border border-[#DFD4BE] text-xs text-[#484152] space-y-1.5">
              <div className="flex items-center gap-1.5 text-[#C85A32] font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Purity Guarantee</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                100% natural, certified Puja samagri delivered or provided directly by the visiting Purohit.
              </p>
            </div>
          </div>

          {/* Mobile Filter Modal */}
          {mobileFilterOpen && (
            <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#1D1823]/40 backdrop-blur-sm">
              <div className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white border border-[#DFD4BE] p-6 space-y-5 max-h-[85vh] overflow-y-auto">
                <div className="flex items-center justify-between border-b border-[#F0E8D8] pb-3">
                  <span className="font-bold text-sm text-[#1D1823] flex items-center gap-2">
                    <Filter className="w-4 h-4 text-[#C85A32]" /> Filter Poojas
                  </span>
                  <button onClick={() => setMobileFilterOpen(false)} className="text-[#7E7688] hover:text-[#1D1823] p-1">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1D1823] mb-2">Category</label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {[
                      'All',
                      '2026 Festivals',
                      'Ganesh Chaturthi',
                      'Navratri & Durga Puja',
                      'Diwali & Dhanteras',
                      'Griha Pravesh',
                      'Dosha Nivaran',
                    ].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => { setSelectedCategory(cat); setMobileFilterOpen(false); }}
                        className={`p-2.5 rounded-xl text-left font-bold transition ${
                          selectedCategory === cat ? 'bg-[#C85A32] text-white shadow-xs' : 'bg-[#FAF8F3] text-[#484152] border border-[#DFD4BE]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold text-[#1D1823] mb-2">
                    <span>Max Dakshina: ₹{maxPrice}</span>
                  </div>
                  <input
                    type="range"
                    min={1000}
                    max={5000}
                    step={200}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-[#C85A32] cursor-pointer"
                  />
                </div>

                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-bold text-xs"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}

          {/* Right Content Area: Poojas & Festival Offerings Grid */}
          <div className="lg:col-span-9 space-y-8">
            {/* Top Toolbar */}
            <div className="flex items-center justify-between text-xs font-semibold text-[#7E7688] pb-2 border-b border-[#DFD4BE]">
              <span>
                Showing {filteredFestivals.length + poojas.length} sacred services
              </span>
              <div className="flex items-center gap-2">
                <span>Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-[#DFD4BE] rounded-xl px-3 py-1.5 text-[#1D1823] font-bold focus:outline-none focus:border-[#C85A32] text-xs shadow-xs"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-low">Dakshina: Low to High</option>
                  <option value="price-high">Dakshina: High to Low</option>
                </select>
              </div>
            </div>

            {/* SECTION 1: 14 UPCOMING 2026 FESTIVAL POOJAS */}
            {showFestivals && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#C85A32]" />
                    <h2 className="text-xl font-bold text-[#1D1823]">
                      Upcoming 2026 Festival Poojas & Havans ({filteredFestivals.length})
                    </h2>
                  </div>
                  <span className="text-xs text-[#7E7688] font-bold hidden sm:inline">
                    September – December 2026
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredFestivals.map((fest) => (
                    <div
                      key={fest.id}
                      className="card-floating rounded-3xl overflow-hidden flex flex-col justify-between group"
                    >
                      <div>
                        {/* Image */}
                        <div className="relative h-48 overflow-hidden bg-[#FAF1E3]">
                          <img
                            src={fest.image}
                            alt={fest.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                          
                          {/* Date Badge */}
                          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#1D1823] border border-[#DFD4BE] flex items-center gap-1.5 shadow-xs">
                            <Calendar className="w-3.5 h-3.5 text-[#C85A32]" />
                            {fest.dateStr}
                          </div>

                          {fest.featured && (
                            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#C85A32] text-white text-[10px] font-black tracking-wider uppercase shadow-xs">
                              Maha Utsav
                            </div>
                          )}

                          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                            <span className="font-semibold">{fest.dayOfWeek}</span>
                            <span className="px-2.5 py-0.5 rounded-lg bg-white/90 backdrop-blur-md text-[#C85A32] text-[10px] font-extrabold">
                              {fest.deity}
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-5 space-y-2.5">
                          <h3 className="text-lg font-bold text-[#1D1823] group-hover:text-[#C85A32] transition">
                            {fest.name}
                          </h3>
                          <p className="text-xs text-[#484152] line-clamp-3 leading-relaxed font-medium">
                            {fest.description}
                          </p>
                          <div className="pt-2 flex items-center gap-2 text-xs text-emerald-700 font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Vedic Purohit • Home & Live Stream</span>
                          </div>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="p-5 pt-0 border-t border-[#F0E8D8] mt-2 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-[#7E7688] block font-semibold">Total Dakshina</span>
                          <span className="text-xl font-black text-[#C85A32]">₹{fest.dakshina}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => { setSelectedFestivalForReminder(fest); setReminderConfirmed(false); }}
                            className="p-2.5 rounded-xl bg-[#FAF8F3] hover:bg-[#F5F0E6] border border-[#DFD4BE] text-[#484152] hover:text-[#C85A32] transition"
                            title="Set Muhurat Alert"
                          >
                            <Bell className="w-4 h-4 text-[#C85A32]" />
                          </button>
                          <button
                            onClick={() => navigate('/consultations')}
                            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-xs shadow-md shadow-terracotta-500/20 transition hover:scale-105"
                          >
                            Book Puja
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SECTION 2: REGULAR VEDIC POOJAS */}
            {showStandardPoojas && (
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#E5A93C]" />
                  <h2 className="text-xl font-bold text-[#1D1823]">
                    Regular Vedic Poojas & Dosha Shanti
                  </h2>
                </div>

                {loading ? (
                  <div className="py-20 text-center text-[#C85A32] font-bold animate-pulse">
                    Loading sacred rituals...
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {poojas.map((pooja) => (
                      <div
                        key={pooja.id}
                        className="card-floating rounded-3xl overflow-hidden flex flex-col justify-between group"
                      >
                        <div>
                          {/* Image */}
                          <div className="relative h-48 overflow-hidden bg-[#FAF1E3]">
                            <img
                              src={pooja.images?.[0]?.url || 'https://images.unsplash.com/photo-1567591974584-f1832dfbf5f2?auto=format&fit=crop&w=600&q=80'}
                              alt={pooja.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            />
                            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#1D1823] border border-[#DFD4BE] flex items-center gap-1 shadow-xs">
                              <Star className="w-3.5 h-3.5 fill-[#D48B28] text-[#D48B28]" />
                              {pooja.rating} ({pooja.reviewsCount})
                            </div>
                          </div>

                          {/* Content */}
                          <div className="p-5 space-y-2.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#C85A32]">
                              {pooja.category?.name || 'Vedic Ritual'}
                            </span>
                            <h3 className="text-lg font-bold text-[#1D1823] group-hover:text-[#C85A32] transition">
                              {pooja.name}
                            </h3>
                            <p className="text-xs text-[#484152] line-clamp-3 leading-relaxed font-medium">
                              {pooja.shortDescription}
                            </p>

                            <div className="flex items-center gap-3 text-xs text-[#7E7688] pt-1">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-[#C85A32]" />
                                {pooja.durationMinutes} min
                              </span>
                              <span>•</span>
                              <span className="text-emerald-700 font-bold">Home & Online</span>
                            </div>
                          </div>
                        </div>

                        {/* Footer */}
                        <div className="p-5 pt-0 border-t border-[#F0E8D8] mt-2 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] text-[#7E7688] block font-semibold">Total Dakshina</span>
                            <span className="text-xl font-black text-[#C85A32]">₹{pooja.price}</span>
                          </div>
                          <button
                            onClick={() => navigate(`/pooja/${pooja.id}/book`)}
                            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-xs shadow-md shadow-terracotta-500/20 transition hover:scale-105"
                          >
                            Book Now
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Devotee Sankalpam Reminder Modal */}
      {selectedFestivalForReminder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D1823]/40 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white border border-[#DFD4BE] p-6 sm:p-8 space-y-5 shadow-2xl animate-in fade-in duration-200">
            <div className="flex justify-between items-start border-b border-[#F0E8D8] pb-4">
              <div>
                <span className="text-[10px] text-[#C85A32] font-extrabold uppercase tracking-wider">Auspicious Sankalpam Reminder</span>
                <h3 className="text-xl font-bold text-[#1D1823] mt-0.5">{selectedFestivalForReminder.name}</h3>
                <p className="text-xs text-[#D48B28] font-bold">{selectedFestivalForReminder.dateStr} ({selectedFestivalForReminder.dayOfWeek})</p>
              </div>
              <button onClick={() => setSelectedFestivalForReminder(null)} className="text-[#7E7688] hover:text-[#1D1823] p-1">
                ✕
              </button>
            </div>

            {reminderConfirmed ? (
              <div className="text-center py-4 space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-[#1D1823]">Sankalpam Pre-registered!</h4>
                <p className="text-xs text-[#484152] font-medium">
                  You will receive auspicious muhurat timings, fasting guidelines, and purohit booking alerts 48 hours prior to {selectedFestivalForReminder.name}.
                </p>
                <button
                  onClick={() => setSelectedFestivalForReminder(null)}
                  className="px-6 py-2.5 rounded-xl bg-[#C85A32] text-white font-bold text-xs mt-2"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                <div className="p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#484152] space-y-1.5 font-medium">
                  <span className="font-bold text-[#1D1823] block">Deity: {selectedFestivalForReminder.deity}</span>
                  <p>{selectedFestivalForReminder.description}</p>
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
                    onClick={() => setReminderConfirmed(true)}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-extrabold text-xs shadow-md hover:scale-105 transition"
                  >
                    Confirm Free Reminder
                  </button>
                  <button
                    onClick={() => { setSelectedFestivalForReminder(null); navigate('/consultations'); }}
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
    </div>
  );
};
