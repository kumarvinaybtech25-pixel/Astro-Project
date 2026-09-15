import React, { useState } from 'react';
import { ShieldCheck, Calendar, DollarSign, Globe, Award, CheckCircle2, Flame, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from '../components/auth/AuthModal';

export const ForPujarisPage: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);

  // Application form state
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [experienceYears, setExperienceYears] = useState(10);
  const [templeAffiliation, setTempleAffiliation] = useState('Kashi Vishwanath Parampara');
  const [vedicQualifications, setVedicQualifications] = useState('Shukla Yajurveda Samhita & Karmakanda');
  const [languages, setLanguages] = useState('Hindi, Sanskrit, English');
  const [servicesOffered, setServicesOffered] = useState('Ganesha Puja, Rudrabhishek, Vastu Shanti');
  const [bankAccount, setBankAccount] = useState('');
  const [bankIfsc, setBankIfsc] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setIsAuthOpen(true);
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/pujaris/apply', {
        fullName,
        phone,
        email: email || undefined,
        experienceYears: Number(experienceYears),
        templeAffiliation,
        vedicQualifications,
        languages: languages.split(',').map((s) => s.trim()),
        servicesOffered: servicesOffered.split(',').map((s) => s.trim()),
        bankAccountNumber: bankAccount,
        bankIfsc,
      });
      setAppliedSuccess(true);
    } catch (err: any) {
      alert(err?.message || 'Application submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070B18] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section (Matching UI Screen 6) */}
        <div className="rounded-3xl p-8 sm:p-14 bg-gradient-to-r from-[#1B113B] via-[#11172F] to-[#0A0E1F] border border-amber-500/30 relative overflow-hidden shadow-2xl mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
                Join AstroSeva Partner Network
              </span>

              <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
                Join AstroSeva as a <br />
                <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-100 bg-clip-text text-transparent">
                  Pujari / Consultant
                </span>
              </h1>

              <p className="text-sm sm:text-base text-gray-300 max-w-lg leading-relaxed">
                Expand your reach, help more devotees globally, and grow your spiritual practice with transparent payouts and dignity.
              </p>

              <div className="space-y-3 text-xs sm:text-sm text-gray-200 pt-2">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Verified & trusted platform with certified devotees</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Secure direct bank payments & timely weekly payouts</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Global devotee access across 20+ countries</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Easy booking & calendar availability management</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Dedicated partner support team</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => setShowApplyModal(true)}
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-black font-black text-sm shadow-lg shadow-amber-500/30 transition hover:scale-105"
                >
                  Join Now
                </button>
                <a
                  href="#requirements"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/20 transition"
                >
                  Learn More
                </a>
              </div>
            </div>

            {/* Sacred Purohit Photo Art */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden border-2 border-amber-400/40 p-1 bg-gradient-to-br from-amber-500/40 to-purple-600/40 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80"
                  alt="Vedic Pujaris"
                  className="w-full h-80 sm:h-96 object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 4 Stats Counters (Matching UI Screen 6: 10K+, 50K+, 5Cr+, 20+) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div className="rounded-3xl p-8 bg-[#0E1428] border border-white/10 text-center">
            <span className="text-4xl font-black text-amber-400 block mb-1">10K+</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Active Pujaris</span>
          </div>
          <div className="rounded-3xl p-8 bg-[#0E1428] border border-white/10 text-center">
            <span className="text-4xl font-black text-white block mb-1">50K+</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Happy Customers</span>
          </div>
          <div className="rounded-3xl p-8 bg-[#0E1428] border border-amber-500/30 text-center">
            <span className="text-4xl font-black text-amber-400 block mb-1">₹5Cr+</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Paid to Pujaris</span>
          </div>
          <div className="rounded-3xl p-8 bg-[#0E1428] border border-white/10 text-center">
            <span className="text-4xl font-black text-white block mb-1">20+</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Countries</span>
          </div>
        </div>

        {/* Requirements Section */}
        <section id="requirements" className="rounded-3xl p-8 sm:p-12 bg-white/[0.02] border border-white/10 space-y-6">
          <h2 className="text-2xl font-extrabold text-white">Who Can Apply?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-gray-300">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <h4 className="font-bold text-amber-300 text-sm">Vedic Priests & Purohits</h4>
              <p>Acharyas, Shastris, and hereditary temple purohits trained in authentic Vedic ritual practices, mantra chanting, and gotra-sankalpam.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <h4 className="font-bold text-amber-300 text-sm">Astrologers & Numerologists</h4>
              <p>Certified practitioners with proven background in Parashari Vedic Astrology, KP System, Jaimini, or Chaldean & Pythagorean Numerology.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <h4 className="font-bold text-amber-300 text-sm">Vastu & Spiritual Mentors</h4>
              <p>Experts specializing in residential and industrial Vastu consultations, geopathic stress rectification, and aura healing.</p>
            </div>
          </div>
        </section>
      </div>

      {/* Application Form Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-2xl rounded-3xl bg-[#0E1428] border border-amber-500/30 p-8 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-white">Pujari / Consultant Onboarding</h3>
                <p className="text-xs text-gray-400">Step 1: Submit your spiritual credentials for verification</p>
              </div>
              <button onClick={() => setShowApplyModal(false)} className="text-gray-400 hover:text-white">✕</button>
            </div>

            {appliedSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-bold text-white">Application Submitted!</h4>
                <p className="text-xs text-gray-300 max-w-md mx-auto">
                  Your credentials have been submitted for review. Our administrative verification team will verify your Vedic credentials within 24–48 hours.
                </p>
                <button
                  onClick={() => { setShowApplyModal(false); setAppliedSuccess(false); }}
                  className="px-6 py-2.5 rounded-xl bg-amber-400 text-black font-bold text-xs"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitApplication} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 mb-1 font-medium">Full Name (with honorific)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Acharya Vidyadhar Sharma"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/15 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-1 font-medium">Mobile Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/15 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-1 font-medium">Experience (in years)</label>
                    <input
                      type="number"
                      required
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-white/5 border border-white/15 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-1 font-medium">Temple / Gurukul Affiliation</label>
                    <input
                      type="text"
                      value={templeAffiliation}
                      onChange={(e) => setTempleAffiliation(e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/15 rounded-lg text-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-gray-300 mb-1 font-medium">Vedic Qualifications & Degrees</label>
                    <input
                      type="text"
                      value={vedicQualifications}
                      onChange={(e) => setVedicQualifications(e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/15 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-1 font-medium">Languages (comma separated)</label>
                    <input
                      type="text"
                      value={languages}
                      onChange={(e) => setLanguages(e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/15 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-1 font-medium">Services (comma separated)</label>
                    <input
                      type="text"
                      value={servicesOffered}
                      onChange={(e) => setServicesOffered(e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/15 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-1 font-medium">Bank Account Number (for payouts)</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter account number"
                      value={bankAccount}
                      onChange={(e) => setBankAccount(e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/15 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-1 font-medium">Bank IFSC Code</label>
                    <input
                      type="text"
                      required
                      placeholder="SBIN0001234"
                      value={bankIfsc}
                      onChange={(e) => setBankIfsc(e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/15 rounded-lg text-white"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowApplyModal(false)}
                    className="px-5 py-2.5 rounded-xl bg-white/10 text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-extrabold shadow-md hover:from-amber-500 hover:to-amber-600 disabled:opacity-50"
                  >
                    {submitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} initialRole="PUJARI" />
    </div>
  );
};
