import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react"; 

// --- 1. Falling Petals (Optimized for Mobile Performance) ---
const FallingPetals = () => {
  // Reduced count slightly for mobile performance
  const petals = Array.from({ length: 15 });
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {petals.map((_, i) => (
        <div
          key={i}
          className="absolute opacity-80 rounded-tl-[100%] rounded-br-[100%]"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-10%',
            width: `${Math.random() * 10 + 10}px`, // Slightly smaller petals
            height: `${Math.random() * 10 + 10}px`,
            backgroundColor: Math.random() > 0.5 ? '#ffb7b2' : '#ff9e99',
            animation: `float ${10 + Math.random() * 10}s linear infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fadeInUp 1s ease-out forwards; }
        .delay-200 { animation-delay: 200ms; }
        .delay-500 { animation-delay: 500ms; }
        .delay-700 { animation-delay: 700ms; }
      `}</style>
    </div>
  );
};

export default function RoseDayWish() {
  const [stage, setStage] = useState(0); 
  const [isFading, setIsFading] = useState(false);
  const navigate = useNavigate();
  const audioRef = useRef(null);

  const handleNextStage = (nextStage) => {
    setIsFading(true);
    setTimeout(() => {
      setStage(nextStage);
      setIsFading(false);
    }, 600);
  };

  useEffect(() => {
    if (stage === 1 && audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch((e) => console.log("Audio play prevented:", e));
    }
  }, [stage]);

  return (
    // Changed min-h-screen to h-[100dvh] for mobile browser bar support
    <div className="h-[100dvh] w-full bg-gradient-to-b from-rose-50 via-pink-50 to-rose-100 flex items-center justify-center px-4 relative overflow-hidden font-sans touch-manipulation">
      
      <FallingPetals />
      <audio ref={audioRef} src="/audio/kho-gaye-hum-kahan-acoustic.mp3" loop />

      {/* Main Container - Optimized max-width and margins */}
      <div 
        className={`relative z-10 w-full max-w-[90%] md:max-w-md transition-all duration-700 ease-in-out transform ${
          isFading ? 'opacity-0 translate-y-4 scale-95' : 'opacity-100 translate-y-0 scale-100'
        }`}
      >
        <div className="bg-white/40 backdrop-blur-md border border-white/60 p-6 md:p-10 rounded-3xl shadow-2xl text-center min-h-[50vh] md:min-h-[60vh] flex flex-col justify-center items-center">

          {/* ================= STAGE 0: WELCOME ================= */}
          {stage === 0 && (
            <div className="w-full py-4">
               <p className="text-[10px] md:text-xs font-bold text-rose-400 tracking-[0.3em] uppercase mb-6 animate-pulse">
                 For Shree
               </p>
               
               <h1 className="text-xl md:text-2xl text-rose-900 font-serif italic leading-relaxed mb-8">
                 "Before anything else,<br/>there is something<br/>I want you to see..."
               </h1>

               <button
                 onClick={() => handleNextStage(1)}
                 className="group relative px-6 py-3 rounded-full bg-white/50 border border-rose-200 text-rose-800 text-sm active:scale-95 transition-all duration-200 shadow-sm"
               >
                 Open <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">→</span>
               </button>
            </div>
          )}

          {/* ================= STAGE 1: STORY (Mobile Optimized Grid) ================= */}
          {stage === 1 && (
            <div 
              className="w-full cursor-pointer group select-none"
            >
              {/* Photo Scatter Grid - Adjusted height and gaps for mobile */}
              <div className="grid grid-cols-2 gap-2 md:gap-3 mb-6 relative">
                {["shree1", "shree2", "shree3", "shree4"].map((img, index) => (
                  <div 
                    key={img} 
                    className={`bg-white p-1 shadow-md rounded-lg transform transition-transform duration-700
                      ${index === 0 ? '-rotate-3' : ''} 
                      ${index === 1 ? 'rotate-2 translate-y-1' : ''} 
                      ${index === 2 ? 'rotate-1' : ''} 
                      ${index === 3 ? '-rotate-2 -translate-y-1' : ''}
                    `}
                  >
                    {/* Reduced height on mobile to h-24, h-32 on desktop */}
                    <img
                      src={`/images/${img}.jpg`}
                      alt="Memory"
                      className="w-full h-24 md:h-32 object-cover rounded"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-3 font-serif text-rose-900 px-2">
                <p className="text-base md:text-lg italic leading-relaxed">
                  "Somewhere between words and silence, I stopped scrolling..."
                </p>
                <p className="text-xs md:text-sm font-light text-rose-700">
                   And without realizing when,<br/>I started noticing <b>you</b>.
                </p>
              </div>

              <div className="mt-6 flex flex-col items-center animate-bounce opacity-60"  onClick={() => handleNextStage(2)}>
                <span className="text-[10px] text-rose-500 uppercase tracking-widest mb-1">Tap to continue</span>
                <Heart className="w-4 h-4 text-rose-400 fill-rose-200" />
              </div>
            </div>
          )}

          {/* ================= STAGE 2: WISH ================= */}
          {stage === 2 && (
            <div className="w-full py-4">
              <div className="mb-4 text-5xl md:text-6xl animate-pulse">🌹</div>
              
              <h1 className="text-2xl md:text-3xl font-serif text-rose-800 mb-4 animate-fade-in-up">
                Happy Rose Day,<br/> <span className="text-rose-600 font-bold not-italic">Shree</span>
              </h1>

              <div className="text-rose-900 leading-relaxed font-serif text-base md:text-lg opacity-90 animate-fade-in-up delay-200 px-1">
                <p>If I could, I’d give you all the roses in the world,</p>
                <p className="font-semibold text-rose-600 my-2">but for now...</p>
                <p>this carries all my love for you.</p>
                <p className="mt-4 italic text-sm md:text-base">Happy Rose Day, my heart, my love, <b>My SHREE</b></p>
              </div>

              <button
                onClick={() => navigate("/")}
                className="mt-8 w-full md:w-auto px-8 py-3 rounded-full bg-rose-500 text-white text-sm font-bold tracking-wide shadow-lg active:bg-rose-600 active:scale-95 transition-all duration-200 animate-fade-in-up delay-500"
              >
                Continue Journey →
              </button>
            </div>
          )}

        </div>
      </div>
      
      {/* Footer - Moved up slightly so it doesn't get cut off on small screens */}
     <div className="absolute bottom-6 text-rose-900/40 text-[10px] tracking-widest uppercase flex flex-col items-center gap-1 animate-fade-up delay-700">
        <span>created by <b className="text-rose-900/60">Swarnadip</b> for <b className="text-rose-900/60">Shree</b></span>
        <span className="text-[9px] opacity-70">With Love • 2026</span>
      </div>
      
    </div>
  );
}