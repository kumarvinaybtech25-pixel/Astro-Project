import React from 'react';
import { Sparkles, ShieldCheck, Heart, Users, Globe, Award } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Banner */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#DFD4BE] text-[#C85A32] text-xs font-bold shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            About DharmaConnect
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#1D1823] leading-tight">
            Bridging Ancient Vedic Wisdom & <br />
            <span className="bg-gradient-to-r from-[#C85A32] via-[#B64A22] to-[#D48B28] bg-clip-text text-transparent">
              Modern Digital Sanctity
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#484152] leading-relaxed font-medium">
            DharmaConnect is dedicated to bringing authentic spiritual ceremonies, live consultations, and the sacred science of numerology to every household worldwide.
          </p>
        </div>

        {/* 4 Impact Statistics (Floating Cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div className="card-floating rounded-3xl p-8 text-center">
            <span className="text-4xl font-black text-[#C85A32] block mb-1">10K+</span>
            <span className="text-xs text-[#7E7688] uppercase tracking-wider font-bold">Verified Purohits</span>
          </div>
          <div className="card-floating rounded-3xl p-8 text-center">
            <span className="text-4xl font-black text-[#1D1823] block mb-1">200K+</span>
            <span className="text-xs text-[#7E7688] uppercase tracking-wider font-bold">Devotees Served</span>
          </div>
          <div className="card-floating rounded-3xl p-8 text-center">
            <span className="text-4xl font-black text-[#C85A32] block mb-1">50K+</span>
            <span className="text-xs text-[#7E7688] uppercase tracking-wider font-bold">Pujas Performed</span>
          </div>
          <div className="card-floating rounded-3xl p-8 text-center">
            <span className="text-4xl font-black text-[#1D1823] block mb-1">20+</span>
            <span className="text-xs text-[#7E7688] uppercase tracking-wider font-bold">Countries</span>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="card-floating rounded-3xl p-8 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#F9ECE5] text-[#C85A32] border border-[#F3D5C7] flex items-center justify-center mb-4">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-[#1D1823]">Our Sacred Mission</h3>
            <p className="text-sm text-[#484152] leading-relaxed font-medium">
              To democratize access to authentic Vedic rituals and spiritual guidance. We ensure every ritual is conducted with traditional integrity, pure samagri, and exact Sanskrit pronunciation by certified purohits from historical teerthas.
            </p>
          </div>

          <div className="card-floating rounded-3xl p-8 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FDF1D5] text-[#D48B28] border border-[#FAE1A7] flex items-center justify-center mb-4">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-[#1D1823]">Our Global Vision</h3>
            <p className="text-sm text-[#484152] leading-relaxed font-medium">
              To be the world’s most trusted sanctuary for Astro-Tech, connecting seekers with certified scholars, transparent pricing, and instant cosmic clarity wherever they live.
            </p>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="card-floating rounded-3xl p-8 sm:p-12 space-y-8">
          <h3 className="text-2xl font-extrabold text-[#1D1823] text-center">Why Devotees Choose DharmaConnect</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#C85A32] text-white flex items-center justify-center font-bold text-sm mx-auto sm:mx-0 shadow-xs">
                1
              </div>
              <h4 className="font-bold text-[#1D1823] text-base">Uncompromising Purity</h4>
              <p className="text-xs text-[#484152] leading-relaxed font-medium">
                Only certified purohits with deep lineage in Vedic traditions and strict credentials are onboarding on DharmaConnect.
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#C85A32] text-white flex items-center justify-center font-bold text-sm mx-auto sm:mx-0 shadow-xs">
                2
              </div>
              <h4 className="font-bold text-[#1D1823] text-base">Complete Transparency</h4>
              <p className="text-xs text-[#484152] leading-relaxed font-medium">
                Clear Dakshina rates, included samagri breakdown, and zero hidden charges at any stage of your worship.
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#C85A32] text-white flex items-center justify-center font-bold text-sm mx-auto sm:mx-0 shadow-xs">
                3
              </div>
              <h4 className="font-bold text-[#1D1823] text-base">Modern Digital Sanctity</h4>
              <p className="text-xs text-[#484152] leading-relaxed font-medium">
                High-definition live video feeds with personalized sankalpam, interactive chat, and encrypted privacy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
