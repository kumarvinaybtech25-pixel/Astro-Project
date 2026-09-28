import React, { useState, useEffect } from 'react';
import { Calendar, Clock, DollarSign, Users, TrendingUp, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { api } from '../services/api';

export const PujariDashboardPage: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPujariDashboard();
  }, []);

  const fetchPujariDashboard = async () => {
    try {
      const res: any = await api.get('/pujaris/dashboard');
      setDashboardData(res?.data || res);
    } catch (e) {
      console.error(e);
      // Fallback preview
      setDashboardData({
        pujariName: 'Pandit Rajesh Shastri',
        metrics: {
          todaysBookings: 12,
          pendingRequests: 3,
          todaysEarnings: 18750,
          totalEarnings: 425600,
        },
        upcomingBookings: [
          {
            id: '1',
            clientName: 'Suresh Raina',
            poojaName: 'Ganesha Puja & Havan',
            time: '10:00 AM',
            location: 'Sector 42, Gurugram (Home)',
            amount: 2100,
            status: 'CONFIRMED',
          },
          {
            id: '2',
            clientName: 'Sunita Sharma',
            poojaName: 'Navagraha Shanti',
            time: '01:30 PM',
            location: 'Online Livestream Room #204',
            amount: 3500,
            status: 'CONFIRMED',
          },
          {
            id: '3',
            clientName: 'Amitabh Sen',
            poojaName: 'Maha Rudrabhishek',
            time: '05:00 PM',
            location: 'Varanasi Ghat & Mandir Live',
            amount: 4999,
            status: 'PENDING_CONFIRMATION',
          },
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
    totalEarnings: 425600,
  };

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D1823] flex items-center gap-2">
              Welcome back, {dashboardData?.pujariName || 'Pandit Rajesh Ji'} 🙏
            </h1>
            <p className="text-xs text-[#C85A32] font-bold mt-1">
              Verified Acharya • Kashi Vishwanath Parampara
            </p>
          </div>
          <div className="px-4 py-2 rounded-xl bg-white border border-[#DFD4BE] text-xs text-[#7E7688] font-bold flex items-center gap-2 shadow-xs">
            <Calendar className="w-4 h-4 text-[#C85A32]" />
            <span>Today, {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          </div>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="card-floating rounded-3xl p-6">
            <span className="text-xs text-[#7E7688] font-bold block mb-2">Today's Bookings</span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-black text-[#1D1823]">{metrics.todaysBookings}</span>
              <span className="text-xs text-emerald-700 font-bold">Live schedule</span>
            </div>
          </div>

          <div className="card-floating rounded-3xl p-6">
            <span className="text-xs text-[#7E7688] font-bold block mb-2">Pending Requests</span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-black text-[#C85A32]">{metrics.pendingRequests}</span>
              <span className="text-xs text-[#9A3A17] font-bold">Action needed</span>
            </div>
          </div>

          <div className="card-floating rounded-3xl p-6">
            <span className="text-xs text-[#7E7688] font-bold block mb-2">Today's Earnings</span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-black text-[#C85A32]">₹{metrics.todaysEarnings?.toLocaleString()}</span>
              <span className="text-xs text-emerald-700 font-bold">+18% vs avg</span>
            </div>
          </div>

          <div className="card-floating rounded-3xl p-6">
            <span className="text-xs text-[#7E7688] font-bold block mb-2">Total Earnings</span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-black text-[#1D1823]">₹{metrics.totalEarnings?.toLocaleString()}</span>
              <span className="text-xs text-[#7E7688] font-bold">Direct Payout</span>
            </div>
          </div>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Upcoming Bookings */}
          <div className="lg:col-span-7 card-floating rounded-3xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-[#F0E8D8] pb-4">
              <div>
                <h3 className="text-lg font-bold text-[#1D1823]">Upcoming Bookings</h3>
                <p className="text-xs text-[#7E7688] font-medium">Ceremonies scheduled for today</p>
              </div>
              <button
                onClick={() => alert('Viewing full calendar')}
                className="text-xs text-[#C85A32] font-bold hover:underline"
              >
                View All
              </button>
            </div>

            <div className="space-y-3">
              {dashboardData?.upcomingBookings?.map((booking: any) => (
                <div
                  key={booking.id}
                  className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="px-3 py-2 rounded-xl bg-[#F9ECE5] border border-[#F3D5C7] text-center shrink-0">
                      <Clock className="w-4 h-4 text-[#C85A32] mx-auto mb-1" />
                      <span className="text-xs font-bold text-[#C85A32] block whitespace-nowrap">{booking.time}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1D1823] text-sm">{booking.poojaName}</h4>
                      <p className="text-xs text-[#484152] font-medium">Devotee: {booking.clientName}</p>
                      <span className="text-[11px] text-[#7E7688] flex items-center gap-1 mt-0.5 font-medium">
                        <MapPin className="w-3 h-3 text-[#C85A32]" /> {booking.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0">
                    <span className="font-black text-[#C85A32] text-sm">₹{booking.amount}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Earnings Overview Chart & Actions */}
          <div className="lg:col-span-5 card-floating rounded-3xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-[#F0E8D8] pb-4">
              <div>
                <h3 className="text-lg font-bold text-[#1D1823]">Earnings Overview</h3>
                <p className="text-xs text-[#7E7688] font-medium">Weekly ritual distribution</p>
              </div>
              <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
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
                    <span className="text-[#484152] font-semibold">{item.date}</span>
                    <span className="text-[#C85A32] font-bold">₹{item.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#FAF8F3] overflow-hidden border border-[#DFD4BE]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#C85A32] to-[#E5A93C]"
                      style={{ width: `${(item.amount / item.max) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Payout Information */}
            <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] space-y-2 text-xs">
              <span className="font-bold text-[#1D1823] block">Next Scheduled Payout</span>
              <p className="text-[#484152] font-medium">
                ₹18,750 will be deposited to your verified HDFC Bank Account ending in •••• 4281 on Monday.
              </p>
              <button
                onClick={() => alert('Payout history downloaded')}
                className="text-[#C85A32] hover:underline font-bold block pt-1"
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
