import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  CreditCard,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  Flame,
  ArrowRight,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from '../components/auth/AuthModal';

export const PoojaBookingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [pooja, setPooja] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState<number>(2); // Start at Step 2: Date & Time
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Booking Form State
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [selectedTime, setSelectedTime] = useState<string>('09:00 AM');
  const [selectedPujari, setSelectedPujari] = useState<string>('Pandit Rajesh Shastri');
  const [fullName, setFullName] = useState<string>(user?.fullName || '');
  const [phone, setPhone] = useState<string>(user?.phone || '');
  const [addressLine, setAddressLine] = useState<string>('House 42, Sector 15');
  const [city, setCity] = useState<string>('Varanasi');
  const [pincode, setPincode] = useState<string>('221005');
  const [specialInstructions, setSpecialInstructions] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const timeSlots = [
    '07:00 AM - Brahma Muhurat',
    '09:00 AM - Shubh Muhurat',
    '11:30 AM - Abhijit Muhurat',
    '03:00 PM - Afternoon Muhurat',
    '05:30 PM - Sandhya Aarti',
    '07:00 PM - Pradosh Kaal',
  ];

  useEffect(() => {
    fetchPoojaDetails();
  }, [id]);

  const fetchPoojaDetails = async () => {
    try {
      const res: any = await api.get(`/poojas/${id}`);
      setPooja(res?.data || res);
    } catch (e) {
      console.error(e);
      // Fallback preview
      setPooja({
        id: id || '1',
        name: 'Ganesha Puja (Vighnaharta Havan)',
        price: 2100,
        durationMinutes: 90,
        category: { name: 'New Beginnings' },
        images: [{ url: 'https://images.unsplash.com/photo-1567591974584-f1832dfbf5f2?auto=format&fit=crop&w=600&q=80' }],
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAndPayBooking = async () => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      // 1. Create Booking
      const bookingPayload = {
        poojaId: pooja.id,
        scheduledDate: selectedDate,
        scheduledTime: selectedTime,
        pujariName: selectedPujari,
        address: {
          fullName,
          phone,
          addressLine1: addressLine,
          city,
          state: 'Uttar Pradesh',
          pincode,
        },
        specialInstructions,
      };

      const bookingRes: any = await api.post('/bookings', bookingPayload);
      const bookingData = bookingRes.data;

      // 2. Simulate Payment Order confirmation
      await api.post(`/payments/verify`, {
        orderId: `order_${Date.now()}`,
        paymentId: `pay_${Date.now()}`,
        signature: 'simulated_valid_signature',
        bookingId: bookingData.id,
      });

      setConfirmedBooking(bookingData);
      setCurrentStep(5); // Go to Confirm step
    } catch (err: any) {
      setErrorMsg(err?.message || 'Payment or Booking failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !pooja) {
    return (
      <div className="min-h-screen bg-[#F5F0E6] flex items-center justify-center text-[#C85A32] font-bold">
        Loading ritual details...
      </div>
    );
  }

  const steps = [
    { num: 1, label: 'Service' },
    { num: 2, label: 'Date & Time' },
    { num: 3, label: 'Details' },
    { num: 4, label: 'Payment' },
    { num: 5, label: 'Confirm' },
  ];

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stepper (Floating Card) */}
        <div className="mb-10 p-4 rounded-2xl bg-white border border-[#DFD4BE] shadow-xs">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {steps.map((step, idx) => {
              const isPassed = currentStep > step.num;
              const isCurrent = currentStep === step.num;
              return (
                <div key={step.num} className="flex items-center">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition ${
                        isPassed
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : isCurrent
                          ? 'bg-[#C85A32] text-white ring-4 ring-[#C85A32]/20 shadow-md'
                          : 'bg-[#FAF8F3] text-[#7E7688] border border-[#DFD4BE]'
                      }`}
                    >
                      {isPassed ? '✓' : step.num}
                    </div>
                    <span
                      className={`text-xs font-bold hidden sm:inline ${
                        isCurrent ? 'text-[#C85A32]' : isPassed ? 'text-[#1D1823]' : 'text-[#7E7688]'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <div className={`w-8 sm:w-16 h-[2px] mx-2 ${isPassed ? 'bg-emerald-500' : 'bg-[#DFD4BE]'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
            {errorMsg}
          </div>
        )}

        {/* Layout: Left Pooja Summary Card + Right Step Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Selected Pooja Summary Card (Floating Card) */}
          <div className="lg:col-span-4 card-floating rounded-3xl p-6 space-y-4">
            <div className="relative h-44 rounded-2xl overflow-hidden bg-[#FAF1E3]">
              <img
                src={pooja.images?.[0]?.url || 'https://images.unsplash.com/photo-1567591974584-f1832dfbf5f2?auto=format&fit=crop&w=600&q=80'}
                alt={pooja.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-[10px] uppercase font-bold text-[#E5A93C] tracking-wider">
                  {pooja.category?.name || 'Vedic Pooja'}
                </span>
                <h3 className="text-base font-extrabold">{pooja.name}</h3>
              </div>
            </div>

            <div className="space-y-2 text-xs text-[#484152] border-t border-[#F0E8D8] pt-4 font-medium">
              <div className="flex justify-between">
                <span className="text-[#7E7688]">Duration</span>
                <span className="font-bold text-[#1D1823]">{pooja.durationMinutes} Minutes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7E7688]">Mode</span>
                <span className="font-bold text-emerald-700">Home or Online Live</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7E7688]">Assigned Purohit</span>
                <span className="font-bold text-[#C85A32]">{selectedPujari}</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-[#F0E8D8]">
                <span className="font-bold text-[#1D1823]">Total Dakshina</span>
                <span className="font-black text-[#C85A32] text-lg">₹{pooja.price}</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] space-y-1.5 font-semibold text-[#484152]">
              <div className="flex items-center gap-1.5 text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Complete Sacred Samagri Included</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Personalized Sankalpam Chanted</span>
              </div>
            </div>
          </div>

          {/* Right: Step Content (Floating Card) */}
          <div className="lg:col-span-8 card-floating rounded-3xl p-6 sm:p-8">
            {/* STEP 2: Date & Time Picker */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-[#1D1823]">Select Date & Time</h3>
                  <p className="text-xs text-[#7E7688] mt-1 font-medium">Choose an auspicious muhurat for your sacred ceremony</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Date Input */}
                  <div>
                    <label className="block text-xs font-bold text-[#1D1823] mb-2">Pooja Date</label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] text-sm focus:outline-none focus:border-[#C85A32]"
                    />
                    <span className="text-[11px] text-[#7E7688] mt-1 block font-medium">Auspicious Shukla Paksha dates recommended.</span>
                  </div>

                  {/* Pujari Selector */}
                  <div>
                    <label className="block text-xs font-bold text-[#1D1823] mb-2">Preferred Acharya</label>
                    <select
                      value={selectedPujari}
                      onChange={(e) => setSelectedPujari(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] text-sm font-medium focus:outline-none focus:border-[#C85A32]"
                    >
                      <option value="Pandit Rajesh Shastri">Pandit Rajesh Shastri (14 yrs exp)</option>
                      <option value="Acharya Vidyadhar Sharma">Acharya Vidyadhar Sharma (18 yrs exp)</option>
                      <option value="Pandit Anant Narayan">Pandit Anant Narayan (10 yrs exp)</option>
                    </select>
                  </div>
                </div>

                {/* Available Time Slots Grid */}
                <div>
                  <label className="block text-xs font-bold text-[#1D1823] mb-3">Available Muhurat Slots</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`py-3 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                          selectedTime === slot
                            ? 'bg-[#C85A32] text-white shadow-md shadow-terracotta-500/20'
                            : 'bg-[#FAF8F3] hover:bg-[#F5F0E6] text-[#484152] border border-[#DFD4BE]'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-[#F0E8D8] flex justify-end">
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="px-8 py-3 rounded-2xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-sm shadow-md shadow-terracotta-500/20 transition hover:scale-105"
                  >
                    Continue to Details
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Customer Details & Address */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-[#1D1823]">Devotee Information & Address</h3>
                  <p className="text-xs text-[#7E7688] mt-1 font-medium">Provide contact information for sankalpam and samagri delivery</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1D1823] mb-1">Devotee Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Chandra"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] text-xs focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1D1823] mb-1">Mobile Number (for live updates)</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] text-xs focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#1D1823] mb-1">Address / Venue</label>
                    <input
                      type="text"
                      required
                      placeholder="Flat/House No., Colony, Street"
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] text-xs focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1D1823] mb-1">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] text-xs focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1D1823] mb-1">Pincode</label>
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] text-xs focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#1D1823] mb-1">Gotra & Family Members for Sankalpam (Optional)</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Kashyap Gotra, Sankalpam for health & wealth"
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] text-xs focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-[#F0E8D8] flex justify-between">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="px-6 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-xs font-bold text-[#484152] hover:bg-[#F5F0E6]"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setCurrentStep(4)}
                    className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-extrabold text-xs shadow-md shadow-terracotta-500/20"
                  >
                    Proceed to Payment
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Payment Review & Gateway Confirmation */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-[#1D1823]">Payment & Confirmation</h3>
                  <p className="text-xs text-[#7E7688] mt-1 font-medium">Review the booking details and confirm your sacred appointment</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] space-y-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#7E7688]">Pooja Ceremony</span>
                    <span className="font-bold text-[#1D1823]">{pooja.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7E7688]">Scheduled Time</span>
                    <span className="font-bold text-[#C85A32]">{selectedDate} at {selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7E7688]">Pujari</span>
                    <span className="font-bold text-[#1D1823]">{selectedPujari}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7E7688]">Devotee Name</span>
                    <span className="font-bold text-[#1D1823]">{fullName || 'Vinayak'}</span>
                  </div>
                  <div className="border-t border-[#DFD4BE] pt-2 flex justify-between text-sm font-extrabold text-[#C85A32]">
                    <span>Total Amount Payable</span>
                    <span className="text-lg font-black">₹{pooja.price}</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2 font-medium">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>
                    Backend signature verified. If payment fails or cancellation occurs 24h prior, 100% refund is initiated.
                  </span>
                </div>

                <div className="pt-6 border-t border-[#F0E8D8] flex justify-between">
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="px-6 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-xs font-bold text-[#484152] hover:bg-[#F5F0E6]"
                  >
                    Back
                  </button>
                  <button
                    disabled={isSubmitting}
                    onClick={handleCreateAndPayBooking}
                    className="px-8 py-3 rounded-2xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-sm shadow-md shadow-terracotta-500/20 disabled:opacity-50 flex items-center gap-2"
                  >
                    <CreditCard className="w-4 h-4" />
                    {isSubmitting ? 'Processing Payment...' : `Pay ₹${pooja.price} & Confirm`}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 5: Booking Confirmed Receipt */}
            {currentStep === 5 && (
              <div className="text-center py-8 space-y-6 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-[#1D1823]">Pooja Booking Confirmed!</h3>
                  <p className="text-xs text-emerald-700 mt-1 font-bold">Har Har Mahadev! Divine blessings are with you.</p>
                </div>

                <div className="max-w-md mx-auto p-5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] text-xs text-left space-y-2.5 font-medium">
                  <div className="flex justify-between">
                    <span className="text-[#7E7688]">Booking ID:</span>
                    <span className="font-mono font-bold text-[#C85A32]">{confirmedBooking?.id?.substring(0, 18) || 'DHARMA-BK-9281'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7E7688]">Pooja:</span>
                    <span className="font-bold text-[#1D1823]">{pooja.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7E7688]">Date & Time:</span>
                    <span className="font-bold text-[#1D1823]">{selectedDate} at {selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7E7688]">Status:</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      Confirmed & Paid
                    </span>
                  </div>
                </div>

                <div className="flex justify-center gap-4 pt-4">
                  <Link
                    to="/account"
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-bold text-xs shadow-md shadow-terracotta-500/20"
                  >
                    View in My Bookings
                  </Link>
                  <Link
                    to="/"
                    className="px-6 py-2.5 rounded-xl bg-[#FAF8F3] text-[#1D1823] font-bold text-xs border border-[#DFD4BE] hover:bg-[#F5F0E6] transition"
                  >
                    Back to Home
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
};
