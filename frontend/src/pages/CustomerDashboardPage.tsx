import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Flame, PhoneCall, FileText, BookOpen, Clock, CheckCircle2, User, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const CustomerDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'bookings' | 'consultations' | 'reports' | 'courses' | 'profile'>('bookings');

  const [bookings, setBookings] = useState<any[]>([]);
  const [consultations, setConsultations] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);

  // Profile Edit
  const [editFullName, setEditFullName] = useState(user?.fullName || '');
  const [editCity, setEditCity] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const [bRes, cRes, rRes, eRes]: any = await Promise.allSettled([
        api.get('/bookings/my-bookings'),
        api.get('/consultations/my-consultations'),
        api.get('/numerology/my-reports'),
        api.get('/courses/enrolled'),
      ]);

      if (bRes.status === 'fulfilled') setBookings(bRes.value?.data || []);
      if (cRes.status === 'fulfilled') setConsultations(cRes.value?.data || []);
      if (rRes.status === 'fulfilled') setReports(rRes.value?.data || []);
      if (eRes.status === 'fulfilled') setEnrolledCourses(eRes.value?.data || []);
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.patch('/users/me/profile', {
        fullName: editFullName,
        city: editCity,
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (e: any) {
      alert(e?.message || 'Failed to update profile');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header (Floating Card) */}
        <div className="rounded-3xl p-8 bg-gradient-to-r from-[#FAF1E3] via-white to-[#FDF4E3] border border-[#DFD4BE] shadow-floating-lg mb-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5 text-center sm:text-left">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#C85A32] to-[#E5A93C] flex items-center justify-center text-white font-extrabold text-2xl shadow-md">
              {user?.fullName ? user.fullName[0].toUpperCase() : 'U'}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D1823]">
                Welcome back, {user?.fullName || 'Devotee'} 👋
              </h1>
              <p className="text-xs text-[#C85A32] font-semibold mt-1">
                {user?.phone || user?.email} • Member since {new Date().getFullYear()}
              </p>
            </div>
          </div>
          <Link
            to="/pooja-services"
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-bold text-xs shadow-md shadow-terracotta-500/20 transition whitespace-nowrap"
          >
            + Book New Pooja
          </Link>
        </div>

        {/* 4 Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-white border border-[#DFD4BE] shadow-xs">
            <span className="text-xs text-[#7E7688] font-bold block mb-1">Poojas Booked</span>
            <span className="text-2xl font-black text-[#C85A32]">{bookings.length}</span>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#DFD4BE] shadow-xs">
            <span className="text-xs text-[#7E7688] font-bold block mb-1">Consultations</span>
            <span className="text-2xl font-black text-[#B06B1A]">{consultations.length}</span>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#DFD4BE] shadow-xs">
            <span className="text-xs text-[#7E7688] font-bold block mb-1">Numerology Reports</span>
            <span className="text-2xl font-black text-emerald-700">{reports.length}</span>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#DFD4BE] shadow-xs">
            <span className="text-xs text-[#7E7688] font-bold block mb-1">Enrolled Courses</span>
            <span className="text-2xl font-black text-[#1D1823]">{enrolledCourses.length}</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#DFD4BE] mb-8 gap-6 sm:gap-8 text-sm font-bold overflow-x-auto no-scrollbar">
          {[
            { id: 'bookings', label: `My Bookings (${bookings.length})` },
            { id: 'consultations', label: `Consultations (${consultations.length})` },
            { id: 'reports', label: `Numerology (${reports.length})` },
            { id: 'courses', label: `My Courses (${enrolledCourses.length})` },
            { id: 'profile', label: 'Profile Settings' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 transition whitespace-nowrap relative ${
                activeTab === tab.id
                  ? 'text-[#C85A32] border-b-2 border-[#C85A32]'
                  : 'text-[#7E7688] hover:text-[#1D1823]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Bookings */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-white border border-[#DFD4BE] space-y-3">
                <Flame className="w-10 h-10 text-[#C85A32] mx-auto opacity-40" />
                <p className="text-[#7E7688] text-sm font-medium">No poojas booked yet.</p>
                <Link to="/pooja-services" className="inline-block px-5 py-2 rounded-xl bg-[#C85A32] text-white font-bold text-xs">
                  Browse Sacred Poojas
                </Link>
              </div>
            ) : (
              bookings.map((b) => (
                <div key={b.id} className="card-floating p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs text-[#C85A32] font-bold block">Pooja #{b.id.substring(0, 8)}</span>
                    <h3 className="text-lg font-bold text-[#1D1823]">{b.pooja?.name || 'Vedic Ritual'}</h3>
                    <p className="text-xs text-[#484152] font-medium">
                      Scheduled on <strong className="text-[#1D1823]">{b.bookingDate}</strong> at <strong className="text-[#1D1823]">{b.bookingTime}</strong>
                    </p>
                    <p className="text-[11px] text-[#7E7688]">Purohit: {b.pujariName || 'Assigned Acharya'}</p>
                  </div>
                  <div className="flex items-center justify-between md:flex-col md:items-end gap-2">
                    <span className="text-lg font-black text-[#C85A32]">₹{b.amount}</span>
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      {b.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Consultations */}
        {activeTab === 'consultations' && (
          <div className="space-y-4">
            {consultations.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-white border border-[#DFD4BE] space-y-3">
                <PhoneCall className="w-10 h-10 text-[#C85A32] mx-auto opacity-40" />
                <p className="text-[#7E7688] text-sm font-medium">No live consultations booked yet.</p>
                <Link to="/consultations" className="inline-block px-5 py-2 rounded-xl bg-[#C85A32] text-white font-bold text-xs">
                  Connect with an Astrologer
                </Link>
              </div>
            ) : (
              consultations.map((c) => (
                <div key={c.id} className="card-floating p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs text-[#C85A32] font-bold block">{c.expert?.specialization || 'Vedic Consultation'}</span>
                    <h3 className="text-lg font-bold text-[#1D1823]">{c.expert?.fullName || 'Expert Astrologer'}</h3>
                    <p className="text-xs text-[#484152] font-medium">
                      Date: <strong className="text-[#1D1823]">{c.consultationDate}</strong> at <strong className="text-[#1D1823]">{c.consultationTime}</strong> ({c.durationMinutes} min)
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      {c.status}
                    </span>
                    <Link
                      to={`/consultations/room/${c.id}`}
                      className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-bold text-xs shadow hover:scale-105 transition"
                    >
                      Enter Video Room
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Reports */}
        {activeTab === 'reports' && (
          <div className="space-y-4">
            {reports.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-white border border-[#DFD4BE] space-y-3">
                <FileText className="w-10 h-10 text-[#C85A32] mx-auto opacity-40" />
                <p className="text-[#7E7688] text-sm font-medium">No saved numerology reports.</p>
                <Link to="/" className="inline-block px-5 py-2 rounded-xl bg-[#C85A32] text-white font-bold text-xs">
                  Calculate Free on Homepage
                </Link>
              </div>
            ) : (
              reports.map((rep) => (
                <div key={rep.id} className="card-floating p-5 rounded-2xl flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-[#1D1823]">{rep.fullName}</h4>
                    <p className="text-xs text-[#7E7688] font-medium">DOB: {rep.dateOfBirth} • Life Path {rep.lifePathNumber} • Destiny {rep.destinyNumber}</p>
                  </div>
                  <span className="text-xs text-[#C85A32] font-bold">View Insights →</span>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 4: Courses */}
        {activeTab === 'courses' && (
          <div className="space-y-4">
            {enrolledCourses.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-white border border-[#DFD4BE] space-y-3">
                <BookOpen className="w-10 h-10 text-[#C85A32] mx-auto opacity-40" />
                <p className="text-[#7E7688] text-sm font-medium">You haven't enrolled in any courses yet.</p>
                <Link to="/learn" className="inline-block px-5 py-2 rounded-xl bg-[#C85A32] text-white font-bold text-xs">
                  Explore Masterclasses
                </Link>
              </div>
            ) : (
              enrolledCourses.map((e) => (
                <div key={e.id} className="card-floating p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-[#1D1823]">{e.course?.title}</h4>
                    <p className="text-xs text-[#7E7688] font-medium">{e.course?.lessonsCount} lessons • Progress: {e.progressPercentage}%</p>
                  </div>
                  <Link to="/learn" className="px-5 py-2 rounded-xl bg-[#FAF8F3] hover:bg-[#F5F0E6] text-xs text-[#C85A32] font-bold border border-[#DFD4BE]">
                    Continue Lesson
                  </Link>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 5: Profile Settings */}
        {activeTab === 'profile' && (
          <div className="max-w-xl card-floating rounded-3xl p-8">
            <h3 className="text-lg font-bold text-[#1D1823] mb-4">Edit Sacred Profile</h3>
            {savedSuccess && (
              <div className="p-3 mb-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                Profile updated successfully!
              </div>
            )}
            <form onSubmit={handleUpdateProfile} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#1D1823] mb-1 font-bold">Full Name</label>
                <input
                  type="text"
                  value={editFullName}
                  onChange={(e) => setEditFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] focus:outline-none focus:border-[#C85A32]"
                />
              </div>
              <div>
                <label className="block text-[#1D1823] mb-1 font-bold">City</label>
                <input
                  type="text"
                  placeholder="e.g. Delhi"
                  value={editCity}
                  onChange={(e) => setEditCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] focus:outline-none focus:border-[#C85A32]"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-bold"
              >
                Save Changes
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
