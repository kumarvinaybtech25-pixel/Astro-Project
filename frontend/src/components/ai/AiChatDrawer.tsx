import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

interface Message {
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

export const AiChatDrawer: React.FC = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: 'Namaste! Welcome to DharmaConnect AI. How may I guide your spiritual journey, auspicious muhurats, and sacred poojas today?',
      time: 'Just now',
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickChips = [
    { label: 'Life Path', query: 'What is my Life Path number?' },
    { label: 'Destiny', query: 'How to calculate my Destiny Number?' },
    { label: '2026 Festivals', query: 'Which are the upcoming festivals in 2026?' },
    { label: 'Pooja Samagri', query: 'What items are included in Ganesha Puja?' },
    { label: 'Lucky Color', query: 'Which color enhances my aura and prosperity?' },
    { label: 'Muhurat', query: 'How to choose an auspicious muhurat for Griha Pravesh?' },
  ];

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (queryText?: string) => {
    const textToSend = queryText || inputText;
    if (!textToSend.trim() || loading) return;

    const userMsg: Message = {
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInputText('');
    setLoading(true);

    try {
      const res: any = await api.post('/ai/chat', {
        message: textToSend,
        userName: user?.fullName || 'Seeker',
      });

      const botMsg: Message = {
        sender: 'bot',
        text: res?.data?.reply || 'The cosmic energies are aligning. Please try again shortly.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (e: any) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: 'Unable to connect to cosmic intelligence right now. Please check your network connection.',
          time: 'Now',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button in Rich Terracotta / Saffron */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#C85A32] via-[#D96B43] to-[#E5A93C] hover:from-[#B64A22] hover:to-[#D48B28] text-white font-extrabold shadow-xl shadow-terracotta-500/30 hover:scale-105 transition-all duration-300 ${
          isOpen ? 'hidden' : 'flex'
        }`}
      >
        <div className="relative">
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white animate-pulse" />
          <span className="absolute -top-1 -right-1 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-emerald-400 rounded-full border-2 border-white" />
        </div>
        <span className="text-xs sm:text-sm font-bold tracking-wide">Dharma AI</span>
      </button>

      {/* Floating Chat Drawer Redesigned in Warm Sand & Terracotta Theme (No longer dark blue!) */}
      {isOpen && (
        <div className="fixed inset-x-0 bottom-0 sm:inset-x-auto sm:bottom-6 sm:right-6 z-50 w-full sm:w-[420px] h-[85vh] sm:h-[620px] max-h-[90vh] rounded-t-3xl sm:rounded-3xl bg-[#FFFDF9] border border-[#DFD4BE] shadow-2xl shadow-terracotta-900/20 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
          {/* Mobile Drag Indicator */}
          <div className="sm:hidden flex justify-center pt-2 pb-1 bg-[#C85A32]">
            <div className="w-12 h-1 rounded-full bg-white/40" />
          </div>

          {/* Header in Terracotta */}
          <div className="p-4 bg-gradient-to-r from-[#C85A32] via-[#B64A22] to-[#A8441F] text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shrink-0">
                <img src="/logo.png" alt="DharmaConnect" className="w-6 h-6 object-contain brightness-0 invert" />
              </div>
              <div>
                <h4 className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                  DharmaConnect AI
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                </h4>
                <p className="text-[10px] sm:text-[11px] text-saffron-100">Vedic Wisdom • Numerology • Pooja Guide</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-white/80 hover:text-white rounded-xl hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container (Warm Sand & Cream Backdrop) */}
          <div className="flex-1 p-3.5 sm:p-4 overflow-y-auto space-y-3.5 bg-[#FAF7F2]">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-full bg-[#F3D5C7] border border-[#EABAA5] flex items-center justify-center text-[#C85A32] shrink-0 mt-0.5 shadow-sm">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-3 sm:p-3.5 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-[#C85A32] to-[#B64A22] text-white font-medium shadow-md shadow-terracotta-500/20'
                      : 'bg-white border border-[#E8DFC9] text-[#1D1823] shadow-sm'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span
                    className={`block text-[9px] mt-1 text-right ${
                      msg.sender === 'user' ? 'text-white/70' : 'text-[#7E7688]'
                    }`}
                  >
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2 items-center text-xs text-[#C85A32] italic bg-white p-2.5 rounded-xl border border-[#E8DFC9] w-fit">
                <div className="w-5 h-5 rounded-full bg-[#F3D5C7] flex items-center justify-center text-[#C85A32] animate-spin text-[10px]">
                  ✦
                </div>
                Consulting Vedic scriptures...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Chips (Warm Sand Styling) */}
          <div className="p-2 sm:p-2.5 bg-[#F5F0E6] border-t border-[#E3D9C5] flex gap-1.5 overflow-x-auto no-scrollbar touch-pan-x">
            {quickChips.map((chip) => (
              <button
                key={chip.label}
                onClick={() => handleSendMessage(chip.query)}
                className="shrink-0 px-3 py-1.5 rounded-full bg-white hover:bg-[#F9ECE5] border border-[#DFD4BE] hover:border-[#C85A32] text-[10px] sm:text-[11px] text-[#484152] hover:text-[#C85A32] transition font-semibold shadow-xs"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Input Footer in Cream */}
          <div className="p-3 sm:p-3.5 bg-white border-t border-[#E3D9C5]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about poojas, numbers, or destiny..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-4 py-2.5 bg-[#FAF7F2] border border-[#DFD4BE] rounded-xl text-[#1D1823] text-xs placeholder:text-[#9A93A4] focus:outline-none focus:border-[#C85A32] focus:bg-white transition"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || loading}
                className="p-2.5 rounded-xl bg-gradient-to-tr from-[#C85A32] to-[#B64A22] hover:from-[#B64A22] hover:to-[#9A3A17] text-white disabled:opacity-50 transition shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
