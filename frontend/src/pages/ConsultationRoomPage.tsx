import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Mic, MicOff, Video, VideoOff, PhoneOff, MessageSquare, Shield, Sparkles, User, Send } from 'lucide-react';
import { api } from '../services/api';

export const ConsultationRoomPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [session, setSession] = useState<any>(null);
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<{ sender: string; text: string; time: string }[]>([
    { sender: 'Acharya', text: 'Namaste! Connecting to your sacred energy now. Please be seated in a quiet space.', time: '03:30 PM' },
  ]);

  useEffect(() => {
    fetchRoomDetails();
  }, [id]);

  const fetchRoomDetails = async () => {
    try {
      const res: any = await api.get(`/consultations/${id}/room`);
      setSession(res?.data || res);
    } catch (e) {
      // Fallback mock session for smooth dev test
      setSession({
        roomId: `room_${id}`,
        topic: 'Astrology & Life Path Guidance',
        expert: { fullName: 'Dr. Arvind Sharma', specialization: 'Vedic Astrologer' },
        duration: 30,
      });
    }
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        sender: 'You',
        text: chatInput,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setChatInput('');
  };

  const handleEndCall = () => {
    if (confirm('Are you sure you want to conclude this sacred consultation session?')) {
      navigate('/account');
    }
  };

  return (
    <div className="min-h-screen bg-[#060914] text-white flex flex-col justify-between">
      {/* Top Session Bar */}
      <header className="p-4 bg-[#0B0F22] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-black font-bold text-xs">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              {session?.expert?.fullName || 'Dr. Arvind Sharma'}
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">
                ● Connected
              </span>
            </h3>
            <p className="text-[11px] text-gray-400">{session?.topic || 'Spiritual Consultation'}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-amber-300 bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/20">
          <Shield className="w-3.5 h-3.5 text-amber-400" />
          <span>Private Encrypted Video Session</span>
        </div>
      </header>

      {/* Main Video Area */}
      <main className="flex-1 p-4 lg:p-6 flex gap-4 overflow-hidden relative">
        {/* Video Feeds Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
          {/* Expert Video Feed */}
          <div className="relative rounded-3xl overflow-hidden bg-[#10162E] border border-amber-500/30 flex items-center justify-center shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
              alt="Expert Video"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-xl bg-black/60 backdrop-blur-md text-xs font-semibold text-white">
              {session?.expert?.fullName || 'Dr. Arvind Sharma'} (Acharya)
            </div>
          </div>

          {/* Devotee / User Video Feed */}
          <div className="relative rounded-3xl overflow-hidden bg-[#121933] border border-white/10 flex items-center justify-center shadow-2xl">
            {cameraOn ? (
              <div className="w-full h-full bg-gradient-to-br from-[#1C2548] to-[#0A0D1B] flex flex-col items-center justify-center text-center p-6">
                <div className="w-20 h-20 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 text-2xl font-bold mb-3">
                  <User className="w-10 h-10" />
                </div>
                <h4 className="font-bold text-white text-base">You (Devotee)</h4>
                <p className="text-xs text-emerald-400 mt-1">Live Camera Feed Active</p>
              </div>
            ) : (
              <div className="text-gray-500 text-xs flex flex-col items-center gap-2">
                <VideoOff className="w-8 h-8" />
                Camera is Muted
              </div>
            )}
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-xl bg-black/60 backdrop-blur-md text-xs font-semibold text-white">
              You
            </div>
          </div>
        </div>

        {/* Side Chat Drawer */}
        {chatOpen && (
          <div className="w-80 rounded-3xl bg-[#0E1428] border border-white/10 flex flex-col overflow-hidden shadow-2xl">
            <div className="p-3.5 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <span className="font-bold text-xs text-white">Session Chat</span>
              <button onClick={() => setChatOpen(false)} className="text-gray-400 hover:text-white text-xs">
                ✕
              </button>
            </div>
            <div className="flex-1 p-3 overflow-y-auto space-y-3 text-xs">
              {messages.map((m, i) => (
                <div key={i} className={`space-y-1 ${m.sender === 'You' ? 'text-right' : 'text-left'}`}>
                  <span className="text-[10px] text-gray-400">{m.sender} • {m.time}</span>
                  <div
                    className={`p-2.5 rounded-xl ${
                      m.sender === 'You' ? 'bg-amber-400 text-black font-medium' : 'bg-white/5 text-gray-200 border border-white/10'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleSendChat} className="p-2.5 border-t border-white/10 flex gap-2">
              <input
                type="text"
                placeholder="Type message..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-amber-400"
              />
              <button type="submit" className="p-2 rounded-lg bg-amber-400 text-black hover:bg-amber-500">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}
      </main>

      {/* Bottom Controls Toolbar */}
      <footer className="p-4 bg-[#0B0F22] border-t border-white/10 flex items-center justify-center gap-4">
        <button
          onClick={() => setMicOn(!micOn)}
          className={`p-3.5 rounded-full transition ${
            micOn ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
          }`}
        >
          {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
        </button>

        <button
          onClick={() => setCameraOn(!cameraOn)}
          className={`p-3.5 rounded-full transition ${
            cameraOn ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
          }`}
        >
          {cameraOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
        </button>

        <button
          onClick={() => setChatOpen(!chatOpen)}
          className={`p-3.5 rounded-full transition ${
            chatOpen ? 'bg-amber-400 text-black font-bold' : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
        </button>

        <button
          onClick={handleEndCall}
          className="p-3.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-600/40 transition hover:scale-110 ml-4"
        >
          <PhoneOff className="w-5 h-5" />
        </button>
      </footer>
    </div>
  );
};
