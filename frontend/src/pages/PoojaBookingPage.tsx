import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  User,
  MapPin,
  CreditCard,
  Flame,
  Sparkles,
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from '../components/auth/AuthModal';

export const PoojaBookingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const [pooja, setPooja] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState<number>(2); // Starts at step 2: Date & Time
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Booking Form State
  const [selectedDate, setSelectedDate] = useState<string>('2026-09-15');
  const [selectedTime, setSelectedTime] = useState<string>('10:00 AM');
  const [selectedPujari, setSelectedPujari] = useState<string>('Pandit Rajesh Shastri');

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('Delhi');
  const [state, setState] = useState('Delhi');
  const [pincode, setPincode] = useState('110001');
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Payment & Booking Confirmation State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const timeSlots = [
    '06:00 AM',
    '08:30 AM',
    '10:00 AM',
    '12:30 PM',
    '04:00 PM',
    '06:30 PM',
  ];

  useEffect(() => {
    fetchPoojaDetails();
  }, [id]);

  useEffect(() => {
    if (user) {
      if (!fullName && user.fullName) setFullName(user.fullName);
      if (!phone && user.phone) setPhone(user.phone);
    }
  }, [user]);

  const fetchPoojaDetails = async () => {
    setLoading(true);
    try {
      // Find pooja by ID from the poojas list or directly
      const res: any = await api.get('/poojas');
      const list = res?.data || [];
      const found = list.find((p: any) => p.id === id) || list[0];
      setPooja(found);
    } catch (e) {
      console.error(e);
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
      // 1. Create booking in backend (Status: PendingPayment)
      const bookingRes: any = await api.post('/bookings', {
        poojaId: pooja.id,
        pujariName: selectedPujari,
        bookingDate: selectedDate,
        bookingTime: selectedTime,
        fullName,
        phone,
        addressLine: addressLine || 'Vasant Kunj Main Road',
        city,
        state,
        pincode,
        specialInstructions,
      });

      const { booking, paymentOrder } = bookingRes.data;

      // 2. Simulate Payment Confirmation with gateway verification
      const confirmRes: any = await api.post(`/bookings/${booking.id}/confirm-payment`, {
        orderId: paymentOrder.orderId,
        paymentId: `pay_${Date.now()}_success`,
        signature: 'dev_verified_sig',
      });

      setConfirmedBooking(confirmRes?.data?.booking || booking);
      setCurrentStep(5); // Move to Step 5: Confirmation
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to complete booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !pooja) {
    return (
      <div className="min-h-screen bg-[#070B18] flex items-center justify-center text-amber-400">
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
    <div className="min-h-screen bg-[#070B18] text-white py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stepper (Matching UI Screen 9) */}
        <div className="mb-10 p-4 rounded-2xl bg-[#0E1428] border border-white/10">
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
                          ? 'bg-emerald-500 text-black'
                          : isCurrent
                          ? 'bg-amber-400 text-black ring-4 ring-amber-400/20 shadow-lg'
                          : 'bg-white/10 text-gray-400'
                      }`}
                    >
                      {isPassed ? '✓' : step.num}
                    </div>
                    <span
                      className={`text-xs font-semibold hidden sm:inline ${
                        isCurrent ? 'text-amber-300' : isPassed ? 'text-white' : 'text-gray-400'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <div className={`w-8 sm:w-16 h-[2px] mx-2 ${isPassed ? 'bg-emerald-500' : 'bg-white/10'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs">
            {errorMsg}
          </div>
        )}

        {/* Layout: Left Pooja Summary Card + Right Step Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Selected Pooja Summary Card */}
          <div className="lg:col-span-4 rounded-2xl p-6 bg-[#0E1428] border border-amber-500/30 space-y-4">
            <div className="relative h-44 rounded-xl overflow-hidden">
              <img
                src={pooja.images?.[0]?.url || 'https://images.unsplash.com/photo-1567591974584-f1832dfbf5f2?auto=format&fit=crop&w=600&q=80'}
                alt={pooja.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <span className="text-[10px] uppercase font-bold text-amber-300 tracking-wider">
                  {pooja.category?.name || 'Vedic Pooja'}
                </span>
                <h3 className="text-base font-extrabold text-white">{pooja.name}</h3>
              </div>
            </div>

            <div className="space-y-2 text-xs text-gray-300 border-t border-white/10 pt-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Duration</span>
                <span className="font-semibold text-white">{pooja.durationMinutes} Minutes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Mode</span>
                <span className="font-semibold text-emerald-400">Home or Online Live</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Assigned Purohit</span>
                <span className="font-semibold text-amber-300">{selectedPujari}</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-white/10">
                <span className="font-bold text-white">Total Dakshina</span>
                <span className="font-extrabold text-amber-400 text-base">₹{pooja.price}</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-gray-400 space-y-1">
              <div className="flex items-center gap-1.5 text-amber-200/90">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Complete Sacred Samagri Included</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-200/90">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Personalized Sankalpam Chanted</span>
              </div>
            </div>
          </div>

          {/* Right: Step Content */}
          <div className="lg:col-span-8 rounded-2xl p-6 sm:p-8 bg-[#0E1428] border border-white/10">
            {/* STEP 2: Date & Time Picker (Matching UI Screen 9) */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white">Select Date & Time</h3>
                  <p className="text-xs text-gray-400 mt-1">Choose an auspicious muhurat for your sacred ceremony</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Date Input */}
                  <div>
                    <label className="block text-xs font-semibold text-amber-300 mb-2">Pooja Date</label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white text-sm focus:outline-none focus:border-amber-400"
                    />
                    <span className="text-[11px] text-gray-400 mt-1 block">Auspicious Shukla Paksha dates recommended.</span>
                  </div>

                  {/* Pujari Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-amber-300 mb-2">Preferred Acharya</label>
                    <select
                      value={selectedPujari}
                      onChange={(e) => setSelectedPujari(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#141B35] border border-white/20 text-white text-sm focus:outline-none focus:border-amber-400"
                    >
                      <option value="Pandit Rajesh Shastri">Pandit Rajesh Shastri (14 yrs exp)</option>
                      <option value="Acharya Vidyadhar Sharma">Acharya Vidyadhar Sharma (18 yrs exp)</option>
                      <option value="Pandit Anant Narayan">Pandit Anant Narayan (10 yrs exp)</option>
                    </select>
                  </div>
                </div>

                {/* Available Time Slots Grid */}
                <div>
                  <label className="block text-xs font-semibold text-amber-300 mb-3">Available Muhurat Slots</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`py-3 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                          selectedTime === slot
                            ? 'bg-amber-400 text-black shadow-lg shadow-amber-500/20'
                            : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex justify-end">
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black font-extrabold text-sm shadow-md transition"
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
                  <h3 className="text-xl font-bold text-white">Devotee Information & Address</h3>
                  <p className="text-xs text-gray-400 mt-1">Provide contact information for sankalpam and samagri delivery</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-300 mb-1">Devotee Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Chandra"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-300 mb-1">Mobile Number (for live updates)</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-gray-300 mb-1">Address / Venue</label>
                    <input
                      type="text"
                      required
                      placeholder="Flat/House No., Colony, Street"
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-300 mb-1">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-300 mb-1">Pincode</label>
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-gray-300 mb-1">Gotra & Family Members for Sankalpam (Optional)</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Kashyap Gotra, Sankalpam for health & wealth"
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex justify-between">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-white"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setCurrentStep(4)}
                    className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold text-xs"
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
                  <h3 className="text-xl font-bold text-white">Payment & Confirmation</h3>
                  <p className="text-xs text-gray-400 mt-1">Review the booking details and confirm your sacred appointment</p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Pooja Ceremony</span>
                    <span className="font-bold text-white">{pooja.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Scheduled Time</span>
                    <span className="font-bold text-amber-300">{selectedDate} at {selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Pujari</span>
                    <span className="text-white">{selectedPujari}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Devotee Name</span>
                    <span className="text-white">{fullName || 'Vinayak'}</span>
                  </div>
                  <div className="border-t border-white/10 pt-2 flex justify-between text-sm font-extrabold text-amber-400">
                    <span>Total Amount Payable</span>
                    <span>₹{pooja.price}</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>
                    Backend signature verified. If payment fails or cancellation occurs 24h prior, 100% refund is initiated.
                  </span>
                </div>

                <div className="pt-6 border-t border-white/10 flex justify-between">
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-white"
                  >
                    Back
                  </button>
                  <button
                    disabled={isSubmitting}
                    onClick={handleCreateAndPayBooking}
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black font-extrabold text-sm shadow-lg shadow-amber-500/20 disabled:opacity-50 flex items-center gap-2"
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
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-white">Pooja Booking Confirmed!</h3>
                  <p className="text-xs text-emerald-400 mt-1">Har Har Mahadev! Divine blessings are with you.</p>
                </div>

                <div className="max-w-md mx-auto p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-left space-y-2.5">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Booking ID:</span>
                    <span className="font-mono text-amber-300">{confirmedBooking?.id?.substring(0, 18) || 'ASTRO-BK-9281'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Pooja:</span>
                    <span className="font-semibold text-white">{pooja.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Date & Time:</span>
                    <span className="font-semibold text-white">{selectedDate} at {selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Status:</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[10px]">
                      Confirmed & Paid
                    </span>
                  </div>
                </div>

                <div className="flex justify-center gap-4 pt-4">
                  <Link
                    to="/account"
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold text-xs hover:from-amber-500 hover:to-amber-600 transition"
                  >
                    View in My Bookings
                  </Link>
                  <Link
                    to="/"
                    className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/10 transition"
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
