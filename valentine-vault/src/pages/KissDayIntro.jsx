import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight, Volume2, VolumeX, Gift, ChevronRight, Heart } from "lucide-react";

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
  @keyframes heartbeat {
    0%, 100% { transform: scale(1); }
    15% { transform: scale(1.1); }
    30% { transform: scale(1); }
    45% { transform: scale(1.1); }
    60% { transform: scale(1); }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(30px); }
    to { opacity: 1; transform: translateX(0); }
  }

  .font-hand { font-family: 'Great Vibes', cursive; }
  .animate-fade { animation: fadeUp 0.8s ease-out forwards; }
  .animate-heart { animation: heartbeat 2s infinite; }
  .animate-slide { animation: slideIn 0.5s ease-out forwards; }
  
  /* Hide Scrollbar */
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

/* ---------------- FLOATING HEARTS ---------------- */
const FloatingHearts = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {Array.from({ length: 15 }).map((_, i) => (
      <div
        key={i}
        className="absolute text-rose-300 opacity-60"
        style={{
          left: `${Math.random() * 100}%`,
          top: '-10%',
          fontSize: `${Math.random() * 20 + 10}px`,
          animation: `float ${15 + Math.random() * 8}s linear infinite`,
          animationDelay: `${Math.random() * 5}s`,
        }}
      >
        💋
      </div>
    ))}
  </div>
);

/* ---------------- DATA ---------------- */
const memories = [
  {
    title: "The peaceful chaos",
    text: "that was the morning I crave the most. Just you, me, and the peace.",
    img: "/images/peaceful-chaos.jpeg"
  },
  {
    title: "Against All Odds",
    text: "Even when the world was against us, I couldn't stay away.",
    img: "/images/second-kiss.jpeg"
  },
  {
    title: "The Best Days",
    text: "came back maybe just to say goodbye properly.",
    img: "/images/jan28-kiss.jpeg"
  },
  {
    title: "Dreamlike",
    text: "When you were totally mine, and I was totally yours.",
    img: "/images/jan29-kiss.jpeg"
  },
];

