import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, ChevronRight, Check, Star, BookOpen } from "lucide-react";

// --- Configuration ---
const days = [
  { name: "Rose Day", route: "/rose", date: "2026-02-07", emoji: "🌹", desc: "The beginning of us" },
  { name: "Propose Day", route: "/propose", date: "2026-02-08", emoji: "💍", desc: "A question required" },
  { name: "Chocolate Day", route: "/chocolate", date: "2026-02-09", emoji: "🍫", desc: "Sweeter than ever" },
  { name: "Teddy Day", route: "/teddy", date: "2026-02-10", emoji: "🧸", desc: "Soft hugs only" },
  { name: "Promise Day", route: "/promise", date: "2026-02-11", emoji: "🤞", desc: "Words to keep" },
  { name: "Kiss Day", route: "/kiss", date: "2026-02-12", emoji: "💋", desc: "Sealed with love" },
  { name: "Hug Day", route: "/hug", date: "2026-02-13", emoji: "🤗", desc: "Never letting go" },
  { name: "Valentine’s Day", route: "/valentine", date: "2026-02-14", emoji: "❤️", desc: "The big day" },
];

export default function Home() {
  const navigate = useNavigate();
  // Get today's date in YYYY-MM-DD format
  const today = new Date().toLocaleDateString('en-CA'); 

  const [shakingIndex, setShakingIndex] = useState(null);

  const handleCardClick = (day, index, isLocked) => {
    if (isLocked) {
      setShakingIndex(index);
      setTimeout(() => setShakingIndex(null), 500);
      return;
    }
    
    if (day.route) {
      navigate(day.route);
    }
  };

  return (
    <div className="min-h-[100dvh] w-full bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 flex flex-col items-center px-4 py-8 relative overflow-x-hidden font-sans">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-white/60 to-transparent pointer-events-none" />

      {/* Personal diary */}
      <button
        type="button"
        onClick={() => navigate("/diary")}
        className="relative z-10 flex w-full max-w-2xl items-center gap-4 rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4 text-left text-white shadow-md transition hover:bg-slate-800 active:scale-[0.99]"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
          <BookOpen className="h-6 w-6" strokeWidth={1.7} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-slate-300">Personal diary</span>
          <span className="mt-1 block font-serif text-lg tracking-wide">Uncontrolled Thoughts</span>
        </span>
        <ChevronRight className="h-5 w-5 shrink-0 text-slate-300" />
      </button>
      
      {/* Header */}
      <div className="relative z-10 text-center mb-8 space-y-2 mt-4">
        <div className="inline-flex items-center justify-center p-2.5 bg-white/40 backdrop-blur-md rounded-full shadow-sm mb-2">
          <Star className="w-5 h-5 text-rose-500 fill-rose-200" />
        </div>
        <h1 className="text-3xl md:text-4xl font-serif text-rose-900 tracking-tight">
          Our Week of Love
        </h1>
        <p className="text-sm text-rose-700/80 font-light max-w-[280px] mx-auto leading-relaxed">
          One day, one memory, one step at a time.
        </p>
      </div>

      {/* Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5 max-w-2xl w-full">
        {days.map((day, index) => {
          const isUnlocked = today >= day.date;
          const isToday = today === day.date;
          const isPast = today > day.date;

          return (
            <div
              key={index}
              onClick={() => handleCardClick(day, index, !isUnlocked)}
              className={`
                relative flex items-center p-3 md:p-5 rounded-2xl transition-all duration-200 border select-none
                ${shakingIndex === index ? "animate-shake" : ""}
                ${isUnlocked 
                  ? "bg-white/70 backdrop-blur-md border-white/80 shadow-sm cursor-pointer active:scale-95 active:bg-white/90 md:hover:scale-[1.02] md:hover:shadow-lg" 
                  : "bg-white/30 backdrop-blur-sm border-white/40 cursor-not-allowed opacity-75 grayscale-[0.3]"}
                ${isToday ? "ring-2 ring-rose-400 ring-offset-2 ring-offset-rose-50 shadow-md bg-white/90" : ""}
              `}
            >
              {/* Emoji Circle */}
              <div className={`
                flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full text-xl md:text-2xl shadow-sm mr-4 shrink-0
                ${isUnlocked ? "bg-gradient-to-br from-rose-100 to-white" : "bg-gray-100/50"}
              `}>
                {isUnlocked ? day.emoji : "🔒"}
              </div>

              {/* Text Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h3 className={`font-serif text-base md:text-lg truncate ${isUnlocked ? "text-rose-900" : "text-gray-600"}`}>
                    {day.name}
                  </h3>
                  {isToday && (
                    <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-bold uppercase tracking-wide shrink-0">
                      Today
                    </span>
                  )}
                </div>
                
                <p className={`text-[11px] md:text-xs truncate mt-0.5 ${isUnlocked ? "text-rose-700/80" : "text-gray-500"}`}>
                  {isUnlocked ? day.desc : `Unlocks ${new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
                </p>
              </div>

              {/* Status Icon (Right Side) */}
              <div className="ml-3 shrink-0">
                {isPast ? (
                  <div className="bg-rose-100 p-1 rounded-full">
                    <Check className="w-3.5 h-3.5 text-rose-600" />
                  </div>
                ) : !isUnlocked ? (
                  <Lock className="w-4 h-4 text-gray-400 opacity-50" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-rose-400 opacity-60" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Global Styles for Shake Animation */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>

      {/* === SIGNATURE FOOTER === */}
      {/* Changed to mt-auto to ensure it sits at the bottom but doesn't overlap content on small screens */}
      <div className="mt-auto pt-10 pb-4 text-rose-900/40 text-[10px] tracking-widest uppercase flex flex-col items-center gap-1">
        <span>created by <b className="text-rose-900/60">Swarnadip</b> for <b className="text-rose-900/60">Shree</b></span>
        <span className="text-[9px] opacity-70">With Love • 2026</span>
      </div>
    </div>
  );
}
