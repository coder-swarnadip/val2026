import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Home, Volume2, VolumeX, Sparkles } from "lucide-react";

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
  @keyframes pulseSoft {
    0%,100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }

  .font-hand { font-family: 'Great Vibes', cursive; }
  .animate-fade { animation: fadeUp .8s ease-out forwards; }
  .animate-pulse-soft { animation: pulseSoft 3s infinite ease-in-out; }
  
  /* Hide Scrollbar */
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

/* ---------------- FLOATING FLUFF (Background) ---------------- */
const FloatingFluff = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {Array.from({ length: 15 }).map((_, i) => (
      <div
        key={i}
        className="absolute bg-white rounded-full blur-sm opacity-40"
        style={{
          left: `${Math.random() * 100}%`,
          top: '-10%',
          width: `${Math.random() * 15 + 5}px`,
          height: `${Math.random() * 15 + 5}px`,
          animation: `float ${15 + Math.random() * 10}s linear infinite`,
          animationDelay: `${Math.random() * 5}s`,
        }}
      />
    ))}
  </div>
);

const photos = [
  "/images/her1.jpeg", "/images/her2.jpeg", 
  "/images/her3.jpeg", "/images/her4.jpeg", 
  "/images/her5.jpeg", "/images/her6.jpeg", 
  "/images/her7.jpeg", "/images/her8.jpeg", 
  "/images/her9.jpeg", "/images/her10.jpeg",
];

export default function TeddyDayWish() {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);

  // Play Audio on Mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.35;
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
    <div className="h-[100dvh] w-full bg-gradient-to-b from-rose-50 via-pink-50 to-rose-100 flex flex-col items-center relative overflow-hidden select-none font-sans">
      <style>{styles}</style>
      <audio ref={audioRef} src="/audio/Bawra_Mann_Dekhne_Chala_Ek_Sapna_Swanand_Kirkire_Unplugged_cover_Hazaaron_Khwaishein_Aisi_128k.mp3" loop />
      <FloatingFluff />

      {/* Mute Button */}
      <button 
        onClick={toggleMute}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition-colors z-50 shadow-sm"
      >
        {isMuted ? <VolumeX className="w-5 h-5 text-rose-600"/> : <Volume2 className="w-5 h-5 text-rose-600"/>}
      </button>

      {/* Scrollable Content */}
      <div className="w-full h-full overflow-y-auto no-scrollbar flex flex-col items-center pt-10 pb-20 px-5">

        {/* Header */}
        <div className="text-center animate-fade z-10 mb-8">
           <div className="flex items-center justify-center gap-2 opacity-60 mb-3">
             <div className="h-px w-6 bg-rose-400"></div>
             <p className="text-[10px] font-bold text-rose-500 tracking-[0.3em] uppercase">
               Teddy Day
             </p>
             <div className="h-px w-6 bg-rose-400"></div>
           </div>

           <h1 className="text-3xl font-serif text-rose-900 mb-4 tracking-tight">
             You are my soft place.
           </h1>

           <p className="text-sm text-rose-800/80 max-w-xs leading-relaxed font-light mx-auto">
             Not something I hold.<br/>
             Someone I feel safe with.<br/>
             Someone who feels like <span className="font-hand text-lg text-rose-600">home.</span>
           </p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-sm mb-12 z-10">
          {photos.map((src, i) => (
            <div
              key={i}
              className={`relative bg-white p-2 pb-6 rounded shadow-lg transform transition-transform duration-300 hover:scale-105 animate-fade
                ${i % 2 === 0 ? '-rotate-1' : 'rotate-1'}
              `}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Mini Tape */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-rose-100/50 border border-rose-200/50 shadow-sm z-20"></div>

              <div className="aspect-square overflow-hidden rounded-sm bg-gray-100 border border-gray-100">
                <img
                  src={src}
                  alt={`Her ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Message Card */}
        <div className="relative bg-white/60 backdrop-blur-md rounded-2xl px-8 py-8 shadow-xl max-w-sm text-center animate-fade border border-white/60 mb-10 z-10">
           <Heart className="w-8 h-8 text-rose-500 mx-auto mb-4 fill-rose-200 animate-pulse-soft" />
           
           <p className="text-sm text-rose-900 leading-relaxed font-light">
             I didn’t send you a teddy.<br/>
             Because honestly…<br/>
             <span className="font-medium font-serif text-lg italic block mt-2 mb-2 text-rose-700">
               you already do what one does.
             </span>
             You comfort. You stay.<br/>
             You make things quieter.
           </p>

           <div className="absolute -top-3 -right-3">
             <Sparkles className="w-6 h-6 text-rose-400 animate-pulse" />
           </div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="group relative px-8 py-3 rounded-full bg-gradient-to-r from-rose-400 to-pink-500 text-white font-bold text-sm shadow-lg shadow-rose-200 active:scale-95 transition-all flex items-center gap-2 z-10"
        >
          <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
          Back Home
        </button>

        {/* Footer */}
        <div className="mt-12 text-rose-900/40 text-[10px] tracking-widest uppercase flex flex-col items-center gap-1 z-0">
          <span>created by <b className="text-rose-900/60">Swarnadip</b></span>
          <span className="text-[9px] opacity-70">With Warmth • 2026</span>
        </div>

      </div>
    </div>
  );
}