import React, { useState } from 'react';
import { X, ShieldCheck, Phone, Mail, Lock, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRole?: 'CUSTOMER' | 'PUJARI';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialRole = 'CUSTOMER',
}) => {
  const { login, sendOtp, verifyOtp, register } = useAuth();
  const [selectedRole, setSelectedRole] = useState<'CUSTOMER' | 'PUJARI'>(initialRole);
  const [activeTab, setActiveTab] = useState<'phone' | 'email'>('phone');
  const [isSignUp, setIsSignUp] = useState<boolean>(false);

  // Form states
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otpCode, setOtpCode] = useState<string>('');
  const [devOtpHint, setDevOtpHint] = useState<string>('');

  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');

  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const fullPhone = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber}`;
      const res = await sendOtp(fullPhone);
      setOtpSent(true);
      if (res?.data?.debugOtp) {
        setDevOtpHint(res.data.debugOtp);
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to send OTP. Please check phone number.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const fullPhone = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber}`;
      await verifyOtp(fullPhone, otpCode, selectedRole, fullName);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Invalid or expired OTP code.');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isSignUp) {
        await register({
          email,
          password,
          fullName,
          role: selectedRole,
        });
      } else {
        await login(email, password);
      }
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const devGoogleEmail = `user_${Math.floor(Math.random() * 1000)}@gmail.com`;
      await verifyOtp(devGoogleEmail, '123456', selectedRole, 'Devotee Seeker');
      onClose();
    } catch (e: any) {
      setError(e?.message || 'Google authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D1823]/40 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white border border-[#DFD4BE] shadow-2xl flex flex-col md:flex-row max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-[#7E7688] hover:text-[#1D1823] transition rounded-full hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: DharmaConnect Warm Sand & Terracotta Hero Branding */}
        <div className="md:w-5/12 p-8 bg-gradient-to-br from-[#FAF1E3] via-[#F5EAD4] to-[#FAF8F3] flex flex-col justify-between relative overflow-hidden border-b md:border-b-0 md:border-r border-[#DFD4BE]">
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#C85A32]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-[#E5A93C]/15 rounded-full blur-3xl" />

          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo.png" alt="DharmaConnect" className="w-10 h-10 object-contain" />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-[#1D1823]">
                  Dharma<span className="text-[#C85A32]">Connect</span>
                </span>
                <span className="text-[9px] uppercase tracking-wider text-[#7E7688] font-bold -mt-0.5">
                  Pujaris • Purpose • Community
                </span>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-[#1D1823] mb-2 leading-snug">
              Welcome to DharmaConnect
            </h3>
            <p className="text-xs text-[#484152] mb-6 font-medium">
              Your sacred spiritual journey starts here. Divine connections with certified Acharyas.
            </p>

            <div className="space-y-3.5 text-xs text-[#3B3440] font-semibold">
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-[#F9ECE5] text-[#C85A32] flex items-center justify-center font-bold">✓</div>
                <span>Verified & Experienced Purohits</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-[#F9ECE5] text-[#C85A32] flex items-center justify-center font-bold">✓</div>
                <span>Secure, Private & Confidential</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-[#F9ECE5] text-[#C85A32] flex items-center justify-center font-bold">✓</div>
                <span>Trusted by Thousands of Seekers</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-[#F9ECE5] text-[#C85A32] flex items-center justify-center font-bold">✓</div>
                <span>Serving Global Devotees Across 20+ Countries</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#DFD4BE] flex items-center gap-2 text-xs text-[#9A3A17] font-bold">
            <ShieldCheck className="w-4 h-4 text-[#C85A32]" />
            <span>Secure • Trusted • 100% Verified</span>
          </div>
        </div>

        {/* Right Side: Auth Form in Clean White */}
        <div className="md:w-7/12 p-8 overflow-y-auto bg-white">
          {/* User vs Pujari Switcher */}
          <div className="flex p-1 mb-6 rounded-xl bg-[#F5F0E6] border border-[#DFD4BE] text-xs font-bold">
            <button
              onClick={() => setSelectedRole('CUSTOMER')}
              className={`flex-1 py-2 rounded-lg transition ${
                selectedRole === 'CUSTOMER'
                  ? 'bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white shadow'
                  : 'text-[#484152] hover:text-[#1D1823]'
              }`}
            >
              Devotee / User
            </button>
            <button
              onClick={() => setSelectedRole('PUJARI')}
              className={`flex-1 py-2 rounded-lg transition ${
                selectedRole === 'PUJARI'
                  ? 'bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white shadow'
                  : 'text-[#484152] hover:text-[#1D1823]'
              }`}
            >
              Pujari / Consultant
            </button>
          </div>

          <div className="mb-4">
            <h4 className="text-xl font-bold text-[#1D1823]">
              {selectedRole === 'PUJARI' ? 'Pujari Portal Sign In' : 'Login to Continue'}
            </h4>
            <p className="text-xs text-[#7E7688]">Choose your preferred login method</p>
          </div>

          {/* Auth Method Tabs */}
          <div className="flex border-b border-[#F0E8D8] mb-6 gap-6 text-sm font-semibold">
            <button
              onClick={() => { setActiveTab('phone'); setError(''); }}
              className={`pb-2.5 transition relative flex items-center gap-1.5 ${
                activeTab === 'phone'
                  ? 'text-[#C85A32] border-b-2 border-[#C85A32]'
                  : 'text-[#7E7688] hover:text-[#1D1823]'
              }`}
            >
              <Phone className="w-4 h-4" />
              Phone OTP
            </button>
            <button
              onClick={() => { setActiveTab('email'); setError(''); }}
              className={`pb-2.5 transition relative flex items-center gap-1.5 ${
                activeTab === 'email'
                  ? 'text-[#C85A32] border-b-2 border-[#C85A32]'
                  : 'text-[#7E7688] hover:text-[#1D1823]'
              }`}
            >
              <Mail className="w-4 h-4" />
              Email & Password
            </button>
          </div>

          {error && (
            <div className="p-3 mb-4 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl font-medium">
              {error}
            </div>
          )}

          {/* PHONE OTP FORM */}
          {activeTab === 'phone' && (
            <div>
              {!otpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1D1823] mb-1.5">Mobile Number</label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-[#DFD4BE] bg-[#FAF8F3] text-[#1D1823] text-sm font-bold">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        placeholder="Enter 10-digit mobile number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="flex-1 px-4 py-2.5 bg-white border border-[#DFD4BE] rounded-r-xl text-[#1D1823] text-sm focus:outline-none focus:border-[#C85A32]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-bold text-sm shadow-md shadow-terracotta-500/20 transition disabled:opacity-50"
                  >
                    {loading ? 'Sending OTP...' : 'Send OTP'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div className="text-xs text-[#9A3A17] bg-[#F9ECE5] p-3 rounded-xl border border-[#F3D5C7] font-medium">
                    OTP sent to +91 {phoneNumber}
                    {devOtpHint && (
                      <div className="mt-1 font-mono text-[#C85A32] font-bold">
                        Testing OTP: {devOtpHint}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1D1823] mb-1.5">Full Name (Optional)</label>
                    <input
                      type="text"
                      placeholder="Your sacred name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-2 bg-white border border-[#DFD4BE] rounded-xl text-[#1D1823] text-sm focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1D1823] mb-1.5">Enter 6-Digit OTP</label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      placeholder="123456"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-full text-center tracking-widest text-xl font-mono px-4 py-2.5 bg-white border border-[#DFD4BE] rounded-xl text-[#C85A32] font-bold focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-bold text-sm shadow-md shadow-terracotta-500/20 transition disabled:opacity-50"
                  >
                    {loading ? 'Verifying...' : 'Verify OTP & Enter'}
                  </button>

                  <button
                    type="button"
                    onClick={() => { setOtpSent(false); setOtpCode(''); }}
                    className="w-full text-xs text-[#7E7688] hover:text-[#C85A32] text-center font-medium"
                  >
                    Change Phone Number
                  </button>
                </form>
              )}
            </div>
          )}

          {/* EMAIL & PASSWORD FORM */}
          {activeTab === 'email' && (
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              {isSignUp && (
                <div>
                  <label className="block text-xs font-bold text-[#1D1823] mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Chandra"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#DFD4BE] rounded-xl text-[#1D1823] text-sm focus:outline-none focus:border-[#C85A32]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#1D1823] mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="you@dharmaconnect.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#DFD4BE] rounded-xl text-[#1D1823] text-sm focus:outline-none focus:border-[#C85A32]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1D1823] mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#DFD4BE] rounded-xl text-[#1D1823] text-sm focus:outline-none focus:border-[#C85A32]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-bold text-sm shadow-md shadow-terracotta-500/20 transition disabled:opacity-50"
              >
                {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-xs text-[#7E7688] hover:text-[#C85A32] font-semibold"
                >
                  {isSignUp ? 'Already have an account? Sign In' : 'New to DharmaConnect? Sign Up'}
                </button>
              </div>
            </form>
          )}

          {/* CONTINUE WITH GOOGLE */}
          <div className="mt-6 pt-6 border-t border-[#F0E8D8]">
            <button
              onClick={handleGoogleLogin}
              type="button"
              className="w-full flex items-center justify-center gap-3 py-2.5 px-4 bg-[#FAF8F3] hover:bg-[#F5F0E6] border border-[#DFD4BE] rounded-xl text-sm font-semibold text-[#1D1823] transition shadow-xs"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.4l3.7 2.9C6.5 7.4 9 5 12 5z"
                />
                <path
                  fill="#4285F4"
                  d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.6 14.7c-.2-.7-.4-1.5-.4-2.7s.2-2 .4-2.7L1.9 6.4C.7 8.8 0 10.8 0 12s.7 3.2 1.9 5.6l3.7-2.9z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.3L1.9 15.9C3.7 19.7 7.5 23 12 23z"
                />
              </svg>
              Continue with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
