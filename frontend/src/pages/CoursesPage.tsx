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
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Webinar Banner in Warm Sand / Terracotta Card */}
        <div className="mb-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#FAF1E3] via-white to-[#FDF4E3] border border-[#DFD4BE] shadow-floating flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="px-3 py-1 rounded-full bg-[#F9ECE5] text-[#C85A32] text-[11px] font-extrabold uppercase tracking-wider border border-[#F3D5C7]">
              Live Webinar This Sunday
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#1D1823]">
              Topic: Power of Numbers in Daily Life
            </h2>
            <p className="text-xs text-[#484152] font-medium">
              Hosted by Pandit Rajesh Ji • 11:00 AM IST • Decode personal year vibrations and practical remedies.
            </p>
          </div>
          <button
            onClick={() => alert('Registered for Sunday Live Webinar!')}
            className="px-8 py-3 rounded-2xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-xs shadow-md shadow-terracotta-500/20 transition hover:scale-105 whitespace-nowrap"
          >
            Register Free
          </button>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1D1823] tracking-tight">
            Learn Numerology (Masterclasses)
          </h1>
          <p className="text-xs sm:text-sm text-[#484152] mt-1.5 font-medium">
            Master the sacred science of numbers from beginner fundamentals to predictive mastery
          </p>
        </div>

        {/* Level Filters */}
        <div className="flex gap-2.5 overflow-x-auto pb-4 mb-8 no-scrollbar touch-pan-x">
          {levels.map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
                selectedLevel === lvl
                  ? 'bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white shadow-md shadow-terracotta-500/20 scale-105'
                  : 'bg-white text-[#484152] border border-[#DFD4BE] hover:border-[#C85A32] hover:text-[#C85A32] shadow-xs'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        {loading ? (
          <div className="py-20 text-center text-[#C85A32] font-bold animate-pulse">
            Loading masterclasses...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {courses.map((course) => {
              const isEnrolled = enrolledCourses.includes(course.id);
              return (
                <div
                  key={course.id}
                  className="card-floating rounded-3xl p-6 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F9ECE5] text-[#C85A32] font-bold border border-[#F3D5C7]">
                        {course.level}
                      </span>
                      <span className="flex items-center text-[#D48B28] font-bold">
                        <Star className="w-3.5 h-3.5 fill-[#D48B28] mr-1" />
                        {course.rating} ({course.studentsCount} students)
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-[#1D1823] mb-2">{course.title}</h3>
                      <p className="text-xs text-[#484152] leading-relaxed line-clamp-3 font-medium">
                        {course.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-[#F0E8D8] text-xs text-[#484152]">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-[#7E7688]">
                          <BookOpen className="w-3.5 h-3.5 text-[#C85A32]" /> Lessons
                        </span>
                        <span className="font-bold text-[#1D1823]">{course.lessonsCount} lessons</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-[#7E7688]">
                          <Clock className="w-3.5 h-3.5 text-[#C85A32]" /> Duration
                        </span>
                        <span className="font-bold text-[#1D1823]">{course.durationHours} hours</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-[#7E7688]">
                          <Award className="w-3.5 h-3.5 text-[#C85A32]" /> Certificate
                        </span>
                        <span className="text-emerald-700 font-bold">Verified Diploma</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#F0E8D8] mt-6 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-[#7E7688] block font-semibold">Course Tuition</span>
                      <span className="text-xl font-black text-[#C85A32]">₹{course.price}</span>
                    </div>

                    <button
                      onClick={() => handleEnroll(course.id)}
                      disabled={isEnrolled}
                      className={`px-6 py-2.5 rounded-xl font-extrabold text-xs transition ${
                        isEnrolled
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white hover:from-[#B64A22] hover:to-[#9A3A17] shadow-md shadow-terracotta-500/20'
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

        {/* 4 Bottom Value Badges (Floating Card) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl bg-white border border-[#DFD4BE] shadow-xs text-center">
          <div>
            <Clock className="w-8 h-8 text-[#C85A32] mx-auto mb-2" />
            <h4 className="font-bold text-sm text-[#1D1823]">Learn at Your Pace</h4>
            <p className="text-[11px] text-[#7E7688] mt-0.5 font-medium">Lifetime video access to lessons</p>
          </div>
          <div>
            <Award className="w-8 h-8 text-[#D48B28] mx-auto mb-2" />
            <h4 className="font-bold text-sm text-[#1D1823]">Certificates</h4>
            <p className="text-[11px] text-[#7E7688] mt-0.5 font-medium">Accredited upon course completion</p>
          </div>
          <div>
            <Users className="w-8 h-8 text-[#C85A32] mx-auto mb-2" />
            <h4 className="font-bold text-sm text-[#1D1823]">Expert Instructors</h4>
            <p className="text-[11px] text-[#7E7688] mt-0.5 font-medium">Learn from top numerologists</p>
          </div>
          <div>
            <Sparkles className="w-8 h-8 text-[#D48B28] mx-auto mb-2" />
            <h4 className="font-bold text-sm text-[#1D1823]">Community Access</h4>
            <p className="text-[11px] text-[#7E7688] mt-0.5 font-medium">Join devotee spiritual network</p>
          </div>
        </div>
      </div>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};
