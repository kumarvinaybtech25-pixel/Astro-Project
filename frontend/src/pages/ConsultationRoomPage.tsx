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
    <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] flex flex-col justify-between">
      {/* Top Session Bar */}
      <header className="p-4 bg-white border-b border-[#DFD4BE] flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#C85A32] to-[#E5A93C] flex items-center justify-center text-white font-bold text-xs shadow-xs">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-[#1D1823] flex items-center gap-2">
              {session?.expert?.fullName || 'Dr. Arvind Sharma'}
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                ● Connected
              </span>
            </h3>
            <p className="text-[11px] text-[#7E7688] font-medium">{session?.topic || 'Spiritual Consultation'}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#9A3A17] bg-[#FAF1E3] px-3.5 py-1.5 rounded-xl border border-[#DFD4BE] font-bold">
          <Shield className="w-3.5 h-3.5 text-[#C85A32]" />
          <span>Private Encrypted Video Session</span>
        </div>
      </header>

      {/* Main Video Area */}
      <main className="flex-1 p-4 lg:p-6 flex gap-4 overflow-hidden relative">
        {/* Video Feeds Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
          {/* Expert Video Feed */}
          <div className="relative rounded-3xl overflow-hidden bg-white border border-[#DFD4BE] flex items-center justify-center shadow-floating">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
              alt="Expert Video"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-xl bg-[#1D1823]/70 backdrop-blur-md text-xs font-semibold text-white">
              {session?.expert?.fullName || 'Dr. Arvind Sharma'} (Acharya)
            </div>
          </div>

          {/* Devotee / User Video Feed */}
          <div className="relative rounded-3xl overflow-hidden bg-white border border-[#DFD4BE] flex items-center justify-center shadow-floating">
            {cameraOn ? (
              <div className="w-full h-full bg-gradient-to-br from-[#FAF1E3] to-[#F5EAD4] flex flex-col items-center justify-center text-center p-6">
                <div className="w-20 h-20 rounded-full bg-[#F9ECE5] border border-[#F3D5C7] flex items-center justify-center text-[#C85A32] text-2xl font-bold mb-3 shadow-xs">
                  <User className="w-10 h-10" />
                </div>
                <h4 className="font-bold text-[#1D1823] text-base">You (Devotee)</h4>
                <p className="text-xs text-emerald-700 font-bold mt-1">Live Camera Feed Active</p>
              </div>
            ) : (
              <div className="text-[#7E7688] text-xs flex flex-col items-center gap-2">
                <VideoOff className="w-8 h-8 text-[#C85A32]" />
                Camera is Muted
              </div>
            )}
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-xl bg-[#1D1823]/70 backdrop-blur-md text-xs font-semibold text-white">
              You
            </div>
          </div>
        </div>

        {/* Side Chat Drawer */}
        {chatOpen && (
          <div className="w-80 rounded-3xl bg-white border border-[#DFD4BE] flex flex-col overflow-hidden shadow-floating">
            <div className="p-3.5 bg-[#FAF8F3] border-b border-[#DFD4BE] flex items-center justify-between">
              <span className="font-bold text-xs text-[#1D1823]">Session Chat</span>
              <button onClick={() => setChatOpen(false)} className="text-[#7E7688] hover:text-[#1D1823] text-xs font-bold">
                ✕
              </button>
            </div>
            <div className="flex-1 p-3 overflow-y-auto space-y-3 text-xs bg-[#FAF7F2]">
              {messages.map((m, i) => (
                <div key={i} className={`space-y-1 ${m.sender === 'You' ? 'text-right' : 'text-left'}`}>
                  <span className="text-[10px] text-[#7E7688]">{m.sender} • {m.time}</span>
                  <div
                    className={`p-2.5 rounded-xl ${
                      m.sender === 'You' ? 'bg-[#C85A32] text-white font-medium shadow-xs' : 'bg-white text-[#1D1823] border border-[#DFD4BE] shadow-xs'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleSendChat} className="p-2.5 border-t border-[#DFD4BE] flex gap-2 bg-white">
              <input
                type="text"
                placeholder="Type message..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 px-3 py-1.5 rounded-lg bg-[#FAF8F3] border border-[#DFD4BE] text-xs text-[#1D1823] focus:outline-none focus:border-[#C85A32]"
              />
              <button type="submit" className="p-2 rounded-lg bg-[#C85A32] text-white hover:bg-[#B64A22] shadow-xs">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}
      </main>

      {/* Bottom Controls Toolbar */}
      <footer className="p-4 bg-white border-t border-[#DFD4BE] flex items-center justify-center gap-4 shadow-sm">
        <button
          onClick={() => setMicOn(!micOn)}
          className={`p-3.5 rounded-full transition ${
            micOn ? 'bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] hover:bg-[#F5F0E6]' : 'bg-rose-500 text-white shadow-md'
          }`}
        >
          {micOn ? <Mic className="w-5 h-5 text-[#C85A32]" /> : <MicOff className="w-5 h-5" />}
        </button>

        <button
          onClick={() => setCameraOn(!cameraOn)}
          className={`p-3.5 rounded-full transition ${
            cameraOn ? 'bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] hover:bg-[#F5F0E6]' : 'bg-rose-500 text-white shadow-md'
          }`}
        >
          {cameraOn ? <Video className="w-5 h-5 text-[#C85A32]" /> : <VideoOff className="w-5 h-5" />}
        </button>

        <button
          onClick={() => setChatOpen(!chatOpen)}
          className={`p-3.5 rounded-full transition ${
            chatOpen ? 'bg-[#C85A32] text-white font-bold' : 'bg-[#FAF8F3] border border-[#DFD4BE] text-[#1D1823] hover:bg-[#F5F0E6]'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
        </button>

        <button
          onClick={handleEndCall}
          className="p-3.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white shadow-md transition hover:scale-105 ml-4"
        >
          <PhoneOff className="w-5 h-5" />
        </button>
      </footer>
    </div>
  );
};
