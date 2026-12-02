import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, ArrowRight, Volume2, VolumeX, Sparkles } from "lucide-react";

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

export default function TeddyDayIntro() {
    const navigate = useNavigate();
    const audioRef = useRef(null);

    const [stage, setStage] = useState(0);
    const [isMuted, setIsMuted] = useState(false);

    // Play Audio on interaction
    const startExperience = () => {
        if (audioRef.current) {
            audioRef.current.volume = 0.35;
            audioRef.current.play().catch(() => { });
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

    return (
        <div className="min-h-screen w-full bg-gradient-to-b from-rose-50 via-pink-50 to-rose-100 flex flex-col items-center justify-center px-6 relative overflow-hidden select-none font-sans">
            <style>{styles}</style>
            <audio ref={audioRef} src="/audio/Bawra_Mann_Dekhne_Chala_Ek_Sapna_Swanand_Kirkire_Unplugged_cover_Hazaaron_Khwaishein_Aisi_128k.mp3" loop />

            <FloatingFluff />

            {/* Header Label */}
            <div className="absolute top-6 flex items-center gap-2 opacity-60 animate-fade z-20">
                <div className="h-px w-6 bg-rose-400"></div>
                <p className="text-[10px] font-bold text-rose-500 tracking-[0.3em] uppercase">
                    Chapter Four
                </p>
                <div className="h-px w-6 bg-rose-400"></div>
            </div>

            {/* Mute Button */}
            <button
                onClick={toggleMute}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition-colors z-50 shadow-sm"
            >
                {isMuted ? <VolumeX className="w-5 h-5 text-rose-600" /> : <Volume2 className="w-5 h-5 text-rose-600" />}
            </button>

            {/* ================= STAGE 0: INTRO ================= */}
            {stage === 0 && (
                <div className="text-center animate-fade z-10 flex flex-col items-center">
                    <p className="text-sm text-rose-700/70 mb-2 font-light">
                        Some days...
                    </p>
                    <h1 className="text-3xl font-serif text-rose-900 mb-10 tracking-tight">
                        I can’t be there.
                    </h1>

                    <div
                        onClick={startExperience}
                        className="relative cursor-pointer group"
                    >
                        <div className="absolute inset-0 bg-rose-400 rounded-full blur-xl opacity-20 group-hover:opacity-40 animate-pulse transition-opacity duration-500"></div>

                        <div className="relative bg-white/60 backdrop-blur-sm px-8 py-3 rounded-full shadow-lg border border-white/80 group-active:scale-95 transition-transform duration-200">
                            <span className="text-rose-700 font-bold text-sm">I know...</span>
                        </div>
                    </div>
                </div>
            )}

            {/* ================= STAGE 1: THE TEDDY ================= */}
            {stage === 1 && (
                <div className="flex flex-col items-center animate-fade z-10 w-full">

                    {/* Polaroid Frame */}
                    <div className="relative bg-white p-3 pb-12 rounded shadow-2xl rotate-1 w-[85vw] max-w-[300px] transition-transform duration-700 hover:rotate-0">
                        {/* Tape */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-5 bg-rose-100/50 border border-rose-200/50 shadow-sm z-20 -rotate-1"></div>

                        {/* Image */}
                        <div className="relative aspect-square w-full bg-gray-100 overflow-hidden border border-gray-200">
                            <img
                                src="/images/teddy.jpg"
                                alt="Teddy"
                                className="w-full h-full object-cover animate-pulse-soft"
                            />
                        </div>

                        {/* Caption */}
                        <div className="absolute bottom-3 left-0 right-0 text-center">
                            <p className="text-2xl text-gray-600 font-hand opacity-90">Hold me like it yours.</p>
                        </div>
                    </div>

                    <p className="mt-8 text-center text-sm text-rose-800/80 max-w-xs leading-relaxed font-light">
                        I know i'm not fully perfect to be your teddy<br />
                        <span className="font-medium text-rose-900">But I'm here to be yours. whenever you are in need of comfort.</span>
                    </p>

                    <button
                        onClick={() => setStage(2)}
                        className="mt-8 w-12 h-12 flex items-center justify-center rounded-full bg-white/80 border border-rose-200 shadow-lg text-rose-600 active:scale-95 transition-all"
                    >
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            )}

            {/* ================= STAGE 2: THE MESSAGE ================= */}
            {stage === 2 && (
                <div className="text-center animate-fade z-10 max-w-xs flex flex-col items-center">

                    <div className="mb-6 p-4 bg-white/40 rounded-full backdrop-blur-sm shadow-sm">
                        <Heart className="w-8 h-8 text-rose-500 fill-rose-200 animate-pulse-soft" />
                    </div>

                    <p className="text-sm text-rose-800/90 leading-relaxed mb-6 font-light">
                        I know you build walls to protect yourself.<br />
                        I know trusting someone doesn’t come easy to you.<br />
                        Sometimes you push away, not to hurt me,<br />
                        but because you’re afraid of needing someone.<br /><br />

                        I’m not afraid of your rough days.<br />
                        I’m not scared of your silence or your storms.<br />
                        Even when things feel messy, even when you’re hurting,<br />
                        I choose to stay calm beside you.<br /><br />

                        Even if you hurt me,
                        even if I feel discomfort,
                        just remember.<br />

                        being in your arms feels like peace to me. even I did<br />
                        
                    </p>

                    <div className="relative mb-10">
                        <Sparkles className="absolute -top-3 -left-4 w-4 h-4 text-rose-400 animate-pulse" />
                        <p className="font-serif text-2xl text-rose-900 italic">
                            “I’m here, quietly choosing you.”
                        </p>
                        <Sparkles className="absolute -bottom-2 -right-4 w-4 h-4 text-rose-400 animate-pulse delay-700" />
                    </div>

                    <button
                        onClick={() => navigate("/teddy/wish")}
                        className="group relative px-8 py-3 rounded-full bg-gradient-to-r from-rose-400 to-pink-500 text-white font-bold text-sm shadow-lg shadow-rose-200 active:scale-95 transition-all flex items-center gap-2"
                    >
                        Come see what we’ve lived 🧸
                    </button>
                </div>
            )}

            {/* Footer */}
            <div className="absolute bottom-6 text-rose-900/40 text-[10px] tracking-widest uppercase flex flex-col items-center gap-1 z-0 pointer-events-none">
                <span>created by <b className="text-rose-900/60">Swarnadip</b></span>
                <span className="text-[9px] opacity-70">With Warmth • 2026</span>
            </div>
        </div>
    );
}