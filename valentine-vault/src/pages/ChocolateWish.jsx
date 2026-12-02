import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Home, Heart, Sparkles, Volume2, VolumeX } from "lucide-react";

/* ---------------- STYLES ---------------- */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Great+Vibes&display=swap');

  @keyframes float {
    0% { transform: translateY(0) rotate(0deg); opacity: 0.7; }
    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .font-hand { font-family: 'Great Vibes', cursive; }
  .animate-fade { animation: fadeUp 0.8s ease-out forwards; }
  
  /* Hide scrollbar for cleaner look */
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

/* ---------------- FLOATING WRAPPERS ---------------- */
const FloatingWrappers = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {Array.from({ length: 12 }).map((_, i) => (
      <div
        key={i}
        className="absolute opacity-40 bg-amber-400 border border-amber-500"
        style={{
          left: `${Math.random() * 100}%`,
          top: '-10%',
          width: `${Math.random() * 10 + 6}px`,
          height: `${Math.random() * 10 + 6}px`,
          borderRadius: '2px',
          animation: `float ${12 + Math.random() * 8}s linear infinite`,
          animationDelay: `${Math.random() * 5}s`,
        }}
      />
    ))}
  </div>
);

export default function ChocolateWish() {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);

  // Play Audio on Mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch((e) => console.log("Autoplay prevented:", e));
    }
  }, []);

  const toggleMute = (e) => {
    e.stopPropagation();
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(audioRef.current.muted);
    }
  };

  return (
    // Main Container fixed to viewport height
    <div className="h-[100dvh] w-full bg-gradient-to-b from-amber-50 via-orange-50 to-rose-100 relative font-sans select-none overflow-hidden">
      <style>{styles}</style>
      
      {/* Background Audio */}
      <audio ref={audioRef} src="/audio/tareef_karu_kya_uski.._jisne_tumhe_banaya .mp3" loop />
      
      <FloatingWrappers />

      {/* Mute Button (Fixed to top right) */}
      <button 
        onClick={toggleMute}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition-colors z-50 shadow-sm"
      >
        {isMuted ? <VolumeX className="w-5 h-5 text-amber-800"/> : <Volume2 className="w-5 h-5 text-amber-800"/>}
      </button>

      {/* Scrollable Inner Container for Mobile Safety */}
      <div className="w-full h-full overflow-y-auto no-scrollbar flex flex-col items-center py-6 px-4">

        {/* Header Label */}
        <div className="flex items-center gap-2 opacity-60 animate-fade z-20 shrink-0 mb-6">
          <div className="h-px w-6 bg-amber-700"></div>
          <p className="text-[10px] font-bold text-amber-900 tracking-[0.3em] uppercase">
            The Wish
          </p>
          <div className="h-px w-6 bg-amber-700"></div>
        </div>

        {/* Main Content Group */}
        <div className="flex-1 flex flex-col items-center justify-center w-full animate-fade">
          
          {/* POLAROID CARD */}
          <div className="relative bg-white p-3 pb-12 rounded shadow-2xl -rotate-2 w-full max-w-[280px] mb-8 transition-transform duration-500 hover:rotate-0">
             {/* Tape */}
             <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-4 bg-amber-100/50 border border-amber-200/50 shadow-sm z-20 rotate-1"></div>

             {/* Image Container */}
             <div className="relative aspect-[3/4] w-full bg-gray-100 overflow-hidden border border-gray-200">
                <img
                  src="/images/ours.jpg"
                  alt="Us"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>
             </div>

             {/* Handwritten Caption */}
             <div className="absolute bottom-3 left-0 right-0 text-center px-2">
                <p className="text-xl text-gray-600 font-hand opacity-90 rotate-1 leading-tight">
                  I just crave for my chocolate, my Shree.
                </p>
             </div>
          </div>

          {/* TEXT CONTENT */}
          <div className="text-center max-w-xs space-y-4 mb-8">
             <div className="flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <h1 className="text-2xl font-serif text-amber-900">
                  Happy Chocolate Day 🍫
                </h1>
                <Sparkles className="w-4 h-4 text-amber-500" />
             </div>

             <p className="text-sm text-amber-800/80 leading-relaxed font-light">
               Not everything sweet reaches on the first try.<br/>
               But some things are always worth trying again.
             </p>

             <p className="text-base font-serif text-amber-900 italic">
               "This one was for you."
             </p>
          </div>

          {/* BUTTON */}
          <button
            onClick={() => navigate("/")}
            className="group flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-sm shadow-lg shadow-amber-200 active:scale-95 transition-all mb-4"
          >
            <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
            Back Home
          </button>

        </div>

        {/* Footer */}
        <div className="mt-auto pt-4 text-rose-900/40 text-[10px] tracking-widest uppercase flex flex-col items-center gap-1 shrink-0">
          <span>created by <b className="text-rose-900/60">Swarnadip</b> for <b className="text-rose-900/60">Shree</b></span>
          <span className="text-[9px] opacity-70">With Love • 2026</span>
        </div>

      </div>
    </div>
  );
}