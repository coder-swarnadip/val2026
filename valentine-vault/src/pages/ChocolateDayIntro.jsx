import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight, Volume2, VolumeX, Gift, ChevronRight } from "lucide-react";

/* ---------------- STYLES ---------------- */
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
  @keyframes heartbeat {
    0%, 100% { transform: scale(1); }
    15% { transform: scale(1.1); }
    30% { transform: scale(1); }
    45% { transform: scale(1.1); }
    60% { transform: scale(1); }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(30px); }
    to { opacity: 1; transform: translateX(0); }
  }

  .font-hand { font-family: 'Great Vibes', cursive; }
  .animate-fade { animation: fadeUp 0.8s ease-out forwards; }
  .animate-heart { animation: heartbeat 2s infinite; }
  .animate-slide { animation: slideIn 0.5s ease-out forwards; }
  
  /* Custom Scrollbar Hide */
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

/* ---------------- DATA ---------------- */
const chocolates = [
    {
        title: "Men’s Day",
        text: "the day you made me feel stronger just by believing in me.",
        img: "/images/choco1.jpg"
    },
    {
        title: "Children’s Day",
        text: "the laughter that makes life feel lighter.",
        img: "/images/choco2.jpg"
    },
    {
        title: "Christmas Day",
        text: "being warmth in the coldest days.",
        img: "/images/choco3.jpg"
    },
    {
        title: "First Meeting",
        text: "the moment strangers became something more.",
        sub: "📍 jalpaiguri — 17th January",
        img: "/images/choco4.jpg"
    },
    {
        title: "Rose Day (2026)",
        text: "and you chose us, even after all the chaos.",
        img: "/images/choco5.jpg"
    },
];

