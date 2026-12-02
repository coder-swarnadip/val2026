import { useNavigate } from "react-router-dom";
import { Sparkles, Key, Stars } from "lucide-react";

/* --- STYLES --- */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cinzel:wght@400;700&display=swap');
  
  @keyframes float { 0% { transform: translateY(0px); } 50% { transform: translateY(-10px); } 100% { transform: translateY(0px); } }
  @keyframes glow { 0% { box-shadow: 0 0 15px #f43f5e; } 50% { box-shadow: 0 0 35px #f43f5e, 0 0 10px #fb7185; } 100% { box-shadow: 0 0 15px #f43f5e; } }
  
  .font-royal { font-family: 'Cinzel', serif; }
  .animate-float { animation: float 4s ease-in-out infinite; }
  .animate-glow { animation: glow 3s infinite; }
`;

export default function ValentineEntrance() {
  const navigate = useNavigate();
  
  return (
    <div className="h-[100dvh] w-full bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden select-none text-white">
      <style>{styles}</style>
      
      {/* Starry Background */}
      <div className="absolute inset-0 z-0">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="absolute bg-white rounded-full animate-pulse" 
            style={{
              width: Math.random() * 2 + 'px',
              height: Math.random() * 2 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDuration: Math.random() * 3 + 2 + 's'
            }} 
          />
        ))}
      </div>

      <div className="z-10 flex flex-col items-center max-w-sm px-6 text-center">
        
        {/* The Anime Image Frame (Rother Sarothi) */}
        <div className="relative mb-10 animate-float group cursor-pointer" onClick={() => navigate("/valentine/story")}>
          <div className="absolute inset-0 bg-gradient-to-tr from-rose-500 to-amber-500 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
          
          <div className="relative w-64 h-64 rounded-full border-[3px] border-rose-500/50 p-1 animate-glow">
             <div className="w-full h-full rounded-full overflow-hidden border-2 border-slate-900 bg-slate-900">
               {/* REPLACE WITH YOUR ANIME IMAGE */}
               <img 
                 src="/images/rother-sarothi.jpg" 
                 alt="Rother Sarothi" 
                 className="w-full h-full object-cover"
               />
             </div>
          </div>
          
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-slate-900 border border-rose-500/30 px-6 py-2 rounded-full shadow-lg flex items-center gap-2 whitespace-nowrap">
             <Stars className="w-3 h-3 text-amber-400" />
             <span className="text-rose-300 text-xs font-royal tracking-widest uppercase">The Beginning</span>
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl text-white font-royal mb-6 tracking-wide">
          My <span className="text-rose-500">Rother Sarothi</span>
        </h1>

        <p className="text-slate-400 text-sm leading-relaxed mb-12 font-light max-w-xs">
          You guided my path before I even knew it.<br/>
          From a random reel... to my entire reality.
        </p>

        <button 
          onClick={() => navigate("/valentine/story")}
          className="group relative px-10 py-3.5 bg-transparent border border-rose-500/50 text-rose-100 rounded-full font-royal text-xs md:text-sm tracking-[0.2em] uppercase hover:bg-rose-900/20 hover:border-rose-400 transition-all flex items-center gap-3"
        >
          <Key className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform" />
          <span>Unlock The Story</span>
        </button>

      </div>
    </div>
  );
}