import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Stars, Music, Volume2, VolumeX } from "lucide-react";
import confetti from "canvas-confetti";

// --- Shared Styles ---
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Lato:wght@300;400;700&family=Great+Vibes&display=swap');

  @keyframes float {
    0% { transform: translateY(0px) rotate(0deg); opacity: 0.8; }
    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
  }
  @keyframes fadeInScale {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes heartbeat {
    0% { transform: scale(1); }
    15% { transform: scale(1.1); }
    30% { transform: scale(1); }
    45% { transform: scale(1.1); }
    60% { transform: scale(1); }
  }
  @keyframes wave {
    0%, 100% { height: 10px; }
    50% { height: 25px; }
  }
  
  .font-handwriting { font-family: 'Great Vibes', cursive; }
  .animate-fade-in { animation: fadeInScale 0.8s ease-out forwards; }
  .animate-heartbeat { animation: heartbeat 2s infinite; }
  
  .music-bar {
    width: 4px;
    background-color: #f43f5e;
    border-radius: 2px;
    animation: wave 1s ease-in-out infinite;
  }
  .bar-1 { animation-delay: 0.0s; }
  .bar-2 { animation-delay: 0.2s; }
  .bar-3 { animation-delay: 0.4s; }
  .bar-4 { animation-delay: 0.1s; }
`;

// --- Falling Petals ---
const FallingPetals = () => {
  const petals = Array.from({ length: 12 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {petals.map((_, i) => (
        <div
          key={i}
          className="absolute opacity-60 rounded-tl-[100%] rounded-br-[100%]"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-10%',
            width: `${Math.random() * 10 + 8}px`,
            height: `${Math.random() * 10 + 8}px`,
            backgroundColor: Math.random() > 0.5 ? '#ffb7b2' : '#fecdd3',
            animation: `float ${12 + Math.random() * 10}s linear infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  );
};

const photos = [
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
  "/images/4.jpg",
  "/images/5.jpg",
  "/images/6.jpg",
];

