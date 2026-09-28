import React, { useState } from 'react';
import { Phone, Mail, MessageCircle, MapPin, Clock, Send, CheckCircle2, Sparkles } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Pooja Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#DFD4BE] text-[#C85A32] text-xs font-bold mb-2 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            24/7 Devotee Support Desk
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1D1823] tracking-tight">Contact DharmaConnect</h1>
          <p className="text-xs sm:text-sm text-[#484152] mt-1.5 font-medium">
            Have questions about pooja samagri, expert availability, or technical guidance? We are here for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Contact Channels (Floating Cards) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="card-floating rounded-3xl p-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-[#F9ECE5] text-[#C85A32] border border-[#F3D5C7] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1D1823] text-sm">24/7 Devotee Helpline</h4>
                  <p className="text-xs text-[#484152] font-medium">+91 98765 43210 / +91 11 4567 8900</p>
                  <span className="text-[10px] text-emerald-700 font-bold">Toll-Free in India</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-[#FDF1D5] text-[#D48B28] border border-[#FAE1A7] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1D1823] text-sm">Email Support</h4>
                  <p className="text-xs text-[#484152] font-medium">support@dharmaconnect.com</p>
                  <span className="text-[10px] text-[#7E7688] font-semibold">Response within 2 hours</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-[#F9ECE5] text-[#C85A32] border border-[#F3D5C7] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1D1823] text-sm">WhatsApp Assistance</h4>
                  <p className="text-xs text-[#484152] font-medium">+91 98765 43210 (Instant Chat)</p>
                  <span className="text-[10px] text-[#C85A32] font-bold">Live Purohit Desk</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-[#FAF8F3] text-[#1D1823] border border-[#DFD4BE] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1D1823] text-sm">Registered Spiritual Center</h4>
                  <p className="text-xs text-[#484152] font-medium">
                    DharmaConnect Bhavan, Assi Ghat Road, Varanasi, Uttar Pradesh — 221005
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form (Floating Card) */}
          <div className="lg:col-span-7 card-floating rounded-3xl p-8">
            {sent ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-[#1D1823]">Message Received!</h3>
                <p className="text-xs text-[#484152] max-w-sm mx-auto font-medium">
                  Thank you for reaching out. A DharmaConnect spiritual coordinator will respond via phone or email shortly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#C85A32] text-white font-bold text-xs"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <h3 className="text-xl font-bold text-[#1D1823] mb-2">Send an Inquiry</h3>

                <div>
                  <label className="block text-[#1D1823] font-bold mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vinayak Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#FAF8F3] border border-[#DFD4BE] rounded-xl text-[#1D1823] focus:outline-none focus:border-[#C85A32]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#1D1823] font-bold mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="you@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#FAF8F3] border border-[#DFD4BE] rounded-xl text-[#1D1823] focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#1D1823] font-bold mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#FAF8F3] border border-[#DFD4BE] rounded-xl text-[#1D1823] focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#1D1823] font-bold mb-1">Inquiry Subject</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#FAF8F3] border border-[#DFD4BE] rounded-xl text-[#1D1823] font-semibold focus:outline-none focus:border-[#C85A32]"
                  >
                    <option value="Pooja Inquiry">Pooja Inquiry & Booking</option>
                    <option value="Astrology Consultation">Astrology Consultation Help</option>
                    <option value="Pujari Registration">Pujari Registration & Onboarding</option>
                    <option value="Other">Other Spiritual Support</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#1D1823] font-bold mb-1">Your Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your ritual question or intention..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#FAF8F3] border border-[#DFD4BE] rounded-xl text-[#1D1823] focus:outline-none focus:border-[#C85A32]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-sm shadow-md shadow-terracotta-500/20 transition hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Sacred Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
