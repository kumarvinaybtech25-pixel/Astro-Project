import React, { useState, useEffect } from 'react';
import {
  Calendar,
  DollarSign,
  Users,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Award,
  ChevronRight,
  Sparkles,
  MapPin,
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const PujariDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'earnings'>('overview');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res: any = await api.get('/pujaris/dashboard');
      setDashboardData(res?.data || res);
    } catch (e) {
      // Fallback preview
      setDashboardData({
        pujariName: user?.fullName || 'Pandit Rajesh Ji',
        metrics: {
          todaysBookings: 12,
          pendingRequests: 3,
          todaysEarnings: 18750,
          totalEarnings: 425680,
        },
        upcomingBookings: [
          {
            id: 'b-1',
            time: '09:00 AM',
            poojaName: 'Ganesha Puja',
            clientName: 'Rahul Verma',
            location: 'Vasant Kunj, Delhi',
            amount: 1499,
            status: 'Confirmed',
          },
          {
            id: 'b-2',
            time: '11:30 AM',
            poojaName: 'Navagraha Shanti Puja',
            clientName: 'Priya Sharma',
            location: 'Indiranagar, Bengaluru (Online)',
            amount: 2499,
            status: 'Confirmed',
          },
          {
            id: 'b-3',
            time: '04:00 PM',
            poojaName: 'Satyanarayan Katha',
            clientName: 'Anil Gupta',
            location: 'Juhu, Mumbai',
            amount: 2199,
            status: 'Confirmed',
          },
        ],
        earningsOverview: [
          { date: '10 May', amount: 8500 },
          { date: '11 May', amount: 14200 },
          { date: '12 May', amount: 12000 },
          { date: '13 May', amount: 18750 },
        ],
      });
    } finally {
      setLoading(false);
    }
  };

  const metrics = dashboardData?.metrics || {
    todaysBookings: 12,
    pendingRequests: 3,
    todaysEarnings: 18750,
    totalEarnings: 425680,
  };

  return (
    <div className="min-h-screen bg-[#070B18] text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header (Matching UI Screen 7) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
              Welcome back, {dashboardData?.pujariName || 'Pandit Rajesh Ji'} 🙏
            </h1>
            <p className="text-xs text-amber-300 font-medium mt-1">
              Verified Acharya • Kashi Vishwanath Parampara
            </p>
          </div>
          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-amber-400" />
            <span>Today, 23 May 2026</span>
          </div>
        </div>

        {/* 4 Metric Cards (Matching UI Screen 7) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="rounded-2xl p-6 bg-[#0E1428] border border-white/10 shadow-lg">
            <span className="text-xs text-gray-400 font-semibold block mb-2">Today's Bookings</span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-black text-white">{metrics.todaysBookings}</span>
              <span className="text-xs text-emerald-400 font-semibold">Live schedule</span>
            </div>
          </div>

          <div className="rounded-2xl p-6 bg-[#0E1428] border border-white/10 shadow-lg">
            <span className="text-xs text-gray-400 font-semibold block mb-2">Pending Requests</span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-black text-amber-400">{metrics.pendingRequests}</span>
              <span className="text-xs text-amber-300 font-semibold">Action needed</span>
            </div>
          </div>

          <div className="rounded-2xl p-6 bg-[#0E1428] border border-amber-500/30 shadow-lg">
            <span className="text-xs text-gray-400 font-semibold block mb-2">Today's Earnings</span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-black text-amber-400">₹{metrics.todaysEarnings?.toLocaleString()}</span>
              <span className="text-xs text-emerald-400 font-semibold">+18% vs avg</span>
            </div>
          </div>

          <div className="rounded-2xl p-6 bg-[#0E1428] border border-white/10 shadow-lg">
            <span className="text-xs text-gray-400 font-semibold block mb-2">Total Earnings</span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-black text-white">₹{metrics.totalEarnings?.toLocaleString()}</span>
              <span className="text-xs text-gray-400 font-semibold">Direct Payout</span>
            </div>
          </div>
        </div>

        {/* Two-Column Layout (Matching UI Screen 7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Upcoming Bookings */}
          <div className="lg:col-span-7 rounded-3xl p-6 bg-[#0E1428] border border-white/10 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Upcoming Bookings</h3>
                <p className="text-xs text-gray-400">Ceremonies scheduled for today</p>
              </div>
              <button
                onClick={() => alert('Viewing full calendar')}
                className="text-xs text-amber-400 font-bold hover:underline"
              >
                View All
              </button>
            </div>

            <div className="space-y-3">
              {dashboardData?.upcomingBookings?.map((booking: any) => (
                <div
                  key={booking.id}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-amber-400/40 transition"
                >
                  <div className="flex items-start gap-4">
                    <div className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center shrink-0">
                      <Clock className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                      <span className="text-xs font-bold text-amber-300 block whitespace-nowrap">{booking.time}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">{booking.poojaName}</h4>
                      <p className="text-xs text-gray-300">Devotee: {booking.clientName}</p>
                      <span className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-amber-400" /> {booking.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0">
                    <span className="font-black text-amber-400 text-sm">₹{booking.amount}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Earnings Overview Chart & Actions */}
          <div className="lg:col-span-5 rounded-3xl p-6 bg-[#0E1428] border border-white/10 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Earnings Overview</h3>
                <p className="text-xs text-gray-400">Weekly ritual distribution</p>
              </div>
              <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> +24%
              </span>
            </div>

            {/* Visual Bar Chart */}
            <div className="space-y-3 pt-2">
              {[
                { date: '10 May', amount: 8500, max: 20000 },
                { date: '11 May', amount: 14200, max: 20000 },
                { date: '12 May', amount: 12000, max: 20000 },
                { date: '13 May (Today)', amount: 18750, max: 20000 },
              ].map((item) => (
                <div key={item.date} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-300 font-medium">{item.date}</span>
                    <span className="text-amber-400 font-bold">₹{item.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-300"
                      style={{ width: `${(item.amount / item.max) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Payout Information */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-xs">
              <span className="font-bold text-white block">Next Scheduled Payout</span>
              <p className="text-gray-400">
                ₹18,750 will be deposited to your verified HDFC Bank Account ending in •••• 4281 on Monday.
              </p>
              <button
                onClick={() => alert('Payout history downloaded')}
                className="text-amber-400 hover:underline font-semibold block pt-1"
              >
                View Payout Receipts →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
