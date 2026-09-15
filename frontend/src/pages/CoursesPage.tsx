import React, { useState, useEffect } from 'react';
import { BookOpen, Star, Clock, Award, Users, CheckCircle2, ChevronRight, Video, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from '../components/auth/AuthModal';

export const CoursesPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLevel, setSelectedLevel] = useState('All Courses');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);

  const levels = ['All Courses', 'Beginner', 'Intermediate', 'Advanced', 'Certification'];

  useEffect(() => {
    fetchCourses();
  }, [selectedLevel]);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res: any = await api.get('/courses', {
        params: { level: selectedLevel !== 'All Courses' ? selectedLevel : undefined },
      });
      setCourses(res?.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId: string) => {
    if (!isAuthenticated) {
      setIsAuthOpen(true);
      return;
    }

    try {
      await api.post(`/courses/${courseId}/enroll`, {});
      setEnrolledCourses((prev) => [...prev, courseId]);
      alert('Successfully enrolled in sacred masterclass! Access your course from My Account.');
    } catch (e: any) {
      alert(e?.message || 'Enrollment error');
    }
  };

  return (
    <div className="min-h-screen bg-[#070B18] text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Webinar Banner (Matching UI Screen 5) */}
        <div className="mb-8 p-6 rounded-3xl bg-gradient-to-r from-[#2A164D] via-[#161B3B] to-[#10142A] border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-2 max-w-xl">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-extrabold uppercase tracking-wider border border-amber-500/30">
              Live Webinar This Sunday
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Topic: Power of Numbers in Daily Life
            </h2>
            <p className="text-xs text-gray-300">
              Hosted by Pandit Rajesh Ji • 11:00 AM IST • Decode personal year vibrations and practical remedies.
            </p>
          </div>
          <button
            onClick={() => alert('Registered for Sunday Live Webinar!')}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black font-extrabold text-xs shadow-lg shadow-amber-500/20 transition hover:scale-105 whitespace-nowrap"
          >
            Register Free
          </button>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-white">Learn Numerology (Courses)</h1>
          <p className="text-xs text-gray-400 mt-1">Master the sacred science of numbers from beginner fundamentals to predictive mastery</p>
        </div>

        {/* Level Filters (Matching UI Screen 5) */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {levels.map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition whitespace-nowrap ${
                selectedLevel === lvl
                  ? 'bg-amber-400 text-black shadow-md shadow-amber-500/20'
                  : 'bg-[#12182D] text-gray-300 border border-white/10 hover:border-amber-400/40'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        {loading ? (
          <div className="py-20 text-center text-amber-400 animate-pulse">
            Loading courses...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {courses.map((course) => {
              const isEnrolled = enrolledCourses.includes(course.id);
              return (
                <div
                  key={course.id}
                  className="rounded-3xl p-6 bg-[#0E1428] border border-amber-500/20 hover:border-amber-400/50 shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 font-bold border border-amber-500/20">
                        {course.level}
                      </span>
                      <span className="flex items-center text-amber-400 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" />
                        {course.rating} ({course.studentsCount} students)
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
                      <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                        {course.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-white/10 text-xs text-gray-300">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-gray-400">
                          <BookOpen className="w-3.5 h-3.5 text-amber-400" /> Lessons
                        </span>
                        <span className="font-semibold text-white">{course.lessonsCount} lessons</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-gray-400">
                          <Clock className="w-3.5 h-3.5 text-amber-400" /> Duration
                        </span>
                        <span className="font-semibold text-white">{course.durationHours} hours</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-gray-400">
                          <Award className="w-3.5 h-3.5 text-amber-400" /> Certificate
                        </span>
                        <span className="text-emerald-400 font-semibold">Verified Diploma</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 mt-6 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400 block">Course Tuition</span>
                      <span className="text-xl font-black text-amber-400">₹{course.price}</span>
                    </div>

                    <button
                      onClick={() => handleEnroll(course.id)}
                      disabled={isEnrolled}
                      className={`px-6 py-2.5 rounded-xl font-bold text-xs transition ${
                        isEnrolled
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-gradient-to-r from-amber-400 to-amber-500 text-black hover:from-amber-500 hover:to-amber-600 shadow-md'
                      }`}
                    >
                      {isEnrolled ? 'Enrolled ✓' : 'Enroll Now'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 4 Bottom Value Badges (Matching UI Screen 5) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl bg-white/[0.02] border border-white/10 text-center">
          <div>
            <Clock className="w-8 h-8 text-amber-400 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-white">Learn at Your Pace</h4>
            <p className="text-[11px] text-gray-400 mt-0.5">Lifetime video access to lessons</p>
          </div>
          <div>
            <Award className="w-8 h-8 text-amber-400 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-white">Certificates</h4>
            <p className="text-[11px] text-gray-400 mt-0.5">Accredited upon course completion</p>
          </div>
          <div>
            <Users className="w-8 h-8 text-amber-400 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-white">Expert Instructors</h4>
            <p className="text-[11px] text-gray-400 mt-0.5">Learn from top numerologists</p>
          </div>
          <div>
            <Sparkles className="w-8 h-8 text-amber-400 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-white">Community Access</h4>
            <p className="text-[11px] text-gray-400 mt-0.5">Join devotee spiritual network</p>
          </div>
        </div>
      </div>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};
