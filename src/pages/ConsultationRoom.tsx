import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Video, VideoOff, Mic, MicOff, PhoneOff, MessageSquare, FileText, Download, UserCheck } from 'lucide-react';

export default function ConsultationRoom() {
  const location = useLocation();
  
  // Grab the specific doctor data passed via navigation state, with a safe fallback
  const doctorInfo = location.state || {
    doctorName: 'Dr. Rahul Sharma',
    specialty: 'Cardiologist',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&auto=format&fit=crop&q=80'
  };

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  
  const [doctorMuted, setDoctorMuted] = useState(false);
  const [doctorVideoOff, setDoctorVideoOff] = useState(false);

  const [chatOpen, setChatOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [message, setMessage] = useState('');
  
  const [messages, setMessages] = useState([
    { sender: doctorInfo.doctorName, text: 'Hello! I can see and hear you clearly now.' },
    { sender: 'You', text: 'Hi doctor, everything is working great.' }
  ]);

  const [doctorNotes] = useState([
    `Diagnosis: Routine Health Check with ${doctorInfo.doctorName}.`,
    'Advice: Continue regular exercise, stay hydrated, and take prescribed vitamins.'
  ]);

  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    let currentStream: MediaStream | null = null;

    async function initCamera() {
      try {
        const constraints: MediaStreamConstraints = {
          video: {
            facingMode: 'user',
            width: { ideal: 1280 },
            height: { ideal: 720 }
          },
          audio: true
        };
        currentStream = await navigator.mediaDevices.getUserMedia(constraints);
        setLocalStream(currentStream);
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = currentStream;
        }
      } catch (err) {
        console.error('Error accessing media devices:', err);
        alert('Could not access camera or microphone. Please ensure you are visiting via HTTPS, have granted permissions in your browser settings, and are not using an in-app browser.');
      }
    }
    initCamera();

    return () => {
      if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const toggleVideo = async () => {
    if (isVideoOff) {
      // Turning video ON: if stream tracks were stopped or lost, re-acquire a fresh stream safely
      try {
        const constraints: MediaStreamConstraints = {
          video: {
            facingMode: 'user',
            width: { ideal: 1280 },
            height: { ideal: 720 }
          },
          audio: true
        };
        const newStream = await navigator.mediaDevices.getUserMedia(constraints);
        setLocalStream(newStream);
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = newStream;
        }
        setIsVideoOff(false);
      } catch (err) {
        console.error('Error restarting camera stream:', err);
      }
    } else {
      // Turning video OFF: stop video tracks cleanly
      if (localStream) {
        localStream.getVideoTracks().forEach(track => track.stop());
      }
      setIsVideoOff(true);
    }
  };

  const toggleAudio = () => {
    if (localStream) {
      localStream.getAudioTracks().forEach(track => {
        track.enabled = !isMuted;
      });
    }
    setIsMuted(!isMuted);
  };

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages(prev => [...prev, { sender: 'You', text: message }]);
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-md bg-slate-900 min-h-screen sm:min-h-[844px] sm:rounded-[36px] shadow-2xl relative overflow-hidden flex flex-col justify-between text-white">
        
        {/* Top Bar */}
        <div className="p-5 pt-7 flex justify-between items-center z-10 bg-gradient-to-b from-slate-950/80 to-transparent">
          <Link to="/patient-dashboard" className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/25">
            <ArrowLeft size={18} />
          </Link>
          <div className="text-center">
            <h1 className="text-xs font-bold">{doctorInfo.doctorName}</h1>
            <p className="text-[9px] text-emerald-400 font-semibold flex items-center justify-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Dual-Stream Secured Call
            </p>
          </div>
          <button 
            onClick={() => setNotesOpen(!notesOpen)}
            className="w-9 h-9 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center hover:bg-teal-500/30"
          >
            <FileText size={18} />
          </button>
        </div>

        {/* Video Stage Area */}
        <div className="flex-1 relative flex items-center justify-center p-4">
          
          {/* Doctor Video Feed */}
          <div className="w-full h-full absolute inset-0 bg-slate-800 overflow-hidden">
            {doctorVideoOff ? (
              <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-slate-400 space-y-2">
                <UserCheck size={40} className="text-slate-600" />
                <p className="text-xs font-semibold">{doctorInfo.doctorName}'s Camera is Off</p>
              </div>
            ) : (
              <img
                src={doctorInfo.image}
                alt="Doctor Stream"
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute bottom-4 left-4 bg-slate-950/60 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-medium border border-white/10 flex items-center gap-2">
              <span>{doctorInfo.doctorName} ({doctorInfo.specialty})</span>
              {doctorMuted && <span className="text-rose-400 text-[9px] bg-rose-950/60 px-1.5 py-0.5 rounded">Muted</span>}
            </div>
          </div>

          {/* Patient Self Video Feed */}
          <div className="absolute top-4 right-4 w-32 h-44 rounded-2xl bg-slate-700 overflow-hidden border-2 border-teal-500/60 shadow-2xl flex items-center justify-center z-10">
            <video
              ref={localVideoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-full object-cover ${isVideoOff ? 'hidden' : 'block'}`}
            />
            {isVideoOff && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900 text-[10px] text-slate-400">
                Camera Off
              </div>
            )}
            <div className="absolute bottom-1 left-1 bg-black/60 backdrop-blur-sm px-1.5 py-0.5 rounded text-[8px] z-10 flex items-center gap-1">
              <span>You</span>
              {isMuted && <span className="text-rose-400">🔇</span>}
            </div>
          </div>

          {/* Doctor Simulation Control Toggle */}
          <div className="absolute top-4 left-4 z-20 flex gap-1.5">
            <button
              onClick={() => setDoctorVideoOff(!doctorVideoOff)}
              className="px-2 py-1 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-lg text-[9px] border border-white/10 text-slate-300"
            >
              {doctorVideoOff ? 'Dr Cam On' : 'Dr Cam Off'}
            </button>
            <button
              onClick={() => setDoctorMuted(!doctorMuted)}
              className="px-2 py-1 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-lg text-[9px] border border-white/10 text-slate-300"
            >
              {doctorMuted ? 'Dr Unmute' : 'Dr Mute'}
            </button>
          </div>

          {/* Notes Overlay */}
          {notesOpen && (
            <div className="absolute inset-x-4 top-16 bottom-24 bg-slate-900/95 backdrop-blur-lg rounded-2xl p-4 border border-teal-500/30 flex flex-col justify-between z-30">
              <div className="flex justify-between items-center border-b border-white/10 pb-2">
                <h3 className="text-xs font-bold text-teal-400 flex items-center gap-1.5">
                  <FileText size={14} /> Live Prescription & Notes
                </h3>
                <button onClick={() => setNotesOpen(false)} className="text-xs text-slate-400 hover:text-white">Close</button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-3 py-3 text-xs">
                {doctorNotes.map((note, i) => (
                  <div key={i} className="p-3 bg-white/5 border border-white/10 rounded-xl text-slate-200">
                    {note}
                  </div>
                ))}
              </div>
              <button 
                onClick={() => alert('Prescription downloaded to Health Vault!')}
                className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg"
              >
                <Download size={14} /> Save Prescription to Vault
              </button>
            </div>
          )}

          {/* Chat Overlay */}
          {chatOpen && (
            <div className="absolute inset-x-4 bottom-20 top-20 bg-slate-900/95 backdrop-blur-lg rounded-2xl p-4 border border-white/10 flex flex-col justify-between z-20">
              <div className="flex justify-between items-center border-b border-white/10 pb-2">
                <h3 className="text-xs font-bold">Consultation Chat</h3>
                <button onClick={() => setChatOpen(false)} className="text-xs text-slate-400 hover:text-white">Close</button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-2 py-3 text-xs">
                {messages.map((m, i) => (
                  <div key={i} className={`p-2 rounded-xl max-w-[80%] ${m.sender === 'You' ? 'bg-teal-600 ml-auto text-right' : 'bg-white/10'}`}>
                    <p className="text-[9px] text-slate-300 font-bold">{m.sender}</p>
                    <p>{m.text}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-2 border-t border-white/10">
                <input
                  type="text"
                  placeholder="Type message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1 bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-teal-500"
                />
                <button onClick={sendMessage} className="px-4 py-2 bg-teal-600 text-xs font-bold rounded-xl">Send</button>
              </div>
            </div>
          )}
        </div>

        {/* Controls Toolbar */}
        <div className="p-6 pb-8 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent flex items-center justify-center gap-4 z-10">
          <button
            onClick={toggleAudio}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${isMuted ? 'bg-rose-600 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}
          >
            {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
          </button>

          <button
            onClick={toggleVideo}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${isVideoOff ? 'bg-rose-600 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}
          >
            {isVideoOff ? <VideoOff size={20} /> : <Video size={20} />}
          </button>

          <button
            onClick={() => setChatOpen(!chatOpen)}
            className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
          >
            <MessageSquare size={20} />
          </button>

          <Link
            to="/patient-dashboard"
            className="w-14 h-14 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-lg shadow-rose-600/40 transition-all"
          >
            <PhoneOff size={22} />
          </Link>
        </div>

      </div>
    </div>
  );
}