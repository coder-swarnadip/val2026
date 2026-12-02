import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Volume2, VolumeX, Sparkles, Heart, Home } from "lucide-react";

/* ---------------- STYLES ---------------- */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Great+Vibes&display=swap');

  @keyframes float {
    0% { transform: translateY(0) rotate(0deg); opacity: 0.6; }
    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes popIn {
    0% { transform: scale(0); opacity: 0; }
    60% { transform: scale(1.1); opacity: 1; }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes bigKiss {
    0% { transform: scale(0.5); opacity: 0; }
    50% { transform: scale(10); opacity: 1; }
    80% { transform: scale(12) rotate(-10deg); opacity: 1; }
    100% { transform: scale(15); opacity: 0; }
  }
  @keyframes shakeScreen {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-10px) rotate(-5deg); }
    75% { transform: translateX(10px) rotate(5deg); }
  }

  .font-hand { font-family: 'Great Vibes', cursive; }
  .animate-fade { animation: fadeUp 0.8s ease-out forwards; }
  .animate-pop { animation: popIn 0.5s ease-out forwards; }
  .animate-big-kiss { animation: bigKiss 1.5s ease-in-out forwards; }
  .animate-shake-screen { animation: shakeScreen 0.5s ease-in-out; }
  
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

/* ---------------- FLOATING PARTICLES ---------------- */
const FloatingParticles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {Array.from({ length: 15 }).map((_, i) => (
      <div
        key={i}
        className="absolute bg-rose-400/30 rounded-full blur-[2px]"
        style={{
          left: `${Math.random() * 100}%`,
          top: '-10%',
          width: `${Math.random() * 8 + 4}px`,
          height: `${Math.random() * 8 + 4}px`,
          animation: `float ${15 + Math.random() * 10}s linear infinite`,
          animationDelay: `${Math.random() * 5}s`,
        }}
      />
    ))}
  </div>
);

export default function KissDayWish() {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  
  const [stage, setStage] = useState(0); // 0: Music, 1: Screenshots, 2: Animation, 3: Final
  const [isMuted, setIsMuted] = useState(false);
  const [showBigKiss, setShowBigKiss] = useState(false);

  // Play audio when interaction starts
  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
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

  const handleKiss = () => {
    setStage(2); // Hide UI elements temporarily
    setShowBigKiss(true);
    
    // Play a kissing sound effect if you have one, or just visual
    // After animation ends, show final message
    setTimeout(() => {
      setShowBigKiss(false);
      setStage(3);
    }, 1500);
  };

  return (
    <div className={`h-[100dvh] w-full bg-gradient-to-b from-rose-50 via-pink-50 to-rose-100 flex flex-col items-center justify-center relative overflow-hidden font-sans select-none text-rose-900 ${showBigKiss ? 'animate-shake-screen' : ''}`}>
      <style>{styles}</style>
      
      {/* Background Audio */}
      <audio ref={audioRef} src="/audio/kiss-day-bgm.mp3" loop />
      <FloatingParticles />

      {/* Mute Button */}
      <button 
        onClick={toggleMute}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition-colors z-50 shadow-sm"
      >
        {isMuted ? <VolumeX className="w-5 h-5 text-rose-600"/> : <Volume2 className="w-5 h-5 text-rose-600"/>}
      </button>

      {/* ================= STAGE 0: MUSIC INTRO ================= */}
      {stage === 0 && (
        <div className="flex flex-col items-center animate-fade z-10 text-center px-6">
          <div className="mb-6 p-4 bg-white/60 rounded-full shadow-lg border border-white/50">
             <Heart className="w-8 h-8 text-rose-500 fill-rose-200 animate-pulse" />
          </div>
          <h1 className="text-2xl font-serif text-rose-900 mb-2">Just one quiet moment.</h1>
          <p className="text-sm text-rose-700/70 mb-8 max-w-xs">
            Let the distance disappear the way it always did.
          </p>
          
          <button 
            onClick={startMusic}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-rose-400 to-pink-500 text-white font-bold shadow-lg active:scale-95 transition-all"
          >
            Go...
          </button>
        </div>
      )}

      {/* ================= STAGE 1: VIRTUAL KISS (Screenshots) ================= */}
      {stage === 1 && (
        <div className="w-full h-full flex flex-col items-center justify-center z-10 pt-10 pb-10 px-4 animate-fade">
           
           <h2 className="text-xl font-serif text-rose-900 mb-6 text-center">Distance was never stronger than us...</h2>

           {/* Dual Phone Mockup */}
           <div className="flex items-center justify-center gap-2 mb-10 w-full max-w-md">
              {/* My View */}
              <div className="relative w-1/2 aspect-[9/16] bg-black rounded-xl overflow-hidden shadow-2xl border-2 border-gray-800 transform -rotate-3">
                 <img src="/images/virtual-my-view.jpeg" alt="My View" className="w-full h-full object-cover opacity-90" />
                 {/* Picture-in-Picture placeholder (optional) */}
                
              </div>

              {/* Her View */}
              <div className="relative w-1/2 aspect-[9/16] bg-black rounded-xl overflow-hidden shadow-2xl border-2 border-gray-800 transform rotate-3 mt-4">
                 <img src="/images/virtual-her-view.jpeg" alt="Her View" className="w-full h-full object-cover opacity-90" />
                
              </div>
           </div>

           <button 
             onClick={handleKiss}
             className="w-full max-w-xs py-4 rounded-xl bg-rose-500 text-white font-bold text-lg shadow-xl shadow-rose-200 active:scale-95 transition-all animate-pop flex items-center justify-center gap-2"
           >
             <Sparkles className="w-5 h-5 text-yellow-200" />
             Come closer
             <Sparkles className="w-5 h-5 text-yellow-200" />
           </button>
        </div>
      )}

      {/* ================= ANIMATION OVERLAY ================= */}
      {showBigKiss && (
        <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
           <div className="text-[150px] animate-big-kiss drop-shadow-2xl">
             💋
           </div>
        </div>
      )}

      {/* ================= STAGE 3: FINAL WISH ================= */}
      {stage === 3 && (
        <div className="flex flex-col items-center animate-pop z-10 text-center px-6">
           <div className="text-6xl mb-4 animate-bounce">😘</div>
           
           <h1 className="text-3xl font-hand text-rose-600 mb-2">Muah!</h1>
           <p className="text-lg font-serif text-rose-900 mb-2">Happy Kiss Day, My Love!</p>
           
           <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-rose-200 shadow-lg max-w-xs mb-8">
             <p className="text-sm text-rose-800/90 leading-relaxed font-light">
               I may not be there to kiss your forehead today, but my heart is always holding yours.
               <br/><br/>
               <span className="font-medium">Sending you a huge, cute, virtual kiss!</span>
             </p>
           </div>

           <button
             onClick={() => navigate("/")}
             className="group flex items-center gap-2 px-8 py-3 rounded-full bg-white border border-rose-200 text-rose-700 font-bold text-sm shadow-md active:scale-95 transition-all"
           >
             <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
             Back Home
           </button>
        </div>
      )}

    </div>
  );
}