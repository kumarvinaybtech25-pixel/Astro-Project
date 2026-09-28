import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, LogOut, Calendar, Menu, X, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { AuthModal } from '../auth/AuthModal';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Pooja Services', path: '/pooja-services' },
    { label: 'Consultations', path: '/consultations' },
    { label: 'Learn Numerology', path: '/learn' },
    { label: 'Daily Horoscope', path: '/horoscope' },
    { label: 'For Pujaris', path: '/for-pujaris' },
    { label: 'About Us', path: '/about' },
  ];

  const isPujari = user?.roles?.includes('PUJARI');
  const isAdmin = user?.roles?.includes('ADMIN');

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#E3D9C5] bg-[#F5F0E6]/95 backdrop-blur-md shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo with uploaded DharmaConnect Emblem (shrink-0 to prevent overlap) */}
          <Link to="/" className="flex items-center gap-3 group shrink-0 select-none">
            <img
              src="/logo.png"
              alt="DharmaConnect Logo"
              className="w-10 sm:w-11 h-10 sm:h-11 object-contain group-hover:scale-105 transition"
            />
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-[#1D1823] whitespace-nowrap">
                Dharma<span className="text-[#C85A32]">Connect</span>
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-wider text-[#7E7688] font-bold whitespace-nowrap -mt-0.5">
                Pujaris • Purpose • Community
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (spaced and prevents wrapping) */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-bold whitespace-nowrap">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`transition py-1 px-1 rounded-lg ${
                    isActive
                      ? 'text-[#C85A32] font-black'
                      : 'text-[#484152] hover:text-[#C85A32]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
            <div className="px-3 py-1 rounded-full bg-white border border-[#DFD4BE] text-xs text-[#9A3A17] font-bold flex items-center gap-1 shadow-xs">
              <span>🇮🇳</span>
              <span>₹ INR</span>
            </div>

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#FAF8F3] border border-[#DFD4BE] transition text-sm font-bold text-[#1D1823] shadow-xs"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#C85A32] to-[#E5A93C] flex items-center justify-center text-white font-bold text-xs">
                    {user?.fullName ? user.fullName[0].toUpperCase() : 'U'}
                  </div>
                  <span className="max-w-[110px] truncate">
                    {user?.fullName || user?.phone || user?.email || 'My Account'}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-[#E3D9C5] shadow-xl py-2 z-50 text-sm">
                    <div className="px-4 py-2 border-b border-[#F0E8D8] text-xs text-[#7E7688]">
                      Signed in as
                      <div className="font-bold text-[#1D1823] truncate">{user?.email || user?.phone}</div>
                      <div className="mt-1 inline-block px-2 py-0.5 rounded bg-[#F9ECE5] text-[#C85A32] text-[10px] font-bold">
                        {user?.roles?.[0] || 'CUSTOMER'}
                      </div>
                    </div>

                    <Link
                      to="/account"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 hover:bg-[#FAF8F3] text-[#484152] hover:text-[#C85A32] transition"
                    >
                      <User className="w-4 h-4 text-[#C85A32]" />
                      Customer Dashboard
                    </Link>

                    {isPujari && (
                      <Link
                        to="/pujari/dashboard"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 hover:bg-[#FAF8F3] text-[#484152] hover:text-[#C85A32] transition"
                      >
                        <Calendar className="w-4 h-4 text-[#E5A93C]" />
                        Pujari Portal
                      </Link>
                    )}

                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 hover:bg-[#FAF8F3] text-[#484152] hover:text-[#C85A32] transition"
                      >
                        <Shield className="w-4 h-4 text-purple-600" />
                        Admin Dashboard
                      </Link>
                    )}

                    <div className="border-t border-[#F0E8D8] my-1" />
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        logout();
                      }}
                      className="w-full text-left flex items-center gap-2.5 px-4 py-2 hover:bg-rose-50 text-rose-600 transition text-xs font-semibold"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setIsAuthOpen(true)}
                  className="px-3.5 py-2 rounded-xl text-xs xl:text-sm font-bold text-[#484152] hover:text-[#C85A32] transition"
                >
                  Login
                </button>
                <button
                  onClick={() => setIsAuthOpen(true)}
                  className="px-4.5 py-2.5 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-xs xl:text-sm shadow-md shadow-terracotta-500/20 transition hover:scale-105 whitespace-nowrap"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#484152] hover:text-[#C85A32] bg-white border border-[#DFD4BE]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E3D9C5] bg-[#FAF8F3] px-4 py-6 space-y-4 shadow-lg">
            <nav className="flex flex-col space-y-3 text-base font-bold">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[#484152] hover:text-[#C85A32] py-1 transition"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="pt-4 border-t border-[#DFD4BE] flex flex-col gap-3">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/account"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2.5 px-4 rounded-xl bg-white border border-[#DFD4BE] text-center font-bold text-[#1D1823]"
                  >
                    My Account ({user?.fullName || 'User'})
                  </Link>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-rose-50 text-rose-600 text-center text-sm font-bold border border-rose-200"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsAuthOpen(true);
                  }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-bold shadow-md"
                >
                  Login / Sign Up
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Auth Modal */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
};
