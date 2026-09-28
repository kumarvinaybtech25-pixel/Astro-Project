import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, Award, Users, DollarSign, Calendar, Upload, ArrowRight, Sparkles } from 'lucide-react';
import { api } from '../services/api';

export const ForPujarisPage: React.FC = () => {
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [specializations, setSpecializations] = useState<string[]>(['Vedic Pujas']);
  const [experienceYears, setExperienceYears] = useState<number>(10);
  const [templeAffiliation, setTempleAffiliation] = useState('');
  const [vedicQualifications, setVedicQualifications] = useState('');
  const [ratePerMinute, setRatePerMinute] = useState<number>(25);
  const [submitting, setSubmitting] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/pujaris/apply', {
        fullName,
        phone,
        specializations,
        experienceYears,
        templeAffiliation,
        vedicQualifications,
        ratePerMinute,
      });
      setAppliedSuccess(true);
    } catch (err: any) {
      alert(err?.message || 'Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section in Warm Sand / Terracotta Floating Card */}
        <div className="rounded-3xl p-8 sm:p-14 bg-gradient-to-r from-[#FAF1E3] via-white to-[#FDF4E3] border border-[#DFD4BE] relative overflow-hidden shadow-floating-lg mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F9ECE5] text-[#C85A32] text-xs font-bold border border-[#F3D5C7]">
                <Sparkles className="w-3.5 h-3.5" />
                Join DharmaConnect Partner Network
              </span>

              <h1 className="text-3xl sm:text-5xl font-black text-[#1D1823] leading-tight">
                Join DharmaConnect as a <br />
                <span className="bg-gradient-to-r from-[#C85A32] via-[#B64A22] to-[#D48B28] bg-clip-text text-transparent">
                  Pujari / Consultant
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#484152] max-w-lg leading-relaxed font-medium">
                Expand your reach, serve sincere devotees worldwide, and grow your spiritual practice with transparent payouts and sacred dignity.
              </p>

              <div className="space-y-3 text-xs sm:text-sm text-[#3B3440] pt-2 font-semibold">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#C85A32] shrink-0" />
                  <span>Verified & trusted platform with dedicated devotees</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#C85A32] shrink-0" />
                  <span>Secure direct bank payments & timely weekly payouts</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#C85A32] shrink-0" />
                  <span>Global devotee reach across 20+ countries</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#C85A32] shrink-0" />
                  <span>Effortless booking & calendar availability management</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#C85A32] shrink-0" />
                  <span>Dedicated partner support team</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
                <button
                  onClick={() => setShowApplyModal(true)}
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#C85A32] via-[#D96B43] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-sm shadow-md shadow-terracotta-500/20 transition hover:scale-105"
                >
                  Join Now
                </button>
                <a
                  href="#requirements"
                  className="px-6 py-3.5 rounded-2xl bg-white hover:bg-[#FAF8F3] text-[#1D1823] font-bold text-sm border border-[#DFD4BE] transition shadow-xs"
                >
                  Learn More
                </a>
              </div>
            </div>

            {/* Sacred Purohit Photo Art */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden border border-[#DFD4BE] p-2 bg-gradient-to-br from-[#F9ECE5] to-[#FAF1E3] shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80"
                  alt="Vedic Pujaris"
                  className="w-full h-80 sm:h-96 object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 4 Stats Counters (Floating Cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div className="card-floating rounded-3xl p-8 text-center">
            <span className="text-4xl font-black text-[#C85A32] block mb-1">10K+</span>
            <span className="text-xs text-[#7E7688] uppercase tracking-wider font-bold">Active Pujaris</span>
          </div>
          <div className="card-floating rounded-3xl p-8 text-center">
            <span className="text-4xl font-black text-[#1D1823] block mb-1">50K+</span>
            <span className="text-xs text-[#7E7688] uppercase tracking-wider font-bold">Happy Devotees</span>
          </div>
          <div className="card-floating rounded-3xl p-8 text-center">
            <span className="text-4xl font-black text-[#C85A32] block mb-1">₹5Cr+</span>
            <span className="text-xs text-[#7E7688] uppercase tracking-wider font-bold">Paid to Purohits</span>
          </div>
          <div className="card-floating rounded-3xl p-8 text-center">
            <span className="text-4xl font-black text-[#1D1823] block mb-1">20+</span>
            <span className="text-xs text-[#7E7688] uppercase tracking-wider font-bold">Countries</span>
          </div>
        </div>

        {/* Requirements Section */}
        <section id="requirements" className="card-floating rounded-3xl p-8 sm:p-12 space-y-6">
          <h2 className="text-2xl font-extrabold text-[#1D1823]">Who Can Apply?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#484152]">
            <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] space-y-2">
              <h4 className="font-bold text-[#C85A32] text-sm">Vedic Priests & Purohits</h4>
              <p className="font-medium leading-relaxed">Acharyas, Shastris, and hereditary temple purohits trained in authentic Vedic ritual practices, mantra chanting, and gotra-sankalpam.</p>
            </div>
            <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] space-y-2">
              <h4 className="font-bold text-[#C85A32] text-sm">Astrologers & Numerologists</h4>
              <p className="font-medium leading-relaxed">Certified practitioners with proven background in Parashari Vedic Astrology, KP System, Jaimini, or Chaldean & Pythagorean Numerology.</p>
            </div>
            <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] space-y-2">
              <h4 className="font-bold text-[#C85A32] text-sm">Vastu & Spiritual Mentors</h4>
              <p className="font-medium leading-relaxed">Experts specializing in residential and industrial Vastu consultations, geopathic stress rectification, and aura balancing.</p>
            </div>
          </div>
        </section>
      </div>

      {/* Application Form Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D1823]/40 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-3xl bg-white border border-[#DFD4BE] p-8 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#F0E8D8] pb-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-[#1D1823]">Pujari / Consultant Onboarding</h3>
                <p className="text-xs text-[#7E7688] font-medium">Step 1: Submit your spiritual credentials for verification</p>
              </div>
              <button onClick={() => setShowApplyModal(false)} className="text-[#7E7688] hover:text-[#1D1823] font-bold text-lg">✕</button>
            </div>

            {appliedSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-bold text-[#1D1823]">Application Submitted!</h4>
                <p className="text-xs text-[#484152] max-w-md mx-auto font-medium">
                  Your credentials have been submitted for review. Our administrative verification team will verify your Vedic credentials within 24–48 hours.
                </p>
                <button
                  onClick={() => { setShowApplyModal(false); setAppliedSuccess(false); }}
                  className="px-6 py-2.5 rounded-xl bg-[#C85A32] text-white font-bold text-xs"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitApplication} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#1D1823] mb-1 font-bold">Full Name (with honorific)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Acharya Vidyadhar Sharma"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#DFD4BE] rounded-xl text-[#1D1823] focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#1D1823] mb-1 font-bold">Mobile Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#DFD4BE] rounded-xl text-[#1D1823] focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#1D1823] mb-1 font-bold">Experience (in years)</label>
                    <input
                      type="number"
                      required
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#DFD4BE] rounded-xl text-[#1D1823] focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#1D1823] mb-1 font-bold">Temple / Gurukul Affiliation</label>
                    <input
                      type="text"
                      value={templeAffiliation}
                      onChange={(e) => setTempleAffiliation(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#DFD4BE] rounded-xl text-[#1D1823] focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[#1D1823] mb-1 font-bold">Vedic Qualifications & Degrees</label>
                    <input
                      type="text"
                      value={vedicQualifications}
                      onChange={(e) => setVedicQualifications(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#DFD4BE] rounded-xl text-[#1D1823] focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#1D1823] mb-1 font-bold">Desired Consultation Rate (₹ / min)</label>
                    <input
                      type="number"
                      value={ratePerMinute}
                      onChange={(e) => setRatePerMinute(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#DFD4BE] rounded-xl text-[#1D1823] focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-[#F0E8D8]">
                  <button
                    type="button"
                    onClick={() => setShowApplyModal(false)}
                    className="px-5 py-2.5 rounded-xl border border-[#DFD4BE] text-[#484152] font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-bold shadow-md disabled:opacity-50"
                  >
                    {submitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
