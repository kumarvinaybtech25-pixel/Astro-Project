import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Lock,
  CreditCard,
  Smartphone,
  Building2,
  QrCode,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  X,
  Fingerprint,
  Zap,
} from 'lucide-react';

interface PaymentGatewayModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  poojaName: string;
  pujariName: string;
  onSuccess: (paymentDetails: {
    orderId: string;
    paymentId: string;
    paymentMethod: string;
    timestamp: string;
  }) => void;
}

export const PaymentGatewayModal: React.FC<PaymentGatewayModalProps> = ({
  isOpen,
  onClose,
  amount,
  poojaName,
  pujariName,
  onSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [upiId, setUpiId] = useState('devotee@okhdfcbank');
  const [selectedUpiApp, setSelectedUpiApp] = useState('GPay');
  
  // Card form state
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8821');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('•••');
  const [cardHolder, setCardHolder] = useState('Devotee Sharma');

  // Animation states
  const [isProcessing, setIsProcessing] = useState(false);
  const [authStep, setAuthStep] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [progressPercent, setProgressPercent] = useState<number>(0);

  useEffect(() => {
    let timer1: any;
    let timer2: any;
    let timer3: any;
    let timer4: any;

    if (isProcessing) {
      setAuthStep(1);
      setStatusMessage('Connecting with Reserve Bank & Encrypted Payment Gateway...');
      setProgressPercent(25);

      timer1 = setTimeout(() => {
        setAuthStep(2);
        setStatusMessage('Authorizing 3D Secure 2.0 biometric & OTP token verification...');
        setProgressPercent(60);
      }, 1200);

      timer2 = setTimeout(() => {
        setAuthStep(3);
        setStatusMessage('Securing Vedic Dakshina Pre-Hold (Zero deductions until Pandit confirmation)...');
        setProgressPercent(88);
      }, 2400);

      timer3 = setTimeout(() => {
        setAuthStep(4);
        setStatusMessage('Payment Authorized & Held Securely in Vedic Escrow! ✓');
        setProgressPercent(100);
      }, 3600);

      timer4 = setTimeout(() => {
        const orderId = `ORD_${Date.now()}`;
        const paymentId = `PAY_HOLD_${Date.now()}`;
        onSuccess({
          orderId,
          paymentId,
          paymentMethod: activeTab.toUpperCase(),
          timestamp: new Date().toLocaleTimeString(),
        });
        setIsProcessing(false);
        setAuthStep(0);
      }, 4500);
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [isProcessing]);

  if (!isOpen) return null;

  const handleStartPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#1D1823]/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-lg rounded-3xl bg-white border border-[#DFD4BE] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header with DharmaConnect Secure Pay branding */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-[#FAF1E3] via-white to-[#FDF4E3] border-b border-[#DFD4BE] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F9ECE5] border border-[#F3D5C7] flex items-center justify-center text-[#C85A32] shadow-xs">
              <Lock className="w-5 h-5 text-[#C85A32]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm sm:text-base text-[#1D1823]">
                  DharmaConnect <span className="text-[#C85A32]">Pay</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" /> 256-Bit SSL
                </span>
              </div>
              <p className="text-[11px] text-[#7E7688] font-medium">
                Vedic Pre-Authorization • Ref: AUTH-{Math.floor(100000 + Math.random() * 900000)}
              </p>
            </div>
          </div>
          {!isProcessing && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-[#FAF8F3] text-[#7E7688] hover:text-[#1D1823] transition"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Amount & Ceremony Preview Pill */}
        <div className="px-5 py-3 bg-[#FAF8F3] border-b border-[#DFD4BE] flex items-center justify-between text-xs">
          <div>
            <span className="text-[#7E7688] font-medium">Sacred Ceremony: </span>
            <span className="font-bold text-[#1D1823]">{poojaName}</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase tracking-wider text-[#7E7688] block">Dakshina</span>
            <span className="text-lg font-black text-[#C85A32]">₹{amount}</span>
          </div>
        </div>

        {/* Body Container */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {isProcessing ? (
            /* REALISTIC PAYMENT ANIMATION SCREEN */
            <div className="py-8 flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in-95 duration-300">
              {/* Animated Gateway Pulse Orb */}
              <div className="relative">
                <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-[#FAF1E3] via-[#F9ECE5] to-[#F3D5C7] flex items-center justify-center border-4 border-[#DFD4BE] shadow-xl relative overflow-hidden">
                  {authStep === 1 && (
                    <div className="animate-spin w-16 h-16 rounded-full border-4 border-[#C85A32] border-t-transparent" />
                  )}
                  {authStep === 2 && (
                    <div className="flex flex-col items-center animate-pulse text-[#C85A32]">
                      <Fingerprint className="w-12 h-12 text-[#C85A32]" />
                    </div>
                  )}
                  {authStep === 3 && (
                    <div className="flex flex-col items-center animate-bounce text-[#D48B28]">
                      <Sparkles className="w-12 h-12 text-[#E5A93C]" />
                    </div>
                  )}
                  {authStep === 4 && (
                    <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center animate-in zoom-in duration-300 shadow-lg">
                      <CheckCircle2 className="w-10 h-10 text-white" />
                    </div>
                  )}
                </div>

                {/* Pulsing Concentric Rings */}
                <div className="absolute inset-0 rounded-full border-2 border-[#C85A32]/30 animate-ping pointer-events-none" />
              </div>

              {/* Step Title & Description */}
              <div className="space-y-2 max-w-sm">
                <h4 className="text-base sm:text-lg font-extrabold text-[#1D1823]">
                  {authStep === 1 && 'Connecting to Payment Gateway...'}
                  {authStep === 2 && 'Authenticating Bank Security...'}
                  {authStep === 3 && 'Authorizing Vedic Pre-Hold Token...'}
                  {authStep === 4 && 'Pre-Authorization Confirmed!'}
                </h4>
                <p className="text-xs text-[#484152] font-medium leading-relaxed">
                  {statusMessage}
                </p>
              </div>

              {/* Visual Progress Bar */}
              <div className="w-full max-w-xs space-y-1.5">
                <div className="w-full h-2.5 rounded-full bg-[#FAF8F3] border border-[#DFD4BE] overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#C85A32] via-[#E5A93C] to-emerald-500 transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-bold text-[#7E7688]">
                  <span>Step {authStep} of 4</span>
                  <span>{progressPercent}%</span>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="p-3 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE] text-[11px] text-[#484152] flex items-center gap-2 max-w-xs text-left font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>Zero-Deduction Escrow:</strong> Funds are only settled when Pandit confirms your muhurat.
                </span>
              </div>
            </div>
          ) : (
            /* PAYMENT METHOD SELECTION FORM */
            <form onSubmit={handleStartPayment} className="space-y-5">
              {/* Payment Tabs */}
              <div className="grid grid-cols-3 gap-2 p-1 rounded-2xl bg-[#FAF8F3] border border-[#DFD4BE]">
                <button
                  type="button"
                  onClick={() => setActiveTab('upi')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                    activeTab === 'upi'
                      ? 'bg-white text-[#C85A32] shadow-sm border border-[#DFD4BE]'
                      : 'text-[#484152] hover:text-[#1D1823]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>UPI / QR</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('card')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                    activeTab === 'card'
                      ? 'bg-white text-[#C85A32] shadow-sm border border-[#DFD4BE]'
                      : 'text-[#484152] hover:text-[#1D1823]'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('netbanking')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                    activeTab === 'netbanking'
                      ? 'bg-white text-[#C85A32] shadow-sm border border-[#DFD4BE]'
                      : 'text-[#484152] hover:text-[#1D1823]'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>NetBanking</span>
                </button>
              </div>

              {/* TAB 1: UPI & QR */}
              {activeTab === 'upi' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1D1823] mb-2">
                      Instant App Checkout
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {['GPay', 'PhonePe', 'Paytm', 'CRED'].map((app) => (
                        <button
                          key={app}
                          type="button"
                          onClick={() => setSelectedUpiApp(app)}
                          className={`p-2.5 rounded-xl border text-center transition ${
                            selectedUpiApp === app
                              ? 'bg-[#F9ECE5] border-[#C85A32] text-[#C85A32] font-bold shadow-xs'
                              : 'bg-white border-[#DFD4BE] text-[#484152] hover:bg-[#FAF8F3]'
                          }`}
                        >
                          <span className="text-xs font-bold">{app}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1D1823] mb-1.5">
                      Or Enter Virtual Payment Address (UPI ID)
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="e.g. mobile@upi"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-xs font-bold text-[#1D1823] focus:outline-none focus:border-[#C85A32] focus:bg-white"
                      />
                      <span className="absolute right-3 top-2.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                        Verified ✓
                      </span>
                    </div>
                  </div>

                  {/* QR Code Preview */}
                  <div className="p-3.5 rounded-2xl bg-[#FAF1E3] border border-[#DFD4BE] flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-xl border border-[#DFD4BE] flex items-center justify-center text-[#1D1823] shrink-0 shadow-xs">
                      <QrCode className="w-8 h-8 text-[#C85A32]" />
                    </div>
                    <div className="text-xs">
                      <span className="font-bold text-[#1D1823] block">Scan & Pay via any UPI App</span>
                      <span className="text-[11px] text-[#7E7688]">BHIM, Google Pay, PhonePe, Navi, WhatsApp Pay</span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: CREDIT / DEBIT CARDS */}
              {activeTab === 'card' && (
                <div className="space-y-4">
                  {/* Virtual Card Preview */}
                  <div className="p-4 rounded-2xl bg-gradient-to-tr from-[#C85A32] via-[#B64A22] to-[#7B2E15] text-white space-y-3 shadow-lg">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-extrabold tracking-wider">Vedic Sacred Card</span>
                      <span className="font-black text-amber-200">RuPay / Visa</span>
                    </div>
                    <div className="font-mono text-base tracking-widest pt-2">
                      {cardNumber}
                    </div>
                    <div className="flex justify-between text-xs pt-1 text-white/80">
                      <div>
                        <span className="text-[9px] uppercase block">Cardholder</span>
                        <span className="font-bold text-white">{cardHolder}</span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase block">Expires</span>
                        <span className="font-bold text-white">{cardExpiry}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block font-bold text-[#1D1823] mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-xs font-mono text-[#1D1823]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#1D1823] mb-1">Cardholder Name</label>
                      <input
                        type="text"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-xs font-bold text-[#1D1823]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#1D1823] mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-xs font-mono text-[#1D1823]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#1D1823] mb-1">CVV</label>
                      <input
                        type="password"
                        value={cardCvv}
                        maxLength={3}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF8F3] border border-[#DFD4BE] text-xs font-mono text-[#1D1823]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: NETBANKING */}
              {activeTab === 'netbanking' && (
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-[#1D1823]">
                    Select Your Bank
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {['HDFC Bank', 'State Bank of India', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra', 'Punjab National Bank'].map((bank, i) => (
                      <button
                        key={bank}
                        type="button"
                        className={`p-2.5 rounded-xl border text-left flex items-center justify-between ${
                          i === 0
                            ? 'bg-[#F9ECE5] border-[#C85A32] text-[#C85A32] font-bold'
                            : 'bg-white border-[#DFD4BE] text-[#484152] hover:bg-[#FAF8F3]'
                        }`}
                      >
                        <span>{bank}</span>
                        {i === 0 && <CheckCircle2 className="w-3.5 h-3.5 text-[#C85A32]" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Escrow Terms Notice */}
              <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                <Zap className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5" />
                <p className="leading-relaxed text-[11px] font-medium">
                  <strong>Pujari Confirmation Protection:</strong> Your payment of <strong>₹{amount}</strong> is authorized and held in zero-deduction escrow. It will only be settled once your assigned Purohit ({pujariName}) accepts and confirms your sacred muhurat.
                </p>
              </div>

              {/* Authorize & Pay CTA */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#C85A32] via-[#D96B43] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white font-extrabold text-sm shadow-lg shadow-terracotta-500/25 transition hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>Authorize & Pay ₹{amount}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* Footer with Security Logos */}
        <div className="p-3 bg-[#FAF8F3] border-t border-[#DFD4BE] flex items-center justify-between text-[11px] text-[#7E7688] font-bold">
          <div className="flex items-center gap-2">
            <span>🛡️ RBI Approved Payment Aggregator</span>
          </div>
          <div className="flex items-center gap-2 text-[#484152]">
            <span>UPI</span> • <span>RuPay</span> • <span>Visa</span> • <span>PCI-DSS</span>
          </div>
        </div>
      </div>
    </div>
  );
};
