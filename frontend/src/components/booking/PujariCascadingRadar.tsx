import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  Clock,
  PhoneCall,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Calendar,
  MapPin,
  Flame,
  ArrowRight,
  Headphones,
  Users,
  Building,
  Check,
  Send,
  Zap,
} from 'lucide-react';
import { api } from '../../services/api';

export interface PujariCascadingRadarProps {
  bookingId: string;
  poojaName: string;
  poojaPrice: number;
  scheduledDate: string;
  scheduledTime: string;
  devoteeName: string;
  preferredPujariName: string;
  paymentDetails: {
    orderId: string;
    paymentId: string;
    paymentMethod: string;
    timestamp: string;
  };
}

export const PujariCascadingRadar: React.FC<PujariCascadingRadarProps> = ({
  bookingId,
  poojaName,
  poojaPrice,
  scheduledDate,
  scheduledTime,
  devoteeName,
  preferredPujariName,
  paymentDetails,
}) => {
  // Stages: 1 = Preferred (20 Min), 2 = Parallel Broadcast (30 Min), 3 = VIP Concierge (15 Min), 4 = Confirmed, 5 = Hold Released
  const [stage, setStage] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(20 * 60); // 20:00 min
  const [assignedPandit, setAssignedPandit] = useState<any>(null);
  const [resolutionChoice, setResolutionChoice] = useState<string | null>(null);

  // Geo-matched Pandits for Stage 2
  const geoMatchedPandits = [
    {
      id: 'p1',
      name: 'Acharya Devrat Tripathi',
      distance: '4.2 km',
      rating: 4.9,
      pujasCount: 340,
      tradition: 'Vedic Smartha • Kashi Gurukul',
      status: 'Pinging on WhatsApp & App...',
      avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 'p2',
      name: 'Pandit Anand Shastri',
      distance: '6.1 km',
      rating: 5.0,
      pujasCount: 520,
      tradition: 'Rigveda Acharya • Haridwar Ashram',
      status: 'Reviewing Muhurat Slot...',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 'p3',
      name: 'Pandit Mukund Mishra',
      distance: '7.8 km',
      rating: 4.8,
      pujasCount: 195,
      tradition: 'Shukla Yajurveda • Varanasi',
      status: 'Delivered (Awaiting Response)...',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    },
  ];

  // Countdown timer effect
  useEffect(() => {
    if (stage === 4 || stage === 5) return;

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          // Automatic escalation on timeout
          if (stage === 1) {
            handleAdvanceToStage2();
            return 30 * 60;
          } else if (stage === 2) {
            handleAdvanceToStage3();
            return 15 * 60;
          } else if (stage === 3) {
            handleAdvanceToStage5();
            return 0;
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [stage]);

  const formatTimer = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Stage Transitions
  const handleAdvanceToStage2 = async () => {
    setStage(2);
    setSecondsRemaining(30 * 60); // 30 mins
    try {
      await api.post(`/bookings/${bookingId}/dispatch-status`, {
        status: 'ReassignmentBroadcast',
      });
    } catch (e) {
      console.log('Dispatch update simulated');
    }
  };

  const handleAdvanceToStage3 = async () => {
    setStage(3);
    setSecondsRemaining(15 * 60); // 15 mins
    try {
      await api.post(`/bookings/${bookingId}/dispatch-status`, {
        status: 'ConciergeEscalation',
      });
    } catch (e) {
      console.log('Dispatch update simulated');
    }
  };

  const handleAdvanceToStage5 = async () => {
    setStage(5);
    try {
      await api.post(`/bookings/${bookingId}/dispatch-status`, {
        status: 'HoldReleased',
      });
    } catch (e) {
      console.log('Dispatch update simulated');
    }
  };

  const handleConfirmPujari = async (pujariData: any) => {
    setAssignedPandit(pujariData);
    setStage(4);
    try {
      await api.post(`/bookings/${bookingId}/dispatch-status`, {
        status: 'Confirmed',
        pujariName: pujariData.name,
      });
    } catch (e) {
      console.log('Confirmed update simulated');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Escrow Pre-Authorization Banner */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-[#FAF1E3] via-white to-[#FDF4E3] border border-[#DFD4BE] shadow-floating flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 text-center sm:text-left">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0 shadow-xs">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <span className="font-extrabold text-sm text-[#1D1823]">
                Dakshina Authorized & Held Securely
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black">
                ₹{poojaPrice} In Escrow
              </span>
            </div>
            <p className="text-xs text-[#7E7688] font-medium mt-0.5">
              Ref: <span className="font-mono text-[#C85A32] font-bold">{paymentDetails.paymentId}</span> • Zero deductions until Purohit confirmation
            </p>
          </div>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-white border border-[#DFD4BE] text-xs font-bold text-[#484152] flex items-center gap-2 shadow-xs">
          <Clock className="w-3.5 h-3.5 text-[#C85A32]" />
          <span>{scheduledDate} at {scheduledTime}</span>
        </div>
      </div>

      {/* 3-Ring Cascading Progress Stepper */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white border border-[#DFD4BE] shadow-xs">
        <div className="flex items-center justify-between text-xs font-bold text-[#7E7688] mb-3">
          <span className="uppercase tracking-wider text-[11px] text-[#C85A32] font-black">
            Smart Cascading Reassignment SLA
          </span>
          <span className="text-[11px]">
            {stage === 4 ? '🎉 Locked' : stage === 5 ? 'Resolution Desk' : `Timer: ${formatTimer(secondsRemaining)}`}
          </span>
        </div>

        {/* 3 Stage Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Stage 1 */}
          <div
            className={`p-3 rounded-2xl border transition-all ${
              stage === 1
                ? 'bg-[#F9ECE5] border-[#C85A32] shadow-xs'
                : stage > 1
                ? 'bg-[#FAF8F3] border-[#DFD4BE] opacity-60'
                : 'bg-white border-[#DFD4BE]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-[#C85A32]">Tier 1 (0–20 Min)</span>
              {stage > 1 ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <span className="w-2 h-2 rounded-full bg-[#C85A32] animate-ping" />
              )}
            </div>
            <h5 className="font-bold text-xs text-[#1D1823] mt-1">Preferred Pandit</h5>
            <p className="text-[11px] text-[#7E7688]">{preferredPujariName}</p>
          </div>

          {/* Stage 2 */}
          <div
            className={`p-3 rounded-2xl border transition-all ${
              stage === 2
                ? 'bg-[#F9ECE5] border-[#C85A32] shadow-xs'
                : stage > 2
                ? 'bg-[#FAF8F3] border-[#DFD4BE] opacity-60'
                : 'bg-white border-[#DFD4BE]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-[#E5A93C]">Tier 2 (0–30 Min)</span>
              {stage > 2 ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : stage === 2 ? (
                <span className="w-2 h-2 rounded-full bg-[#E5A93C] animate-ping" />
              ) : (
                <span className="text-[10px] text-[#7E7688]">Standby</span>
              )}
            </div>
            <h5 className="font-bold text-xs text-[#1D1823] mt-1">Top 3 Geo-Matched</h5>
            <p className="text-[11px] text-[#7E7688]">Parallel Broadcast (15 km)</p>
          </div>

          {/* Stage 3 */}
          <div
            className={`p-3 rounded-2xl border transition-all ${
              stage === 3
                ? 'bg-[#F9ECE5] border-[#C85A32] shadow-xs'
                : stage > 3
                ? 'bg-[#FAF8F3] border-[#DFD4BE] opacity-60'
                : 'bg-white border-[#DFD4BE]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-purple-600">Tier 3 (0–15 Min)</span>
              {stage > 3 ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : stage === 3 ? (
                <span className="w-2 h-2 rounded-full bg-purple-600 animate-ping" />
              ) : (
                <span className="text-[10px] text-[#7E7688]">Standby</span>
              )}
            </div>
            <h5 className="font-bold text-xs text-[#1D1823] mt-1">VIP Concierge Desk</h5>
            <p className="text-[11px] text-[#7E7688]">Temple Trust Network Call</p>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* STAGE 1: PREFERRED PANDIT (0–20 MIN) */}
      {/* ============================================================== */}
      {stage === 1 && (
        <div className="card-floating rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F0E8D8] pb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F9ECE5] text-[#C85A32] text-xs font-bold border border-[#F3D5C7] mb-2">
                <Zap className="w-3.5 h-3.5" /> Tier 1 Priority Ring (0–20 Min Window)
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#1D1823]">
                Waiting for {preferredPujariName} to Confirm
              </h3>
              <p className="text-xs text-[#484152] font-medium mt-1">
                Your chosen Acharya has been prioritized with tri-channel alerts (App Push, WhatsApp & Voice Call).
              </p>
            </div>

            {/* Countdown Badge */}
            <div className="px-5 py-3 rounded-2xl bg-[#FAF1E3] border border-[#DFD4BE] text-center shrink-0">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#7E7688] block">
                Time Remaining
              </span>
              <span className="text-2xl font-black font-mono text-[#C85A32]">
                {formatTimer(secondsRemaining)}
              </span>
            </div>
          </div>

          {/* Preferred Pandit Live Card */}
          <div className="p-5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <img
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=300&q=80"
                alt={preferredPujariName}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-[#DFD4BE] shadow-sm"
              />
              <div>
                <h4 className="font-extrabold text-base text-[#1D1823]">{preferredPujariName}</h4>
                <p className="text-xs text-[#C85A32] font-bold">Acharya • Kashi Vishwanath Parampara</p>
                <p className="text-[11px] text-[#7E7688]">Sanskrit, Hindi • Verified Rigveda Purohit</p>
              </div>
            </div>

            {/* Live Dispatch Multi-Channel Checklist */}
            <div className="space-y-1.5 text-xs font-semibold text-[#484152] w-full md:w-auto">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>App Push Notification: <strong>Delivered</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>WhatsApp Business Interactive: <strong>Awaiting 1-Click Tap</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#D48B28] shrink-0" />
                <span>Automated IVR Call: <strong>Queued if unread in 2 min</strong></span>
              </div>
            </div>
          </div>

          {/* Test / Simulation Action Bar */}
          <div className="pt-4 border-t border-[#F0E8D8] space-y-2">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#7E7688] block">
              ⚡ Live Platform Simulator (Test Workflow)
            </span>
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() =>
                  handleConfirmPujari({
                    name: preferredPujariName,
                    role: 'Preferred Acharya',
                    tradition: 'Kashi Vishwanath Parampara',
                    phone: '+91 98765 43210',
                    avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=300&q=80',
                  })
                }
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition cursor-pointer"
              >
                ✓ Simulate: Preferred Pandit Accepts
              </button>
              <button
                onClick={handleAdvanceToStage2}
                className="px-4 py-2 rounded-xl bg-[#FAF8F3] hover:bg-[#F5F0E6] text-[#C85A32] border border-[#DFD4BE] font-bold text-xs transition cursor-pointer"
              >
                ⏭ Simulate: Pandit Unavailable (Advance to 30-Min Broadcast)
              </button>
              <button
                onClick={() => setSecondsRemaining(5)}
                className="px-3 py-2 rounded-xl bg-[#FAF8F3] hover:bg-[#F5F0E6] text-[#7E7688] border border-[#DFD4BE] text-xs font-semibold"
              >
                Fast-Forward Timer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* STAGE 2: TOP 3 GEO-MATCHED PARALLEL BROADCAST (0–30 MIN) */}
      {/* ============================================================== */}
      {stage === 2 && (
        <div className="card-floating rounded-3xl p-6 sm:p-8 space-y-6 animate-in slide-in-from-right duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F0E8D8] pb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200 mb-2">
                <Users className="w-3.5 h-3.5" /> Tier 2 Parallel Broadcast (0–30 Min Window)
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#1D1823]">
                Broadcasting to Top 3 Verified Purohits in Your Locality
              </h3>
              <p className="text-xs text-[#484152] font-medium mt-1">
                Preferred pandit is engaged in an active havan. Your booking is now dispatched in parallel. First pandit to accept confirms your slot!
              </p>
            </div>

            {/* Countdown Badge */}
            <div className="px-5 py-3 rounded-2xl bg-[#FAF1E3] border border-[#DFD4BE] text-center shrink-0">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#7E7688] block">
                Broadcast SLA
              </span>
              <span className="text-2xl font-black font-mono text-[#C85A32]">
                {formatTimer(secondsRemaining)}
              </span>
            </div>
          </div>

          {/* 3 Matched Pandits Radar Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {geoMatchedPandits.map((pandit, idx) => (
              <div
                key={pandit.id}
                className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] space-y-3 relative hover:border-[#C85A32] transition group"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={pandit.avatar}
                    alt={pandit.name}
                    className="w-12 h-12 rounded-xl object-cover border border-[#DFD4BE]"
                  />
                  <div>
                    <h5 className="font-bold text-xs text-[#1D1823] group-hover:text-[#C85A32] transition">
                      {pandit.name}
                    </h5>
                    <span className="text-[10px] text-emerald-700 font-extrabold flex items-center gap-1">
                      ★ {pandit.rating} ({pandit.pujasCount} Pujas)
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-[#484152] space-y-1 font-medium">
                  <div className="flex justify-between">
                    <span className="text-[#7E7688]">Distance:</span>
                    <span className="font-bold text-[#1D1823]">{pandit.distance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7E7688]">Tradition:</span>
                    <span className="truncate max-w-[130px] font-bold text-[#1D1823]">{pandit.tradition}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#DFD4BE] flex items-center justify-between text-[10px]">
                  <span className="text-[#C85A32] font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C85A32] animate-ping" />
                    {pandit.status}
                  </span>
                </div>

                <button
                  onClick={() =>
                    handleConfirmPujari({
                      name: pandit.name,
                      role: 'Verified Local Acharya',
                      tradition: pandit.tradition,
                      phone: '+91 94150 11223',
                      avatar: pandit.avatar,
                    })
                  }
                  className="w-full mt-2 py-1.5 rounded-lg bg-[#C85A32] hover:bg-[#B64A22] text-white font-bold text-[11px] shadow-xs transition cursor-pointer"
                >
                  ⚡ Simulate: {pandit.name.split(' ')[0]} Accepts
                </button>
              </div>
            ))}
          </div>

          {/* Test / Simulation Bar */}
          <div className="pt-4 border-t border-[#F0E8D8] flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-[#7E7688] font-medium">
              If all 3 decline within 30 min, system automatically triggers the VIP Concierge Desk.
            </span>
            <button
              onClick={handleAdvanceToStage3}
              className="px-4 py-2 rounded-xl bg-[#FAF8F3] hover:bg-[#F5F0E6] text-[#C85A32] border border-[#DFD4BE] font-bold transition cursor-pointer"
            >
              ⏭ Simulate: Escalate to 15-Min VIP Concierge Desk
            </button>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* STAGE 3: VIP CONCIERGE DESK & OFFLINE TEMPLE NETWORK (0–15 MIN) */}
      {/* ============================================================== */}
      {stage === 3 && (
        <div className="card-floating rounded-3xl p-6 sm:p-8 space-y-6 animate-in slide-in-from-right duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F0E8D8] pb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-purple-800 text-xs font-bold border border-purple-200 mb-2">
                <Headphones className="w-3.5 h-3.5" /> Tier 3 VIP Concierge Escalation (0–15 Min Window)
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#1D1823]">
                DharmaConnect Operations Desk Calling Temple Trusts
              </h3>
              <p className="text-xs text-[#484152] font-medium mt-1">
                Our ritual coordinator is directly ringing verified Kashi Vishwanath & Haridwar ashram partners to lock your exact muhurat.
              </p>
            </div>

            <div className="px-5 py-3 rounded-2xl bg-[#FAF1E3] border border-[#DFD4BE] text-center shrink-0">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#7E7688] block">
                Concierge SLA
              </span>
              <span className="text-2xl font-black font-mono text-[#C85A32]">
                {formatTimer(secondsRemaining)}
              </span>
            </div>
          </div>

          {/* Concierge Desk Active Card */}
          <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-lg">
                <Building className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-[#1D1823]">
                  Temple Trust Offline Network Dispatch
                </h4>
                <p className="text-xs text-[#7E7688]">
                  Officer in Charge: <strong>Aditi Sharma (Chief Ritual Coordinator)</strong>
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#DFD4BE] text-xs text-[#484152] space-y-2">
              <div className="flex items-center gap-2 text-purple-700 font-bold">
                <span className="w-2 h-2 rounded-full bg-purple-600 animate-ping" />
                <span>Calling Temple Trust Head Acharya in Haridwar & Varanasi...</span>
              </div>
              <p className="text-[11px] text-[#7E7688] leading-relaxed">
                If an authorized temple pandit is secured, your booking is confirmed at zero extra cost. If unresolved in 15 minutes, your funds hold is immediately released with 1-click options.
              </p>
            </div>
          </div>

          {/* Simulation Action Bar */}
          <div className="pt-4 border-t border-[#F0E8D8] flex flex-wrap gap-3">
            <button
              onClick={() =>
                handleConfirmPujari({
                  name: 'Acharya Somnath Shastri (Temple Trust)',
                  role: 'Senior Kashi Vishwanath Purohit',
                  tradition: 'Dashnami Sanyasi Tradition • Kashi',
                  phone: '+91 98110 99887',
                  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
                })
              }
              className="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-xs transition cursor-pointer"
            >
              ✓ Simulate: Temple Desk Confirms Acharya Somnath
            </button>
            <button
              onClick={handleAdvanceToStage5}
              className="px-4 py-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 font-bold text-xs hover:bg-rose-100 transition cursor-pointer"
            >
              ⏭ Simulate: 15-Min Expiry (Release Pre-Hold & Open Switchboard)
            </button>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* STAGE 4: PUJA CONFIRMED & PUROHIT LOCKED */}
      {/* ============================================================== */}
      {stage === 4 && (
        <div className="card-floating rounded-3xl p-6 sm:p-8 space-y-6 text-center animate-in zoom-in-95 duration-300">
          <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-wider">
              Sacred Appointment Confirmed
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#1D1823]">
              Your Purohit Has Been Confirmed!
            </h3>
            <p className="text-xs text-emerald-800 font-bold">
              Har Har Mahadev! Payment of ₹{poojaPrice} has been successfully settled.
            </p>
          </div>

          {/* Confirmed Purohit Profile Card */}
          <div className="max-w-md mx-auto p-5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] text-left space-y-3">
            <div className="flex items-center gap-4">
              <img
                src={assignedPandit?.avatar || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=300&q=80'}
                alt={assignedPandit?.name}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-[#DFD4BE]"
              />
              <div>
                <span className="text-[10px] uppercase font-bold text-[#C85A32]">Assigned Purohit</span>
                <h4 className="font-extrabold text-base text-[#1D1823]">{assignedPandit?.name}</h4>
                <p className="text-xs text-[#7E7688] font-medium">{assignedPandit?.tradition}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#DFD4BE] space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#7E7688]">Ceremony:</span>
                <span className="font-bold text-[#1D1823]">{poojaName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7E7688]">Date & Time:</span>
                <span className="font-bold text-[#C85A32]">{scheduledDate} at {scheduledTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7E7688]">Devotee:</span>
                <span className="font-bold text-[#1D1823]">{devoteeName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7E7688]">Direct Contact:</span>
                <span className="font-mono font-bold text-[#1D1823]">{assignedPandit?.phone || '+91 98765 43210'}</span>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <a
                href={`tel:${assignedPandit?.phone || '+919876543210'}`}
                className="flex-1 py-2 rounded-xl bg-white border border-[#DFD4BE] text-xs font-bold text-[#1D1823] hover:border-[#C85A32] flex items-center justify-center gap-1.5"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#C85A32]" />
                Call Pandit Ji
              </a>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="flex justify-center gap-4 pt-4">
            <Link
              to="/account"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-extrabold text-xs shadow-md shadow-terracotta-500/20"
            >
              View in My Bookings
            </Link>
            <Link
              to="/"
              className="px-6 py-3 rounded-xl bg-[#FAF8F3] text-[#1D1823] font-bold text-xs border border-[#DFD4BE] hover:bg-[#F5F0E6] transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* STAGE 5: HOLD RELEASED & DEVOTEE RESOLUTION SWITCHBOARD */}
      {/* ============================================================== */}
      {stage === 5 && (
        <div className="card-floating rounded-3xl p-6 sm:p-8 space-y-6 animate-in zoom-in-95 duration-300">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-full bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-[#1D1823]">
              Pre-Authorization Hold Safely Released
            </h3>
            <p className="text-xs text-[#484152] max-w-lg mx-auto font-medium">
              Due to heavy peak festival muhurats, no verified Acharya was available at your exact requested slot. <strong>Zero money has been deducted from your account.</strong>
            </p>
          </div>

          {resolutionChoice ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h4 className="font-extrabold text-base text-emerald-900">
                Resolution Selected: {resolutionChoice}
              </h4>
              <p className="text-xs text-emerald-800 font-medium">
                Our support desk has confirmed your request. An SMS & Email confirmation with your transaction statement has been dispatched.
              </p>
              <Link
                to="/"
                className="inline-block mt-3 px-6 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold"
              >
                Return to Home
              </Link>
            </div>
          ) : (
            /* 3 No-Penalty Resolution Options */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Option 1: Instant 100% Refund */}
              <div className="p-5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
                    <RotateCcw className="w-5 h-5" />
                  </div>
                  <h4 className="font-extrabold text-sm text-[#1D1823]">1-Click Instant Refund</h4>
                  <p className="text-xs text-[#484152] font-medium leading-relaxed">
                    Instantly void the pre-authorization hold. 100% of ₹{poojaPrice} returns to your original payment method immediately.
                  </p>
                </div>
                <button
                  onClick={() => setResolutionChoice('Instant 100% Void/Refund Completed')}
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs transition cursor-pointer"
                >
                  Void Hold & Refund (₹{poojaPrice})
                </button>
              </div>

              {/* Option 2: Reschedule to Next Auspicious Muhurat */}
              <div className="p-5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 text-[#C85A32] flex items-center justify-center">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-extrabold text-sm text-[#1D1823]">Next Auspicious Muhurat</h4>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-black">+₹200 Credit</span>
                  </div>
                  <p className="text-xs text-[#484152] font-medium leading-relaxed">
                    Shift to next available shubh muhurat (e.g. tomorrow 10:00 AM) and receive ₹200 wallet credit for your patience.
                  </p>
                </div>
                <button
                  onClick={() => setResolutionChoice('Rescheduled to Next Shubh Muhurat (+₹200 Bonus Credited)')}
                  className="w-full py-2.5 rounded-xl bg-[#C85A32] hover:bg-[#B64A22] text-white font-bold text-xs shadow-xs transition cursor-pointer"
                >
                  Reschedule + Get ₹200 Credit
                </button>
              </div>

              {/* Option 3: Switch to Live Stream Sanctum Temple Puja */}
              <div className="p-5 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                    <Flame className="w-5 h-5" />
                  </div>
                  <h4 className="font-extrabold text-sm text-[#1D1823]">Live Temple Sanctum Havan</h4>
                  <p className="text-xs text-[#484152] font-medium leading-relaxed">
                    Convert to a live streamed puja conducted inside the Kashi Vishwanath / Ujjain temple sanctum with your name & gotra chanted.
                  </p>
                </div>
                <button
                  onClick={() => setResolutionChoice('Converted to Kashi Vishwanath Sanctum Live Stream Puja')}
                  className="w-full py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-xs transition cursor-pointer"
                >
                  Switch to Temple Sanctum
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
