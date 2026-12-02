import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Volume2, VolumeX, Sparkles, Heart, Home, Calendar, UserRound } from "lucide-react";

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
  @keyframes bigHug {
    0% { transform: scale(0.5); opacity: 0; }
    50% { transform: scale(10); opacity: 1; }
    70% { transform: scale(11) rotate(5deg); opacity: 1; }
    85% { transform: scale(11) rotate(-5deg); opacity: 1; }
    100% { transform: scale(15); opacity: 0; }
  }
  @keyframes shakeScreen {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px) rotate(-2deg); }
    75% { transform: translateX(5px) rotate(2deg); }
  }
  @keyframes heartbeat {
    0%, 100% { transform: scale(1); }
    25% { transform: scale(1.1); }
    50% { transform: scale(1); }
    75% { transform: scale(1.05); }
  }

  .font-hand { font-family: 'Great Vibes', cursive; }
  .animate-fade { animation: fadeUp 0.8s ease-out forwards; }
  .animate-pop { animation: popIn 0.5s ease-out forwards; }
  .animate-big-hug { animation: bigHug 2s ease-in-out forwards; }
  .animate-shake-screen { animation: shakeScreen 0.5s ease-in-out; }
  .animate-heartbeat { animation: heartbeat 1.5s ease-in-out infinite; }
  
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