export default function KissDayIntro() {
  const navigate = useNavigate();
  const audioRef = useRef(null);

  const [stage, setStage] = useState(0); 
  const [index, setIndex] = useState(0); 
  const [isMuted, setIsMuted] = useState(false);

  const startExperience = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(() => {});
    }
    setStage(1);
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(audioRef.current.muted);
    }
  };

  const nextMemory = () => {
    if (index < memories.length - 1) {
      setIndex(prev => prev + 1);
    } else {
      navigate("/kiss/wish"); // Go to Final Wish Stage
    }
  };

  return (
    // Main Container: Fixed height, allows inner scrolling
    <div className="h-[100dvh] w-full bg-gradient-to-b from-rose-50 via-pink-50 to-rose-100 flex flex-col items-center relative overflow-hidden font-sans select-none text-rose-900">
      <style>{styles}</style>
      <audio ref={audioRef} src="/audio/Aahista_-_Lyrical_Laila_Majnu_Arijit_Singh_&_Jonita_Gandhi_Avinash_T_&_Tripti_D_Imtiaz_Ali_128k.mp3" loop />
      <FloatingHearts /> 

      {/* Header Label */}
      <div className="absolute top-6 flex items-center gap-2 opacity-60 animate-fade z-20">
        <div className="h-px w-6 bg-rose-400"></div>
        <p className="text-[10px] font-bold text-rose-900 tracking-[0.3em] uppercase">
          Chapter Six
        </p>
        <div className="h-px w-6 bg-rose-400"></div>
      </div>

      {/* Mute Button */}
      <button 
        onClick={toggleMute}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition-colors z-50 shadow-sm"
      >
        {isMuted ? <VolumeX className="w-5 h-5 text-rose-800"/> : <Volume2 className="w-5 h-5 text-rose-800"/>}
      </button>

      {/* Scrollable Inner Container */}
      <div className="w-full h-full overflow-y-auto no-scrollbar z-10 flex flex-col items-center">
        
        <div className="min-h-full w-full flex flex-col items-center justify-center p-6 pt-24 pb-20">

          {/* ================= STAGE 0: GIFT BOX ================= */}
          {stage === 0 && (
            <div className="flex flex-col items-center animate-fade">
               <h1 className="text-2xl font-serif text-rose-900 mb-8 tracking-wide opacity-80 text-center">
                  A touch of love...
               </h1>
               <div onClick={startExperience} className="relative cursor-pointer group">
                  <div className="absolute inset-0 bg-rose-400 rounded-full blur-xl opacity-20 group-hover:opacity-40 animate-pulse"></div>
                  <div className="relative bg-white/60 backdrop-blur-sm p-8 rounded-full shadow-2xl border border-white/80 group-active:scale-95 transition-transform">
                     <Gift className="w-14 h-14 text-rose-600 animate-heart" />
                  </div>
                  <p className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-max text-xs text-rose-800 font-bold uppercase tracking-[0.2em] animate-bounce">
                     Tap to Unwrap
                  </p>
               </div>
            </div>
          )}

          {/* ================= STAGE 1: FIRST KISS (Real) ================= */}
          {stage === 1 && (
            <div className="flex flex-col items-center animate-fade w-full max-w-md">
               
               {/* Polaroid */}
               <div className="relative bg-white p-3 pb-12 rounded shadow-2xl rotate-1 w-[85vw] max-w-[320px] transition-transform duration-700 hover:rotate-0">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-6 bg-white/30 backdrop-blur-sm border-l border-r border-white/40 rotate-1 shadow-sm z-20"></div>
                  <div className="relative w-full aspect-[4/3] bg-gray-100 overflow-hidden border border-gray-200">
                     <img src="/images/first-kiss-tista.jpeg" alt="First Kiss" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute bottom-4 left-0 right-0 text-center">
                     <p className="text-2xl text-gray-600 font-hand opacity-90">Finally...</p>
                  </div>
               </div>

               <div className="mt-8 text-center space-y-4 px-4">
                  <p className="text-lg font-serif text-rose-900 italic">
                    "The sands of Tista River..."
                  </p>
                  <p className="text-rose-800/80 text-sm leading-relaxed">
                    After a 5km walk, the waiting ended.<br/>
                    No screens, no distance.<br/>
                    <span className="font-bold text-rose-900">Just us.</span>
                  </p>
               </div>

               <button
                 onClick={() => setStage(2)}
                 className="mt-8 w-12 h-12 flex items-center justify-center rounded-full bg-white/80 border border-rose-200 shadow-lg text-rose-600 active:scale-95 transition-all shrink-0"
               >
                 <ArrowRight className="w-5 h-5" />
               </button>
            </div>
          )}

          {/* ================= STAGE 2: VIRTUAL KISS (The Wait) ================= */}
          {stage === 2 && (
            <div className="flex flex-col items-center animate-fade w-full max-w-md">
               
               <div className="relative bg-white p-3 pb-12 rounded shadow-xl -rotate-1 w-[75vw] max-w-[280px]">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-rose-100/50 border border-rose-200/50 shadow-sm z-20 -rotate-1"></div>
                  <div className="relative w-full aspect-square bg-gray-100 overflow-hidden border border-gray-200">
                     <img src="/images/virtual-kiss-1.jpeg" alt="Virtual Kiss" className="w-full h-full object-cover grayscale-[0.2]" />
                  </div>
                  <div className="absolute bottom-4 left-0 right-0 text-center">
                     <p className="text-xl text-gray-500 font-hand opacity-90">The craving...</p>
                  </div>
               </div>

               <div className="mt-8 text-center space-y-4 px-6">
                  <p className="text-rose-800/80 text-sm leading-relaxed">
                    Before the touch, there were 2 long months.<br/>
                    Just pixels and longing on video calls.<br/>
                    We kissed the screens, wishing they were skin.
                  </p>
               </div>

               <button
                 onClick={() => setStage(3)}
                 className="mt-8 w-12 h-12 flex items-center justify-center rounded-full bg-white/80 border border-rose-200 shadow-lg text-rose-600 active:scale-95 transition-all shrink-0"
               >
                 <ArrowRight className="w-5 h-5" />
               </button>
            </div>
          )}

          {/* ================= STAGE 3: SLIDESHOW (Later Kisses) ================= */}
          {stage === 3 && (
            <div className="flex flex-col items-center animate-fade w-full max-w-md">
               
               <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="w-4 h-4 text-rose-500" />
                  <h2 className="text-sm font-bold text-rose-800 uppercase tracking-widest">
                    Stolen Moments
                  </h2>
                  <Sparkles className="w-4 h-4 text-rose-500" />
               </div>

               {/* Dynamic Card - Touch Friendly Size */}
               <div key={index} className="animate-slide relative w-full max-w-[260px] bg-white p-2 pb-6 rounded shadow-lg">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-4 bg-rose-100/50 border border-rose-200/50 shadow-sm z-20"></div>
                  <div className="w-full bg-rose-50 p-2 border border-rose-100 mb-3 rounded-sm shadow-inner flex items-center justify-center h-[200px]">
                     <img 
                       src={memories[index].img} 
                       alt={memories[index].title} 
                       className="w-full h-full object-cover rounded-sm" 
                     />
                  </div>
                  <div className="px-1 text-center">
                     <h3 className="font-serif text-base text-rose-900 mb-1">{memories[index].title}</h3>
                     <p className="text-xs text-gray-600 font-hand text-lg opacity-90 leading-tight mt-2">
                       "{memories[index].text}"
                     </p>
                  </div>
               </div>

               <div className="mt-8 flex flex-col items-center gap-4 w-full">
                  <div className="flex gap-2">
                    {memories.map((_, i) => (
                      <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === index ? 'bg-rose-600 w-3' : 'bg-rose-200'}`} />
                    ))}
                  </div>

                  <button
                    onClick={nextMemory}
                    className="group w-[80%] max-w-[200px] py-3 rounded-full bg-gradient-to-r from-rose-400 to-pink-500 text-white font-bold text-sm shadow-lg shadow-rose-200 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    {index === memories.length - 1 ? "One Last Kiss..." : "Next Memory"}
                    <ChevronRight className="w-4 h-4" />
                  </button>
               </div>
            </div>
          )}

        </div>
      </div>

      {/* Footer - Fixed to bottom */}
      <div className="absolute bottom-6 text-rose-900/40 text-[10px] tracking-widest uppercase flex flex-col items-center gap-1 animate-fade pointer-events-none w-full text-center z-20">
        <span>created by <b className="text-rose-900/60">Swarnadip</b></span>
        <span className="text-[9px] opacity-70">With Love • 2026</span>
      </div>

    </div>
  );
}