export default function ProposeHer() {
  const [stage, setStage] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [isMuted, setIsMuted] = useState(false);

  const bgmRef = useRef(null);
  const yesSongRef = useRef(null);
  const navigate = useNavigate();

  // 1. Handle Audio
  useEffect(() => {
    if (bgmRef.current) {
      bgmRef.current.volume = 0.25;
      bgmRef.current.play().catch(() => {});
    }
    return () => {
      if (bgmRef.current) bgmRef.current.pause();
    };
  }, []);

  // Mute Toggle
  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    if (bgmRef.current) bgmRef.current.muted = newMuted;
    if (yesSongRef.current) yesSongRef.current.muted = newMuted;
  };

  // 2. Slideshow Logic
  useEffect(() => {
    let interval;
    if (stage === 1) {
      interval = setInterval(() => {
        setPhotoIndex((prev) => (prev + 1) % photos.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [stage]);

  // 3. Smart "No" Button
  const moveNo = () => {
    const x = Math.random() * 140 - 70; 
    const y = Math.random() * 140 - 70;
    setNoPos({ x, y });
  };

  const handleYes = () => {
    setStage(1);

    if (bgmRef.current) bgmRef.current.pause();
    if (yesSongRef.current) {
      yesSongRef.current.volume = 0.6;
      yesSongRef.current.currentTime = 0;
      yesSongRef.current.muted = isMuted; // Sync mute state
      yesSongRef.current.play().catch((e) => console.log("Audio error", e));
    }

    // Confetti
    const duration = 3000;
    const end = Date.now() + duration;
    (function frame() {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#ff0000', '#ffa500', '#ffffff'] });
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#ff0000', '#ffa500', '#ffffff'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  };

  return (
    <div className="h-[100dvh] w-full bg-gradient-to-b from-rose-50 via-pink-50 to-rose-100 flex flex-col items-center justify-center px-4 relative overflow-hidden font-sans select-none">
      <style>{styles}</style>

      {/* Audio */}
      <audio ref={bgmRef} src="/audio/The_Horizon_of_Saudade_128k.mp3" loop />
      <audio ref={yesSongRef} src="/audio/yesSong.mp3" />

      <FallingPetals />

      
      {/* Main Content */}
      <div className="w-full flex flex-col items-center z-10 max-w-md">

        {/* ================= STAGE 0: THE PROPOSAL ================= */}
        {stage === 0 && (
          <div className="animate-fade-in text-center w-full">
            <div className="mb-6 inline-block p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-rose-100">
               <Stars className="w-6 h-6 text-amber-400 fill-amber-100" />
            </div>

            <h1 className="text-3xl font-serif text-rose-900 mb-6 leading-tight">
              Shree,
            </h1>

            <div className="text-rose-800/90 text-sm leading-relaxed font-light mb-10 space-y-4 px-4">
              <p className="italic text-rose-600 font-medium">
                "Do you allow me to walk beside you for the rest of our lives?"
              </p>
              <p>
                I won’t promise perfection, but I promise <b>effort, honesty, and respect.</b>
              </p>
              <p>
                I’ll try every day to protect your smile, stand by you in hard times...
              </p>
              <p className="font-medium text-rose-900 mt-4 text-xs md:text-sm">
                And love you not just as a boyfriend,<br/>
                but as your <b>partner</b>, your <b>safe place</b>,<br/>
                and your <b>home</b>.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 relative w-full h-32">
              {/* YES BUTTON */}
              <button
                onClick={handleYes}
                className="px-10 py-3 rounded-full bg-rose-500 text-white font-bold text-lg shadow-xl shadow-rose-300/50 hover:bg-rose-600 hover:scale-105 transition-all duration-300 z-20 animate-heartbeat"
              >
                Yes ❤️
              </button>

              {/* NO BUTTON */}
              <button
                onMouseEnter={moveNo}
                onTouchStart={moveNo}
                style={{ 
                  transform: `translate(${noPos.x}px, ${noPos.y}px)`,
                  transition: 'transform 0.2s ease-out'
                }}
                className="px-8 py-2 rounded-full bg-white/50 text-gray-400 text-sm border border-gray-200 shadow-sm z-10 backdrop-blur-sm"
              >
                No
              </button>
            </div>
          </div>
        )}

        {/* ================= STAGE 1: CELEBRATION ================= */}
       {/* ================= STAGE 1: CELEBRATION ================= */}
        {stage === 1 && (
          // Fixed overlay that covers the whole screen z-50
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in ">
            
            {/* --- FULL BACKGROUND BLUR OVERLAY --- */}
            {/* Increased blur to 'md' and tint to 'bg-black/20' for stronger focus */}
            <div className="absolute inset-0 bg-black/20 backdrop-blur-md transition-all duration-1000"></div>

            {/* Main Glass Card (Scrollable for small phones) */}
            {/* Increased card opacity slightly to stand out against the strong blur */}
            <div className="relative w-full max-w-sm bg-white/70 border border-white/90 shadow-2xl rounded-3xl p-6 flex flex-col items-center max-h-[90vh] overflow-y-auto custom-scrollbar backdrop-blur-sm">
              
              <h1 className="text-2xl md:text-3xl font-serif text-rose-900 mb-2 text-center leading-tight mt-2">
                 And That’s When Everything Changed...
              </h1>
              <p className="text-rose-700 mb-6 uppercase tracking-widest text-[10px] font-bold text-center">
                 Not a chapter. The whole story.
              </p>

              {/* Polaroid Slideshow Frame */}
              <div className="relative bg-white p-2 pb-8 rounded-lg shadow-xl rotate-[-2deg] w-full max-w-[260px] mb-6 shrink-0">
                 {/* Tape Effect */}
                 <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-4 bg-white/30 backdrop-blur-sm border border-white/40 rotate-[-1deg] shadow-sm z-20"></div>

                 <div className="relative aspect-[4/5] w-full bg-black overflow-hidden rounded-sm border border-gray-100">
                    {photos.map((img, i) => (
                      <div
                        key={i}
                        className={`absolute inset-0 w-full h-full transition-all duration-[2000ms] ease-in-out
                          ${i === photoIndex ? 'opacity-100 scale-110' : 'opacity-0 scale-100'}
                        `}
                      >
                        <img src={img} alt="Memory" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                      </div>
                    ))}
                 </div>

                 <div className="absolute bottom-2 left-0 right-0 text-center">
                    <p className="text-lg text-gray-600 font-handwriting transform rotate-1 opacity-80">Forever & Always</p>
                 </div>
              </div>

              {/* Music Player */}
              <div className="w-full bg-white/60 p-3 rounded-xl shadow-sm border border-rose-100 backdrop-blur-sm mb-6 shrink-0">
                 <div className="flex items-center gap-3">
                    <div className="bg-rose-100 p-2 rounded-full">
                      <Music className="w-4 h-4 text-rose-500" />
                    </div>
                    <div className="text-left flex-1 min-w-0">
                      
                       <p className="text-xs font-semibold italic text-rose-900 truncate">Some moments don’t fade.</p>
                    </div>
                    {!isMuted && (
                      <div className="flex gap-0.5 h-3 items-end">
                         <div className="music-bar bar-1 h-1.5 w-0.5"></div>
                         <div className="music-bar bar-2 h-3 w-0.5"></div>
                         <div className="music-bar bar-3 h-2 w-0.5"></div>
                         <div className="music-bar bar-4 h-2.5 w-0.5"></div>
                      </div>
                    )}
                 </div>
              </div>

              <button
                onClick={() => navigate("/")}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold text-sm shadow-xl active:scale-95 transition-all shrink-0 mb-2"
              >
                Keep Walking With Me →
              </button>

            </div>
          </div>
        )}
      </div>

      {/* Signature Footer */}
       <div className="absolute bottom-6 text-rose-900/40 text-[10px] tracking-widest uppercase flex flex-col items-center gap-1 animate-fade-up delay-700">
        <span>created by <b className="text-rose-900/60">Swarnadip</b> for <b className="text-rose-900/60">Shree</b></span>
        <span className="text-[9px] opacity-70">With Love • 2026</span>
      </div>

      {/* Global Mute Button */}
      <button 
        onClick={toggleMute}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition-colors z-50 shadow-sm"
      >
        {isMuted ? <VolumeX className="w-5 h-5 text-rose-500"/> : <Volume2 className="w-5 h-5 text-rose-500"/>}
      </button>

    </div>
  );
}