/* ---------------- FLOATING PARTICLES ---------------- */
const FloatingParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {Array.from({ length: 15 }).map((_, i) => (
            <div
                key={i}
                className="absolute bg-rose-300/30 rounded-full blur-[2px]"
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

export default function HugDayWish() {
    const navigate = useNavigate();
    const audioRef = useRef(null);

    const [stage, setStage] = useState(0);
    const [isMuted, setIsMuted] = useState(false);
    const [showBigHug, setShowBigHug] = useState(false);

    const startMusic = () => {
        if (audioRef.current) {
            audioRef.current.volume = 0.5;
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

    const handleHug = () => {
        setStage(2);
        setShowBigHug(true);
        setTimeout(() => {
            setShowBigHug(false);
            setStage(3);
        }, 2000);
    };

    return (
        <div className={`h-[100dvh] w-full bg-gradient-to-b from-slate-100 via-rose-50 to-slate-200 flex flex-col items-center justify-center relative overflow-hidden font-sans select-none text-slate-800 ${showBigHug ? 'animate-shake-screen' : ''}`}>
            <style>{styles}</style>

            <audio ref={audioRef} src="/audio/tum-ho-instrumental.mp3" loop />
            <FloatingParticles />

            {/* Mute Button */}
            <button
                onClick={toggleMute}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition-colors z-50 shadow-sm"
            >
                {isMuted ? <VolumeX className="w-5 h-5 text-slate-600" /> : <Volume2 className="w-5 h-5 text-slate-600" />}
            </button>

            {/* --- MAIN SCROLL CONTAINER --- */}
            {/* 1. overflow-y-auto allows scrolling. */}
            {/* 2. z-10 ensures it's above background but below fixed overlays if any. */}
            <div className="w-full h-full overflow-y-auto no-scrollbar z-10">

                {/* --- INNER CONTENT WRAPPER --- */}
                {/* 1. min-h-full: Ensures it centers vertically if content is short. */}
                {/* 2. pb-32: Adds extra padding at bottom so content isn't hidden behind the fixed footer. */}
                <div className="min-h-full w-full flex flex-col items-center justify-center px-4 py-12 pb-32">

                    {/* ================= STAGE 0: MUSIC INTRO ================= */}
                    {stage === 0 && (
                        <div className="flex flex-col items-center animate-fade text-center max-w-sm w-full">
                            <div className="mb-6 p-4 bg-white/60 rounded-full shadow-lg border border-white/50">
                                <Calendar className="w-8 h-8 text-rose-500 animate-pulse" />
                            </div>
                            <h1 className="text-2xl font-serif text-slate-800 mb-2">One Thing...</h1>
                            <p className="text-sm text-slate-600/80 mb-8 leading-relaxed">
                                In every joy, I reached for you.
                                In every fight, I still stayed. <br />

                                Distance didn’t erase us
                                it just taught me how badly
                                I wanted to hold you. <br />

                                <span className="font-semibold text-rose-600">
                                    And there’s only one thing I want...
                                </span>

                            </p>

                            <button
                                onClick={startMusic}
                                className="px-8 py-3 rounded-full bg-gradient-to-r from-rose-400 to-slate-500 text-white font-bold shadow-lg active:scale-95 transition-all hover:shadow-xl"
                            >
                                Begin With a Hug

                            </button>
                        </div>
                    )}

                    {/* ================= STAGE 1: THE HUSBAND & WIFE MEMORY ================= */}
                    {stage === 1 && (
                        <div className="w-full max-w-md flex flex-col items-center animate-fade">

                            <h2 className="text-xl font-serif text-slate-800 mb-8 text-center">We Were Home</h2>

                            {/* Responsive Stacked Photos */}
                            <div className="relative w-full h-[280px] mb-8 flex items-center justify-center">

                                {/* Back Photo */}
                                <div className="absolute w-[45vw] max-w-[190px] aspect-[4/5] bg-white p-2 shadow-xl transform -rotate-6 rounded-sm border border-slate-200 z-0">
                                    <img src="/images/2.jpg" alt="Us" className="w-full h-full object-cover grayscale-[0.3]" />
                                </div>

                                {/* Front Photo */}
                                <div className="absolute w-[45vw] max-w-[190px] aspect-[4/5] bg-white p-2 pb-8 shadow-2xl transform rotate-6 rounded-sm border border-slate-200 z-10">
                                    <img src="/images/5.jpg" alt="Feeding" className="w-full h-full object-cover" />
                                    <p className="text-center font-hand text-gray-500 mt-2 text-sm">My child.</p>
                                </div>

                                <div className="absolute -bottom-2 right-10 bg-rose-100 p-3 rounded-full shadow-lg z-20 border border-white">
                                    <UserRound className="w-5 h-5 text-rose-500" />
                                </div>
                            </div>

                            <p className="text-sm text-center text-slate-600 mb-8 max-w-xs leading-relaxed">
                                For those moments,
                                the world stopped asking questions. <br />

                                No future. <br />
                                No fear. <br />
                                No distance.  <br />

                                Just your presence,
                                and the strange peace of feeling
                                like I belonged somewhere.  <br />

                                <span className="font-semibold text-rose-700">
                                    That was home to me.
                                </span>

                            </p>

                            <button
                                onClick={handleHug}
                                className="w-full max-w-xs py-4 rounded-xl bg-slate-800 text-white font-bold text-lg shadow-xl shadow-slate-300 active:scale-95 transition-all animate-pop flex items-center justify-center gap-2 hover:bg-slate-700"
                            >
                                <Sparkles className="w-5 h-5 text-yellow-200" />
                                Hold Me Tight
                                <Sparkles className="w-5 h-5 text-yellow-200" />
                            </button>
                        </div>
                    )}

                    {/* ================= STAGE 3: FINAL WISH (Corrected Overlap) ================= */}
                    {stage === 3 && (
                        <div className="flex flex-col items-center animate-pop text-center max-w-sm w-full">

                            <div className="text-6xl mb-4 animate-heartbeat">🤗</div>

                            <h1 className="text-3xl font-hand text-slate-800 mb-2">Warmth.</h1>
                            <p className="text-lg font-serif text-rose-600 mb-6">Happy Hug Day, Shree!</p>

                            <div className="bg-gradient-to-br from-white/80 to-rose-50/80 backdrop-blur-md p-6 rounded-3xl border border-white shadow-2xl mb-8 w-full">
                                <p className="text-base text-slate-800 leading-relaxed text-left">
                                    <span className="text-rose-600 font-bold block mb-3 text-center">
                                        Shree,
                                    </span>

                                    Loving you hasn’t been easy.
                                    We’ve argued.
                                    We’ve broken each other’s sleep.
                                    Some nights felt heavier than the distance itself.

                                    But even then,
                                    even in the silence,
                                    I kept choosing you.

                                    <br /><br />

                                    I don’t love you because it’s smooth.
                                    I love you because,
                                    even after everything,
                                    my heart still walks back to you
                                    without asking for permission.

                                    <br /><br />

                                    <span className="font-semibold text-slate-900">
                                        The hugs carries everything I couldn’t say 
                                        the mistakes, the love.
                                    </span>

                                    <br /><br />

                                    <span className="text-lg font-serif text-slate-900 block mt-2 border-t border-rose-200 pt-4 text-center">
                                        616 kilometers.
                                        Still yours. 🫂
                                    </span>

                                    <span className="text-sm text-rose-700 italic block text-center mt-2">
                                        Hold this hug whenever the nights get heavy.
                                    </span>

                                </p>
                            </div>

                            <button
                                onClick={() => navigate("/")}
                                className="group flex items-center gap-2 px-8 py-3 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm shadow-md active:scale-95 transition-all hover:shadow-lg"
                            >
                                <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                Back Home
                            </button>
                        </div>
                    )}

                </div>
            </div>

            {/* ================= ANIMATION OVERLAY ================= */}
            {showBigHug && (
                <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none bg-white/20 backdrop-blur-sm">
                    <div className="text-[150px] animate-big-hug drop-shadow-2xl">
                        🫂
                    </div>
                </div>
            )}

            {/* Footer - Fixed to bottom, z-0 so it doesn't block scroll interactions */}
            {!showBigHug && (
                <div className="absolute bottom-6 left-0 right-0 text-slate-400 text-[9px] tracking-widest uppercase flex flex-col items-center gap-1 animate-fade pointer-events-none z-20">
                    <span>created by <b className="text-slate-600">Swarnadip</b></span>
                    <span className="text-[8px] opacity-70">with love • 2026</span>
                </div>
            )}

        </div>
    );
}