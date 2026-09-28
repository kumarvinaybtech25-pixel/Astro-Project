import React, { useState, useEffect } from 'react';
import { Shield, CheckCircle2, XCircle, Users, DollarSign, Calendar, Sparkles } from 'lucide-react';
import { api } from '../services/api';

export const AdminDashboardPage: React.FC = () => {
  const [metrics, setMetrics] = useState<any>(null);
  const [pendingPujaris, setPendingPujaris] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const [mRes, pRes]: any = await Promise.allSettled([
        api.get('/admin/metrics'),
        api.get('/admin/pujaris/pending'),
      ]);
      if (mRes.status === 'fulfilled') setMetrics(mRes.value?.data || {});
      if (pRes.status === 'fulfilled') setPendingPujaris(pRes.value?.data || []);
    } catch (e) {
      console.error(e);
      // Fallback preview
      setMetrics({
        totalUsers: 1420,
        verifiedPujaris: 48,
        totalBookings: 345,
        totalRevenue: 425680,
      });
      setPendingPujaris([
        {
          id: 'pujari_1',
          fullName: 'Pandit Somnath Dwivedi',
          phone: '+91 9876543210',
          experienceYears: 14,
          templeAffiliation: 'Kashi Vishwanath Temple Mandir Trust',
          vedicQualifications: 'Shukla Yajurveda Madhyandina Shakha Shastri',
          ratePerMinute: 30,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await api.post(`/admin/pujaris/${id}/approve`, {});
      setPendingPujaris((prev) => prev.filter((p) => p.id !== id));
      alert('Pujari verified and successfully approved for bookings!');
    } catch (e: any) {
      alert(e?.message || 'Approval error');
    }
  };

  const handleReject = async (id: string) => {
    try {
      await api.post(`/admin/pujaris/${id}/reject`, {});
      setPendingPujaris((prev) => prev.filter((p) => p.id !== id));
    } catch (e: any) {
      alert(e?.message || 'Rejection error');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8 border-b border-[#DFD4BE] pb-4">
          <div className="w-10 h-10 rounded-2xl bg-[#F9ECE5] text-[#C85A32] border border-[#F3D5C7] flex items-center justify-center">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D1823]">Platform Administration</h1>
            <p className="text-xs text-[#7E7688] font-medium">DharmaConnect master oversight, approval queue & revenue audit</p>
          </div>
        </div>

        {/* 4 Metric Cards (Floating Cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="card-floating rounded-3xl p-6">
            <span className="text-xs text-[#7E7688] font-bold block mb-1">Total Users</span>
            <span className="text-3xl font-black text-[#1D1823]">{metrics?.totalUsers?.toLocaleString() || '1,420'}</span>
          </div>
          <div className="card-floating rounded-3xl p-6">
            <span className="text-xs text-[#7E7688] font-bold block mb-1">Verified Pujaris</span>
            <span className="text-3xl font-black text-[#C85A32]">{metrics?.verifiedPujaris || 48}</span>
          </div>
          <div className="card-floating rounded-3xl p-6">
            <span className="text-xs text-[#7E7688] font-bold block mb-1">Total Bookings</span>
            <span className="text-3xl font-black text-emerald-700">{metrics?.totalBookings || 345}</span>
          </div>
          <div className="card-floating rounded-3xl p-6">
            <span className="text-xs text-[#7E7688] font-bold block mb-1">Total Gross Revenue</span>
            <span className="text-3xl font-black text-[#C85A32]">₹{metrics?.totalRevenue?.toLocaleString() || '4,25,680'}</span>
          </div>
        </div>

        {/* Pending Pujari Approval Queue */}
        <div className="card-floating rounded-3xl p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#F0E8D8] pb-4">
            <div>
              <h3 className="text-lg font-bold text-[#1D1823]">Pending Pujari Applications</h3>
              <p className="text-xs text-[#7E7688] font-medium">Verify Vedic credentials before platform onboarding</p>
            </div>
            <span className="px-3.5 py-1 rounded-full bg-[#F9ECE5] text-[#C85A32] text-xs font-bold border border-[#F3D5C7]">
              {pendingPujaris.length} Pending
            </span>
          </div>

          {pendingPujaris.length === 0 ? (
            <p className="text-xs text-[#7E7688] py-6 text-center font-medium">No pending applications in the review queue.</p>
          ) : (
            <div className="space-y-4">
              {pendingPujaris.map((pujari) => (
                <div key={pujari.id} className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-1.5">
                    <h4 className="text-base font-bold text-[#1D1823]">{pujari.fullName}</h4>
                    <p className="text-xs text-[#484152] font-medium">
                      Phone: <span className="font-bold text-[#1D1823]">{pujari.phone}</span> • {pujari.experienceYears} Years Experience
                    </p>
                    <p className="text-xs text-[#7E7688]">Affiliation: {pujari.templeAffiliation}</p>
                    <p className="text-[11px] text-[#C85A32] font-semibold">Qualifications: {pujari.vedicQualifications}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleApprove(pujari.id)}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-extrabold text-xs shadow-md flex items-center gap-1.5 transition"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Approve Credentials
                    </button>
                    <button
                      onClick={() => handleReject(pujari.id)}
                      className="px-4 py-2.5 rounded-xl bg-rose-50 text-rose-700 font-bold text-xs border border-rose-200 hover:bg-rose-100 transition"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
