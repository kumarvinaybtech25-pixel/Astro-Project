import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#ECE4D4] border-t border-[#DFD4BE] pt-16 pb-8 text-[#484152] text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#DFD4BE]">
          {/* Col 1: Brand & Logo */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="DharmaConnect Logo" className="w-12 h-12 object-contain" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight text-[#1D1823]">
                  Dharma<span className="text-[#C85A32]">Connect</span>
                </span>
                <span className="text-[11px] tracking-wider text-[#7E7688] font-medium -mt-1">
                  Pujaris • Purpose • Community
                </span>
              </div>
            </Link>
            <p className="text-[#484152] text-xs sm:text-sm leading-relaxed max-w-sm font-medium">
              Connecting sincere devotees with verified Vedic Purohits, Astrologers, and Numerology Masters worldwide with dignity and transparency.
            </p>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#DFD4BE] text-xs text-[#1D1823] font-bold shadow-xs hover:border-[#C85A32] transition">
                <span>Google Play</span>
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#DFD4BE] text-xs text-[#1D1823] font-bold shadow-xs hover:border-[#C85A32] transition">
                <span>App Store</span>
              </button>
            </div>
            <div className="text-xs text-[#9A3A17] font-semibold flex items-center gap-1.5 pt-2">
              <ShieldCheck className="w-4 h-4 text-[#C85A32]" />
              <span>100% Verified Purohits • Private Encrypted Video Sessions</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-bold text-[#1D1823] text-xs uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li><Link to="/" className="hover:text-[#C85A32] transition">Home</Link></li>
              <li><Link to="/#festivals" className="hover:text-[#C85A32] transition">2026 Festivals</Link></li>
              <li><Link to="/about" className="hover:text-[#C85A32] transition">About Us</Link></li>
              <li><Link to="/blog" className="hover:text-[#C85A32] transition">Blog & Articles</Link></li>
              <li><Link to="/contact" className="hover:text-[#C85A32] transition">Contact Us</Link></li>
              <li><Link to="/for-pujaris" className="hover:text-[#C85A32] transition">Join as Pujari</Link></li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="font-bold text-[#1D1823] text-xs uppercase tracking-wider mb-4">
              Sacred Services
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li><Link to="/pooja-services" className="hover:text-[#C85A32] transition">Book a Pooja</Link></li>
              <li><Link to="/consultations" className="hover:text-[#C85A32] transition">Live Consultations</Link></li>
              <li><Link to="/learn" className="hover:text-[#C85A32] transition">Learn Numerology</Link></li>
              <li><Link to="/horoscope" className="hover:text-[#C85A32] transition">Daily Horoscope</Link></li>
              <li><Link to="/pooja-services" className="hover:text-[#C85A32] transition">Festival Havans</Link></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="font-bold text-[#1D1823] text-xs uppercase tracking-wider mb-4">
              Newsletter
            </h4>
            <p className="text-xs text-[#484152] mb-3 font-medium">
              Subscribe to get sacred festival dates, muhurat alerts, and spiritual wisdom.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to DharmaConnect newsletter!'); }} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full px-3 py-2 bg-white border border-[#DFD4BE] rounded-xl text-[#1D1823] text-xs focus:outline-none focus:border-[#C85A32]"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-bold text-xs hover:from-[#B64A22] hover:to-[#9A3A17] transition shadow-xs"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#7E7688] gap-4 font-medium">
          <p>© {new Date().getFullYear()} DharmaConnect. All rights reserved. Pujaris • Purpose • Community.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-[#C85A32]">Privacy Policy</Link>
            <Link to="/about" className="hover:text-[#C85A32]">Terms & Conditions</Link>
            <Link to="/about" className="hover:text-[#C85A32]">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
