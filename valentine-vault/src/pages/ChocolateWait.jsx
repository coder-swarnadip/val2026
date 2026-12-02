import { useNavigate } from "react-router-dom";
import { Home, Truck, Heart, Wind, Check, Clock } from "lucide-react";
import { useState } from "react";

/* ---------------- STYLES ---------------- */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Great+Vibes&display=swap');

  @keyframes float {
    0% { transform: translateY(0) rotate(0deg); opacity: 0.7; }
    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
  }
  @keyframes drive {
    0% { transform: translateX(-10px) translateY(0px); }
    50% { transform: translateX(10px) translateY(-2px); }
    100% { transform: translateX(-10px) translateY(0px); }
  }
  @keyframes bump {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-3px); }
  }
  @keyframes wind {
    0% { transform: translateX(20px); opacity: 0; }
    50% { opacity: 1; }
    100% { transform: translateX(-20px); opacity: 0; }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .font-hand { font-family: 'Great Vibes', cursive; }
  .animate-float { animation: float 12s linear infinite; }
  .animate-drive { animation: drive 3s ease-in-out infinite; }
  .animate-bump { animation: bump 0.5s linear infinite; }
  .animate-wind { animation: wind 1.5s linear infinite; }
  .animate-fade { animation: fadeUp 0.8s ease-out forwards; }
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

/* ---------------- COMPONENT ---------------- */
export default function ChocolateWait() {
  const navigate = useNavigate();
  const [showNoMessage, setShowNoMessage] = useState(false);

  const handleNo = () => {
    setShowNoMessage(true);
    setTimeout(() => setShowNoMessage(false), 3000);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-amber-50 via-orange-50 to-rose-100 flex flex-col items-center justify-center px-6 text-center relative overflow-hidden font-sans select-none">
      <style>{styles}</style>
      <FloatingWrappers />

      {/* Header Label */}
      <div className="absolute top-6 flex items-center gap-2 opacity-60 animate-fade z-20">
        <div className="h-px w-6 bg-amber-700"></div>
        <p className="text-[10px] font-bold text-amber-900 tracking-[0.3em] uppercase">
            Delivering Love
        </p>
        <div className="h-px w-6 bg-amber-700"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center animate-fade">
        
        {/* --- CUSTOM DELIVERY ANIMATION --- */}
        <div className="relative w-40 h-32 flex items-center justify-center mb-8">
           
           {/* Wind/Speed lines */}
           <div className="absolute top-1/2 -left-8 animate-wind delay-100">
             <Wind className="w-6 h-6 text-amber-300" />
           </div>
           <div className="absolute bottom-4 -left-4 animate-wind delay-300">
             <Wind className="w-4 h-4 text-amber-300" />
           </div>

           {/* The Truck Container */}
           <div className="relative animate-drive">
              {/* Heart (The Cargo) - Bouncing slightly */}
              <div className="absolute -top-6 left-4 animate-bump">
                 <Heart className="w-8 h-8 text-rose-500 fill-rose-500 drop-shadow-md" />
              </div>
              
              {/* Truck Icon */}
              <Truck className="w-24 h-24 text-amber-800 drop-shadow-xl" strokeWidth={1.5} />
              
              {/* Wheels Spinning Effect (Simple pulsing shadow) */}
              <div className="absolute bottom-1 left-4 w-4 h-4 bg-amber-900/20 blur-sm rounded-full animate-pulse"></div>
              <div className="absolute bottom-1 right-4 w-4 h-4 bg-amber-900/20 blur-sm rounded-full animate-pulse"></div>
           </div>
        </div>

        {/* Text */}
        <h1 className="text-2xl font-serif text-amber-900 mb-4">
          It’s on the way.
        </h1>

        <div className="max-w-xs space-y-2">
          <p className="text-sm text-amber-800/80 leading-relaxed font-light">
            "Sometimes, wait can be sweeter than the surprise."
          </p>
          <p className="text-base text-amber-900 font-hand opacity-90 text-xl">
            "But some promises arrive right on time."
          </p>
        </div>

        {/* Divider */}
        <div className="w-16 h-px bg-amber-200 my-8"></div>

        {/* Confirmation Section */}
        <div className="flex flex-col items-center gap-4 w-full">
            <h2 className="text-lg font-hand text-amber-900">Delivered?</h2>
            
            <div className="flex gap-4">
                {/* YES BUTTON - Primary Action */}
                <button
                  onClick={() => navigate("/chocolate/wish")}
                  className="group flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-200 active:scale-95 transition-all font-bold text-sm hover:scale-105"
                >
                  <Check className="w-4 h-4" />
                  Yes
                </button>

                {/* NO BUTTON - Secondary Action */}
                <button
                  onClick={handleNo}
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/50 border border-amber-200 text-amber-700 font-medium text-sm active:scale-95 transition-all hover:bg-white"
                >
                  <Clock className="w-4 h-4" />
                  Not Yet
                </button>
            </div>

            {/* Hidden Message for "No" */}
            {showNoMessage && (
                <p className="text-xs text-rose-600 animate-pulse mt-2 font-medium">
                    Just a little longer... ❤️
                </p>
            )}
        </div>

      </div>

      {/* Footer */}
      <div className="absolute bottom-6 text-amber-900/30 text-[9px] tracking-widest uppercase flex flex-col items-center gap-1 animate-fade delay-700">
        <span>created by <b className="text-amber-900/50">Swarnadip</b> for <b className="text-amber-900/50">Shree</b></span>
        <span className="text-[8px] opacity-70">With Love • 2026</span>
      </div>

    </div>
  );
}