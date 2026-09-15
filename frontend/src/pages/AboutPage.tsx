import React from 'react';
import { Sparkles, ShieldCheck, Heart, Users, Globe, Award } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#070B18] text-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Banner (Matching UI Screen 14) */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
            About AstroSeva
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            Bridging Ancient Vedic Wisdom & <br />
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-100 bg-clip-text text-transparent">
              Modern Convenience
            </span>
          </h1>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            AstroSeva is dedicated to bringing authentic spiritual ceremonies, live consultations, and the sacred science of numerology to every household worldwide.
          </p>
        </div>

        {/* 4 Impact Statistics (Matching UI Screen 14) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div className="rounded-3xl p-8 bg-[#0E1428] border border-white/10 text-center">
            <span className="text-4xl font-black text-amber-400 block mb-1">10K+</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Verified Purohits</span>
          </div>
          <div className="rounded-3xl p-8 bg-[#0E1428] border border-white/10 text-center">
            <span className="text-4xl font-black text-white block mb-1">200K+</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Devotees Served</span>
          </div>
          <div className="rounded-3xl p-8 bg-[#0E1428] border border-amber-500/30 text-center">
            <span className="text-4xl font-black text-amber-400 block mb-1">50K+</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Pujas Performed</span>
          </div>
          <div className="rounded-3xl p-8 bg-[#0E1428] border border-white/10 text-center">
            <span className="text-4xl font-black text-white block mb-1">20+</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Countries</span>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="rounded-3xl p-8 bg-gradient-to-br from-[#181138] to-[#0D1226] border border-amber-500/20 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Our Sacred Mission</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              To democratize access to authentic Vedic rituals and spiritual guidance. We ensure every ritual is conducted with traditional integrity, pure samagri, and exact Sanskrit pronunciation by certified purohits from historical teerthas.
            </p>
          </div>

          <div className="rounded-3xl p-8 bg-gradient-to-br from-[#121832] to-[#0A0E1F] border border-purple-500/20 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 mb-4">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Our Global Vision</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              To be the world’s most trusted sanctuary for Astro-Tech, connecting seekers with certified scholars, transparent pricing, and instant cosmic clarity wherever they live.
            </p>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="rounded-3xl p-8 sm:p-12 bg-white/[0.02] border border-white/10 space-y-8">
          <h3 className="text-2xl font-extrabold text-white text-center">Why Devotees Choose AstroSeva</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-black flex items-center justify-center font-bold text-sm mx-auto sm:mx-0">
                1
              </div>
              <h4 className="font-bold text-white text-base">Uncompromising Purity</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Only certified purohits with deep lineage in Vedic traditions and strict credentials are onboarding on AstroSeva.
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-black flex items-center justify-center font-bold text-sm mx-auto sm:mx-0">
                2
              </div>
              <h4 className="font-bold text-white text-base">Complete Transparency</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Clear Dakshina rates, included samagri breakdown, and zero hidden charges at any stage of your worship.
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-black flex items-center justify-center font-bold text-sm mx-auto sm:mx-0">
                3
              </div>
              <h4 className="font-bold text-white text-base">Modern Digital Sanctity</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                High-definition live video feeds with personalized sankalpam, interactive chat, and encrypted privacy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
