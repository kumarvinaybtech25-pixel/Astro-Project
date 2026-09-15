import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  PhoneCall,
  Flame,
  FileText,
  BookOpen,
  User,
  Clock,
  CheckCircle2,
  ExternalLink,
  Edit2,
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const CustomerDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [activeTab, setActiveTab] = useState<'bookings' | 'consultations' | 'reports' | 'courses' | 'profile'>('bookings');
  const [bookings, setBookings] = useState<any[]>([]);
  const [consultations, setConsultations] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Profile Edit State
  const [editFullName, setEditFullName] = useState(user?.fullName || '');
  const [editCity, setEditCity] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
      return;
    }
    fetchDashboardData();
  }, [isAuthenticated]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [bkRes, consRes, repRes, crsRes] = await Promise.allSettled([
        api.get('/bookings/my'),
        api.get('/consultations/my'),
        api.get('/numerology/history'),
        api.get('/courses/my/enrolled'),
      ]);

      if (bkRes.status === 'fulfilled') setBookings((bkRes.value as any)?.data || []);
      if (consRes.status === 'fulfilled') setConsultations((consRes.value as any)?.data || []);
      if (repRes.status === 'fulfilled') setReports((repRes.value as any)?.data || []);
      if (crsRes.status === 'fulfilled') setEnrolledCourses((crsRes.value as any)?.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put('/users/me', {
        fullName: editFullName,
        city: editCity,
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (e) {
      alert('Failed to update profile');
    }
  };

  return (
    <div className="min-h-screen bg-[#070B18] text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="rounded-3xl p-8 bg-gradient-to-r from-[#181138] via-[#101732] to-[#0A0E21] border border-amber-500/20 shadow-xl mb-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5 text-center sm:text-left">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-black font-extrabold text-2xl shadow-lg">
              {user?.fullName ? user.fullName[0].toUpperCase() : 'U'}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                Welcome back, {user?.fullName || 'Devotee'} 👋
              </h1>
              <p className="text-xs text-amber-300/90 mt-1">
                {user?.phone || user?.email} • Member since {new Date().getFullYear()}
              </p>
            </div>
          </div>
          <Link
            to="/pooja-services"
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black font-bold text-xs shadow-md transition whitespace-nowrap"
          >
            + Book New Pooja
          </Link>
        </div>

        {/* 4 Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-[#0E1428] border border-white/10">
            <span className="text-xs text-gray-400 font-semibold block mb-1">Poojas Booked</span>
            <span className="text-2xl font-black text-amber-400">{bookings.length}</span>
          </div>
          <div className="p-5 rounded-2xl bg-[#0E1428] border border-white/10">
            <span className="text-xs text-gray-400 font-semibold block mb-1">Consultations</span>
            <span className="text-2xl font-black text-purple-300">{consultations.length}</span>
          </div>
          <div className="p-5 rounded-2xl bg-[#0E1428] border border-white/10">
            <span className="text-xs text-gray-400 font-semibold block mb-1">Numerology Reports</span>
            <span className="text-2xl font-black text-emerald-400">{reports.length}</span>
          </div>
          <div className="p-5 rounded-2xl bg-[#0E1428] border border-white/10">
            <span className="text-xs text-gray-400 font-semibold block mb-1">Enrolled Courses</span>
            <span className="text-2xl font-black text-white">{enrolledCourses.length}</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10 mb-8 gap-8 text-sm font-semibold overflow-x-auto no-scrollbar">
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
                  ? 'text-amber-400 border-b-2 border-amber-400'
                  : 'text-gray-400 hover:text-gray-200'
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
              <div className="p-12 text-center rounded-3xl bg-white/[0.02] border border-white/10 space-y-3">
                <Flame className="w-10 h-10 text-amber-400 mx-auto opacity-40" />
                <p className="text-gray-400 text-sm">No poojas booked yet.</p>
                <Link to="/pooja-services" className="inline-block px-5 py-2 rounded-xl bg-amber-400 text-black font-bold text-xs">
                  Browse Sacred Poojas
                </Link>
              </div>
            ) : (
              bookings.map((b) => (
                <div key={b.id} className="p-6 rounded-2xl bg-[#0E1428] border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs text-amber-300 font-bold block">Pooja #{b.id.substring(0, 8)}</span>
                    <h3 className="text-lg font-bold text-white">{b.pooja?.name || 'Vedic Ritual'}</h3>
                    <p className="text-xs text-gray-300">
                      Scheduled on <strong className="text-white">{b.bookingDate}</strong> at <strong className="text-white">{b.bookingTime}</strong>
                    </p>
                    <p className="text-[11px] text-gray-400">Purohit: {b.pujariName || 'Assigned Acharya'}</p>
                  </div>
                  <div className="flex items-center justify-between md:flex-col md:items-end gap-2">
                    <span className="text-lg font-black text-amber-400">₹{b.amount}</span>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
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
              <div className="p-12 text-center rounded-3xl bg-white/[0.02] border border-white/10 space-y-3">
                <PhoneCall className="w-10 h-10 text-purple-400 mx-auto opacity-40" />
                <p className="text-gray-400 text-sm">No live consultations booked yet.</p>
                <Link to="/consultations" className="inline-block px-5 py-2 rounded-xl bg-amber-400 text-black font-bold text-xs">
                  Connect with an Astrologer
                </Link>
              </div>
            ) : (
              consultations.map((c) => (
                <div key={c.id} className="p-6 rounded-2xl bg-[#0E1428] border border-purple-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs text-purple-300 font-bold block">{c.expert?.specialization || 'Vedic Consultation'}</span>
                    <h3 className="text-lg font-bold text-white">{c.expert?.fullName || 'Expert Astrologer'}</h3>
                    <p className="text-xs text-gray-300">
                      Date: <strong className="text-white">{c.consultationDate}</strong> at <strong className="text-white">{c.consultationTime}</strong> ({c.durationMinutes} min)
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                      {c.status}
                    </span>
                    <Link
                      to={`/consultations/room/${c.id}`}
                      className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold text-xs shadow hover:scale-105 transition"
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
              <div className="p-12 text-center rounded-3xl bg-white/[0.02] border border-white/10 space-y-3">
                <FileText className="w-10 h-10 text-amber-400 mx-auto opacity-40" />
                <p className="text-gray-400 text-sm">No saved numerology reports.</p>
                <Link to="/" className="inline-block px-5 py-2 rounded-xl bg-amber-400 text-black font-bold text-xs">
                  Calculate Free on Homepage
                </Link>
              </div>
            ) : (
              reports.map((rep) => (
                <div key={rep.id} className="p-5 rounded-2xl bg-[#0E1428] border border-white/10 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white">{rep.fullName}</h4>
                    <p className="text-xs text-gray-400">DOB: {rep.dateOfBirth} • Life Path {rep.lifePathNumber} • Destiny {rep.destinyNumber}</p>
                  </div>
                  <span className="text-xs text-amber-400 font-semibold">View Insights →</span>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 4: Courses */}
        {activeTab === 'courses' && (
          <div className="space-y-4">
            {enrolledCourses.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-white/[0.02] border border-white/10 space-y-3">
                <BookOpen className="w-10 h-10 text-amber-400 mx-auto opacity-40" />
                <p className="text-gray-400 text-sm">You haven't enrolled in any courses yet.</p>
                <Link to="/learn" className="inline-block px-5 py-2 rounded-xl bg-amber-400 text-black font-bold text-xs">
                  Explore Masterclasses
                </Link>
              </div>
            ) : (
              enrolledCourses.map((e) => (
                <div key={e.id} className="p-6 rounded-2xl bg-[#0E1428] border border-white/10 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white">{e.course?.title}</h4>
                    <p className="text-xs text-gray-400">{e.course?.lessonsCount} lessons • Progress: {e.progressPercentage}%</p>
                  </div>
                  <Link to="/learn" className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-amber-300 font-bold">
                    Continue Lesson
                  </Link>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 5: Profile Settings */}
        {activeTab === 'profile' && (
          <div className="max-w-xl rounded-3xl p-8 bg-[#0E1428] border border-white/10">
            <h3 className="text-lg font-bold text-white mb-4">Edit Sacred Profile</h3>
            {savedSuccess && (
              <div className="p-3 mb-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs">
                Profile updated successfully!
              </div>
            )}
            <form onSubmit={handleUpdateProfile} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={editFullName}
                  onChange={(e) => setEditFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/15 text-white"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1">City</label>
                <input
                  type="text"
                  placeholder="e.g. Delhi"
                  value={editCity}
                  onChange={(e) => setEditCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/15 text-white"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold"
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