/* ---------------- COMPONENT ---------------- */
export default function ChocolateDayIntro() {
    const navigate = useNavigate();
    const audioRef = useRef(null);

    const [stage, setStage] = useState(0); // 0: Gift, 1: Story, 2: Slideshow
    const [index, setIndex] = useState(0); // Current Chocolate Index
    const [isMuted, setIsMuted] = useState(false);

    // Background Audio Setup
    const startExperience = () => {
        if (audioRef.current) {
            audioRef.current.volume = 0.4;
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

    const nextChocolate = () => {
        if (index < chocolates.length - 1) {
            setIndex(prev => prev + 1);
        } else {
            navigate("/chocolate/order");
        }
    };

    return (
        <div className="h-[100dvh] w-full bg-gradient-to-b from-amber-50 via-orange-50 to-rose-100 flex flex-col items-center justify-center px-4 relative overflow-hidden font-sans select-none">
            <style>{styles}</style>
            <audio ref={audioRef} src="/audio/chocolate-day.mp3" loop />

            {/* Floating Gold Wrappers */}
            <div className="absolute inset-0 pointer-events-none">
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

            {/* Header Label */}
            <div className="absolute top-6 flex items-center gap-2 opacity-60 animate-fade z-20">
                <div className="h-px w-6 bg-amber-700"></div>
                <p className="text-[10px] font-bold text-amber-900 tracking-[0.3em] uppercase">
                    Chapter Three
                </p>
                <div className="h-px w-6 bg-amber-700"></div>
            </div>


            {/* ================= STAGE 0: GIFT BOX (Music Start) ================= */}
            {stage === 0 && (
                <div className="flex flex-col items-center animate-fade z-10">
                    <h1 className="text-2xl font-serif text-amber-900 mb-8 tracking-wide opacity-80">
                        lets unfold some chocolatey memories...
                    </h1>
                    <div onClick={startExperience} className="relative cursor-pointer group">
                        <div className="absolute inset-0 bg-amber-400 rounded-full blur-xl opacity-20 group-hover:opacity-40 animate-pulse"></div>
                        <div className="relative bg-white/60 backdrop-blur-sm p-8 rounded-full shadow-2xl border border-white/80 group-active:scale-95 transition-transform">
                            <Gift className="w-14 h-14 text-amber-600 animate-heart" />
                        </div>
                        <p className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-max text-xs text-amber-800 font-bold uppercase tracking-[0.2em] animate-bounce">
                            Tap to Unwrap
                        </p>
                    </div>
                </div>
            )}

            {/* ================= STAGE 1: BIG ANIME STORY ================= */}
            {stage === 1 && (
                <div className="flex flex-col items-center animate-fade z-10 w-full">

                    {/* LARGE Polaroid */}
                    <div className="relative bg-white p-3 pb-12 rounded shadow-2xl rotate-1 w-[85vw] max-w-[340px] transition-transform duration-700 hover:rotate-0">
                        {/* Tape */}
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-6 bg-white/30 backdrop-blur-sm border-l border-r border-white/40 rotate-1 shadow-sm z-20"></div>

                        {/* Large Image */}
                        <div className="relative w-full aspect-[4/3] bg-gray-100 overflow-hidden border border-gray-200">
                            <img
                                src="/images/chocolate-anime-story.jpg"
                                alt="Story"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="absolute bottom-4 left-0 right-0 text-center">
                            <p className="text-2xl text-gray-600 font-hand opacity-90">The chocolatey mistake...</p>
                        </div>
                    </div>

                    <div className="mt-8 text-center space-y-4 px-6 max-w-sm">
                        <p className="text-lg font-serif text-amber-900 italic">
                            "Again failed in the first attempt."
                        </p>

                        <p className="text-amber-800/80 text-sm leading-relaxed">
                            But I was desperate to reach your hands, maybe as sweetness.<br />
                            <span className="font-bold text-amber-900">So I went for it again.</span>
                        </p>
                    </div>


                    <button
                        onClick={() => setStage(2)}
                        className="mt-8 w-12 h-12 flex items-center justify-center rounded-full bg-white/80 border border-amber-200 shadow-lg text-amber-600 active:scale-95 transition-all"
                    >
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            )}

            {/* ================= STAGE 2: SMALL CHOCOLATE SLIDESHOW ================= */}
            {stage === 2 && (
                <div className="flex flex-col items-center animate-fade z-10 w-full">

                    <div className="flex items-center gap-2 mb-6">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        <h2 className="text-sm font-bold text-amber-800 uppercase tracking-widest">
                            And my chocolatey collection...
                        </h2>
                        <Sparkles className="w-4 h-4 text-amber-500" />
                    </div>

                    {/* SMALL Polaroid Card */}
                    {/* 'key' forces re-render for animation on change */}
                    <div key={index} className="animate-slide relative w-[220px] bg-white p-2 pb-6 rounded shadow-lg">

                        {/* Tape */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-4 bg-amber-100/50 border border-amber-200/50 shadow-sm z-20 -rotate-1"></div>

                        {/* Uncropped Image Container */}
                        <div className="w-full bg-gray-50 p-2 border border-gray-100 mb-3 rounded-sm shadow-inner flex items-center justify-center min-h-[140px]">
                            <img
                                src={chocolates[index].img}
                                alt={chocolates[index].title}
                                className="w-full h-auto max-h-[180px] object-contain rounded-sm"
                            />
                        </div>

                        <div className="px-1 text-center">
                            <h3 className="font-serif text-base text-amber-900 mb-1 leading-tight">{chocolates[index].title}</h3>
                            {chocolates[index].sub && (
                                <p className="text-[9px] text-amber-600 font-bold uppercase tracking-wider mb-2">{chocolates[index].sub}</p>
                            )}
                            <p className="text-xs text-gray-600 font-hand text-lg opacity-90 leading-tight mt-2">
                                "{chocolates[index].text}"
                            </p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="mt-8 flex flex-col items-center gap-4">
                        {/* Dots */}
                        <div className="flex gap-2">
                            {chocolates.map((_, i) => (
                                <div
                                    key={i}
                                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === index ? 'bg-amber-600 w-3' : 'bg-amber-200'}`}
                                />
                            ))}
                        </div>

                        {/* Button */}
                        <button
                            onClick={nextChocolate}
                            className="group relative px-8 py-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-sm shadow-lg shadow-amber-200 active:scale-95 transition-all flex items-center gap-2"
                        >
                            {index === chocolates.length - 1 ? (
                                <>Your Surprise Awaits 🍫</>
                            ) : (
                                <>Next Memory <ChevronRight className="w-4 h-4" /></>
                            )}
                        </button>
                    </div>
                </div>
            )}

            {/* Footer */}
            <div className="absolute bottom-6 text-rose-900/40 text-[10px] tracking-widest uppercase flex flex-col items-center gap-1 animate-fade-up delay-700">
        <span>created by <b className="text-rose-900/60">Swarnadip</b> for <b className="text-rose-900/60">Shree</b></span>
        <span className="text-[9px] opacity-70">With Love • 2026</span>
      </div>
        </div>
    );
}