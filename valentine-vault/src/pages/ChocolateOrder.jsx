import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, Volume2, VolumeX } from "lucide-react";

/* ---------------- STYLES (Consistent Aesthetic) ---------------- */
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
  
  /* Hide Scrollbar */
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

/* ---------------- FLOATING WRAPPERS (Background) ---------------- */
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

const chocolates = [
  { name: "Silk Fruit & Nut", value: "Cadbury Dairy Milk Silk Fruit and Nut", img: "/images/fan.jpg" },
  { name: "Silk Oreo", value: "Cadbury Dairy Milk Silk Oreo", img: "/images/ore.jpg" },
  { name: "Silk Hazelnut", value: "Cadbury Dairy Milk Silk Hazelnut", img: "/images/h.jpg" },
  { name: "Silk Plum Cake", value: "Cadbury Dairy Milk Silk Desserts Plum Cake", img: "/images/pc.jpg" },
  { name: "Silk Roast Almond", value: "Cadbury Dairy Milk Silk Roast Almond", img: "/images/ra.jpg" },
];

export default function ChocolateOrder() {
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

  const sendChoiceSilently = (choice) => {
    const formUrl =
      "https://docs.google.com/forms/d/e/1FAIpQLSdJ8OJqwUDcfi0yUwY5Cj73UWu7EGJjTJpeuT8K5rf259SgLA/formResponse";

    const formData = new FormData();
    formData.append("entry.184292966", choice);

    fetch(formUrl, {
      method: "POST",
      mode: "no-cors",
      body: formData,
    });
  };

  const chooseChocolate = (choice) => {
    sendChoiceSilently(choice);
    navigate("/chocolate/wait");
  };

  return (
    <div className="h-[100dvh] w-full bg-gradient-to-b from-amber-50 via-orange-50 to-rose-100 flex flex-col items-center relative font-sans overflow-hidden select-none">
      <style>{styles}</style>
      
      {/* Background Audio */}
      <audio ref={audioRef} src="/audio/chocolate-day.mp3" loop />
      
      <FloatingWrappers />

      {/* Header Label */}
      <div className="absolute top-6 flex items-center gap-2 opacity-60 animate-fade z-20">
        <div className="h-px w-6 bg-amber-700"></div>
        <p className="text-[10px] font-bold text-amber-900 tracking-[0.3em] uppercase">
          for <b>Shree</b>
        </p>
        <div className="h-px w-6 bg-amber-700"></div>
      </div>

      {/* Mute Button */}
      <button 
        onClick={toggleMute}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition-colors z-50 shadow-sm"
      >
        {isMuted ? <VolumeX className="w-5 h-5 text-amber-800"/> : <Volume2 className="w-5 h-5 text-amber-800"/>}
      </button>

      {/* Main Content Area (Scrollable) */}
      <div className="w-full h-full pt-24 pb-12 px-6 overflow-y-auto no-scrollbar z-10 flex flex-col items-center animate-fade">
        
        <h1 className="text-3xl font-serif text-amber-900 mb-2 text-center">
          Pick one.
        </h1>
        <p className="text-sm text-amber-800/70 mb-8 text-center max-w-xs font-hand text-xl">
         only for you, shree. each one handpicked with love... 
        </p>

        {/* Chocolate Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 w-full max-w-sm pb-10">
          {chocolates.map((c, i) => (
            <button
              key={c.name}
              onClick={() => chooseChocolate(c.value)}
              className={`relative bg-white p-2 pb-4 rounded shadow-lg transition-transform duration-300 hover:scale-105 active:scale-95
                ${i % 2 === 0 ? '-rotate-1' : 'rotate-1'}
              `}
            >
              {/* Tape Effect */}
              <div className={`absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-amber-100/50 border border-amber-200/50 shadow-sm z-20 ${i % 2 === 0 ? 'rotate-2' : '-rotate-2'}`}></div>

              {/* Image Container */}
              <div className="w-full aspect-square bg-gray-50 p-2 border border-gray-100 mb-2 rounded-sm shadow-inner flex items-center justify-center">
                <img
                  src={c.img}
                  alt={c.name}
                  className="w-full h-full object-contain drop-shadow-sm"
                />
              </div>

              {/* Text */}
              <div className="flex items-center justify-center gap-1">
                <Sparkles className="w-2 h-2 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                <p className="text-xs font-serif text-amber-900 text-center leading-tight">
                  {c.name}
                </p>
                <Sparkles className="w-2 h-2 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </button>
          ))}
        </div>

      </div>

      {/* Footer */}
      <div className="absolute bottom-6 text-rose-900/40 text-[10px] tracking-widest uppercase flex flex-col items-center gap-1 animate-fade delay-700">
        <span>created by <b className="text-rose-900/60">Swarnadip</b> for <b className="text-rose-900/60">Shree</b></span>
        <span className="text-[9px] opacity-70">With Love • 2026</span>
      </div>

    </div>
  );
}