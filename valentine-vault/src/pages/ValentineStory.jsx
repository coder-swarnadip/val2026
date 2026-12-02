import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, ChevronRight, Brush, Image as ImageIcon, History } from "lucide-react";

/* --- STYLES --- */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Great+Vibes&display=swap');
  @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  .animate-fade-up { animation: fadeUp 0.8s ease-out forwards; }
  .font-hand { font-family: 'Great Vibes', cursive; }
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

// 14 Photos of Us
const usPhotos = Array.from({ length: 14 }).map((_, i) => `/images/us${i + 1}.jpg`);

const milestones = [
  { date: "Nov 1", title: "The Argument", desc: "A reel. A comment. A fight till 6 AM. Who knew anger could turn into love?" },
  { date: "Jan 17", title: "The Station", desc: "Jalpaiguri. 9 PM. You, me, and a hug that silenced the world." },
  { date: "Jan 29", title: "Wife Mode", desc: "Feeding you. Caring for you. Those 48 hours were a lifetime." }
];

export default function ValentineStory() {
  const navigate = useNavigate();
  const [section, setSection] = useState(0); // 0: Timeline, 1: Gallery, 2: Drawing

  return (
    <div className="h-[100dvh] w-full bg-gradient-to-b from-rose-50 to-slate-100 flex flex-col items-center relative overflow-hidden font-sans select-none text-slate-800">
      <style>{styles}</style>

      {/* Header Navigation */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-center gap-6 z-20 bg-white/50 backdrop-blur-md">
        <button onClick={() => setSection(0)} className={`p-2 rounded-full transition-all ${section === 0 ? 'bg-rose-500 text-white' : 'text-slate-400'}`}><History className="w-5 h-5"/></button>
        <button onClick={() => setSection(1)} className={`p-2 rounded-full transition-all ${section === 1 ? 'bg-rose-500 text-white' : 'text-slate-400'}`}><ImageIcon className="w-5 h-5"/></button>
        <button onClick={() => setSection(2)} className={`p-2 rounded-full transition-all ${section === 2 ? 'bg-rose-500 text-white' : 'text-slate-400'}`}><Brush className="w-5 h-5"/></button>
      </div>

      {/* Main Content Area */}
      <div className="w-full h-full pt-24 pb-24 overflow-y-auto no-scrollbar px-6">
        
        {/* === SECTION 0: TIMELINE === */}
        {section === 0 && (
          <div className="flex flex-col gap-8 animate-fade-up max-w-md mx-auto">
            <h1 className="text-3xl font-serif text-slate-800 mb-4 text-center">Our Journey</h1>
            <div className="relative border-l-2 border-rose-200 ml-4 space-y-10 pl-6 py-2">
              {milestones.map((m, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[1.95rem] top-1 w-4 h-4 rounded-full bg-rose-500 border-4 border-rose-100"></div>
                  <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">{m.date}</span>
                  <h3 className="text-xl font-serif text-slate-800 mt-1">{m.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 font-light leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
            <button onClick={() => setSection(1)} className="mt-4 self-center text-rose-600 text-sm font-bold flex items-center gap-2">View Our Memories <ChevronRight className="w-4 h-4"/></button>
          </div>
        )}

        {/* === SECTION 1: 14 PHOTOS GALLERY === */}
        {section === 1 && (
          <div className="animate-fade-up">
            <h1 className="text-3xl font-serif text-slate-800 mb-2 text-center">Us.</h1>
            <p className="text-center text-xs text-slate-500 mb-8 uppercase tracking-widest">14 Moments of Forever</p>
            
            <div className="columns-2 gap-3 space-y-3">
              {usPhotos.map((src, i) => (
                <div key={i} className="break-inside-avoid relative group rounded-lg overflow-hidden shadow-md">
                  <img src={src} alt="Us" className="w-full h-auto object-cover" />
                  <div className="absolute inset-0 bg-rose-900/0 group-hover:bg-rose-900/20 transition-all duration-300"></div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
               <button onClick={() => setSection(2)} className="text-rose-600 text-sm font-bold flex items-center gap-2 justify-center">One Special Art <ChevronRight className="w-4 h-4"/></button>
            </div>
          </div>
        )}

        {/* === SECTION 2: THE DRAWING === */}
        {section === 2 && (
          <div className="flex flex-col items-center animate-fade-up h-full justify-center">
            <h1 className="text-3xl font-hand text-slate-800 mb-6">Drawn by Me, For You</h1>
            
            <div className="relative p-4 bg-white shadow-2xl rotate-1 rounded-sm border border-slate-200 max-w-xs">
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-rose-100/50 border border-rose-200/50 shadow-sm z-20"></div>
               {/* PUT YOUR DRAWING HERE */}
               <img src="/images/my-drawing.jpg" alt="My Sketch of Her" className="w-full h-auto object-cover border border-slate-100" />
               <p className="text-center font-hand text-slate-500 mt-4 text-xl">My Beautiful Shree</p>
            </div>

            <p className="text-center text-sm text-slate-600 mt-8 max-w-xs leading-relaxed px-4">
              Every stroke was made thinking of you. You are my art, my muse, and my love.
            </p>

            <button 
              onClick={() => navigate("/valentine/proposal")}
              className="mt-10 px-8 py-3 rounded-full bg-slate-900 text-white font-bold text-sm shadow-xl active:scale-95 transition-all flex items-center gap-2"
            >
              The Final Question <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}