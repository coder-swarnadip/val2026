import { useNavigate } from "react-router-dom";
import { Home, Star, Sparkles } from "lucide-react";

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
  @keyframes pulse-soft {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.8; transform: scale(1.05); }
  }

  .font-hand { font-family: 'Great Vibes', cursive; }
  .animate-fade { animation: fadeUp 1s ease-out forwards; }
  .animate-pulse-soft { animation: pulse-soft 3s infinite ease-in-out; }
  
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

/* ---------------- FLOATING PARTICLES ---------------- */
const FloatingParticles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {Array.from({ length: 15 }).map((_, i) => (
      <div
        key={i}
        className="absolute bg-rose-300/40 rounded-full blur-[1px]"
        style={{
          left: `${Math.random() * 100}%`,
          top: '-10%',
          width: `${Math.random() * 6 + 3}px`,
          height: `${Math.random() * 6 + 3}px`,
          animation: `float ${18 + Math.random() * 10}s linear infinite`,
          animationDelay: `${Math.random() * 5}s`,
        }}
      />
    ))}
  </div>
);

export default function PromiseReveal() {
  const navigate = useNavigate();

  return (
    <div className="h-[100dvh] w-full bg-gradient-to-b from-slate-50 via-rose-50 to-slate-100 flex flex-col items-center relative overflow-hidden font-sans select-none text-slate-800">
      <style>{styles}</style>
      <FloatingParticles />

      {/* Header Label */}
      <div className="absolute top-6 flex items-center gap-2 opacity-60 animate-fade z-20">
        <div className="h-px w-6 bg-slate-400"></div>
        <p className="text-[10px] font-bold text-slate-600 tracking-[0.3em] uppercase">
          The Promise
        </p>
        <div className="h-px w-6 bg-slate-400"></div>
      </div>

      {/* Main Scrollable Container */}
      <div className="w-full h-full overflow-y-auto no-scrollbar flex flex-col items-center pt-24 pb-12 px-6 z-10">
        
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-sm animate-fade">
          
          {/* Top Icon */}
          <div className="mb-6 p-4 bg-white/60 rounded-full shadow-md border border-white/50 backdrop-blur-sm">
             <Star className="w-8 h-8 text-rose-400 fill-rose-100 animate-pulse-soft" />
          </div>

          {/* THE PROMISE CARD */}
          <div className="relative bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/60 mb-10 w-full text-center">
             
             {/* Decorative Corners */}
             <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-rose-300/50 rounded-tl-md"></div>
             <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-rose-300/50 rounded-tr-md"></div>
             <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-rose-300/50 rounded-bl-md"></div>
             <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-rose-300/50 rounded-br-md"></div>

             <h1 className="text-2xl font-serif text-slate-800 mb-6 tracking-wide">
               My Solemn Promise
             </h1>

             <div className="space-y-4 text-sm text-slate-600 leading-relaxed font-light">
               <p>
                 Based on everything that has happened...
               </p>
               <p className="font-medium text-slate-700">
                 I promise to work on the flaws that hurt you. I promise to build myself into the person you can rely on again.
               </p>
               <p>
                 And I promise to keep the door open, always waiting for the day you feel safe to walk through it again.
               </p>
             </div>

             <div className="w-16 h-px bg-slate-200 mx-auto my-6"></div>

             <div className="relative inline-block">
                <Sparkles className="absolute -top-3 -right-6 w-4 h-4 text-rose-400 opacity-70 animate-pulse" />
                <p className="font-hand text-2xl text-rose-500">
                  I'll wait, Shree.
                </p>
             </div>
          </div>

          {/* Back Button */}
          <button
            onClick={() => navigate("/")}
            className="group flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-slate-800 text-white font-bold text-sm shadow-lg active:scale-95 transition-all duration-300 hover:bg-slate-700 hover:shadow-xl"
          >
            <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
            Back Home
          </button>

        </div>

        {/* Footer */}
        <div className="mt-auto pt-8 text-slate-400 text-[9px] tracking-widest uppercase flex flex-col items-center gap-1 shrink-0">
          <span>created by <b className="text-slate-500">Swarnadip</b> for <b className="text-slate-500">Shree</b></span>
          <span className="text-[8px] opacity-70">With Hope • 2026</span>
        </div>

      </div>
    </div>
  );
}