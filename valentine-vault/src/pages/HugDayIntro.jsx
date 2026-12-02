import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Train, MapPin, Play, Pause, Volume2, VolumeX, Heart, ChevronRight, Calendar, Flower2, Candy } from "lucide-react";

/* ---------------- STYLES ---------------- */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Great+Vibes&family=Share+Tech+Mono&display=swap');

  @keyframes float {
    0% { transform: translateY(0) rotate(0deg); opacity: 0.6; }
    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideIn {
    from { transform: translateX(-100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes popIn {
    0% { transform: scale(0.8); opacity: 0; }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
  @keyframes blurFade {
    from { filter: blur(10px); opacity: 0; }
    to { filter: blur(0px); opacity: 1; }
  }
  @keyframes trainMove {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100vw); }
  }

  .font-hand { font-family: 'Great Vibes', cursive; }
  .font-mono-tech { font-family: 'Share Tech Mono', monospace; }
  .animate-fade { animation: fadeUp 1s ease-out forwards; }
  .animate-fade-in { animation: fadeIn 0.8s ease-out forwards; }
  .animate-pop { animation: popIn 0.6s ease-out forwards; }
  .animate-slide { animation: slideIn 0.8s ease-out forwards; }
  .animate-pulse-slow { animation: pulse 2s ease-in-out infinite; }
  .animate-blur-fade { animation: blurFade 1.2s ease-out forwards; }
  
  /* Hide scrollbar for clean mobile look */
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

/* ---------------- FLOATING STEAM/SMOKE ---------------- */
const FloatingSteam = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {Array.from({ length: 8 }).map((_, i) => (
      <div
        key={i}
        className="absolute bg-slate-300/20 rounded-full blur-xl"
        style={{
          left: `${Math.random() * 100}%`,
          top: '100%',
          width: `${Math.random() * 60 + 40}px`,
          height: `${Math.random() * 60 + 40}px`,
          animation: `float ${10 + Math.random() * 10}s linear infinite`,
          animationDelay: `${Math.random() * 5}s`,
        }}
      />
    ))}
  </div>
);

/* ---------------- CROWD SILHOUETTES ---------------- */
const CrowdSilhouettes = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {Array.from({ length: 15 }).map((_, i) => (
      <div
        key={i}
        className="absolute bg-slate-400/20 rounded-full blur-md"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: `${Math.random() * 40 + 30}px`,
          height: `${Math.random() * 80 + 60}px`,
          animation: `fadeIn 2s ease-out ${Math.random() * 1}s forwards`,
        }}
      />
    ))}
  </div>
);

export default function HugDayIntro() {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const videoRef = useRef(null);
  const trainSoundRef = useRef(null);
  const tumHoRef = useRef(null);

  const [stage, setStage] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    // Stage 0–3 → normal BGM
    if (stage < 4) {
      if (tumHoRef.current) {
        tumHoRef.current.pause();
        tumHoRef.current.currentTime = 0;
      }
      if (audioRef.current) {
        audioRef.current.volume = 0.3;
        audioRef.current.loop = true;
        audioRef.current.play().catch(() => { });
      }
    }

    // Stage 4+ → Tum Ho
    if (stage >= 4) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (tumHoRef.current) {
        tumHoRef.current.volume = 0.35;
        tumHoRef.current.loop = false;
        tumHoRef.current.play().catch(() => { });
      }
    }
  }, [stage]);

  const startExperience = () => {
    setStage(1);
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const muted = !isMuted;
    if (audioRef.current) audioRef.current.muted = muted;
    if (tumHoRef.current) tumHoRef.current.muted = muted;
    if (trainSoundRef.current) trainSoundRef.current.muted = muted;
    setIsMuted(muted);
  };

  const handleVideoPlay = () => {
    if (videoRef.current) {
      if (videoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setVideoPlaying(!videoPlaying);
    }
  };

  const startJourney = () => {
    if (trainSoundRef.current) {
      trainSoundRef.current.volume = 0.3;
      trainSoundRef.current.play().catch(() => { });
    }
    setStage(3);
  };

  const revealMoment = () => {
    setStage(4);
  };

  return (
    <div className="h-[100dvh] w-full bg-gradient-to-b from-slate-200 via-slate-100 to-rose-100 flex flex-col items-center justify-center relative overflow-hidden font-sans select-none text-slate-800">
      <style>{styles}</style>

      {/* Header Label (Hidden on Video Stage) */}
      {stage !== 4 && (
        <div className="absolute top-6 flex items-center gap-2 opacity-60 animate-fade z-20">
          <div className="h-px w-6 bg-slate-500"></div>
          <p className="text-[10px] font-bold text-slate-600 tracking-[0.3em] uppercase">
            Chapter Seven
          </p>
          <div className="h-px w-6 bg-slate-500"></div>
        </div>
      )}

      <audio ref={audioRef} src="/audio/hug-day-bgm.mp3" loop />
      <audio ref={trainSoundRef} src="/audio/train-arrival.mp3" />
      <audio ref={tumHoRef} src="/audio/tum-ho-instrumental.mp3" />
      <FloatingSteam />

      {/* Mute Button */}
      <button
        onClick={toggleMute}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition-colors z-50 shadow-sm"
      >
        {isMuted ? <VolumeX className="w-5 h-5 text-slate-600" /> : <Volume2 className="w-5 h-5 text-slate-600" />}
      </button>

      {/* Main Content Scrollable Area */}
      <div className="w-full h-full overflow-y-auto no-scrollbar flex flex-col items-center z-10 pt-20 pb-24 px-4">

        {/* ================= STAGE 0: THE LONGING ================= */}
        <div className={`transition-all duration-500 w-full flex justify-center ${stage === 0 ? 'opacity-100' : 'opacity-0 pointer-events-none absolute'}`}>
          <div className="flex flex-col items-center animate-fade w-full max-w-sm">

            <div className="mb-8 relative">
              <div className="absolute inset-0 bg-rose-300 blur-2xl opacity-30 rounded-full animate-pulse"></div>
              <Calendar className="relative w-14 h-14 text-rose-500" />
            </div>

            <h1 className="text-3xl font-serif text-slate-800 mb-3 text-center">
              2 months of Waiting
            </h1>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono-tech text-slate-600">Dec 5</span>
              <div className="h-px w-12 bg-slate-400"></div>
              <span className="text-sm font-mono-tech text-slate-600">Jan 17</span>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-8 text-center px-4">
              Two months of screens and voices.<br />
              616 kilometers between us.<br />
              <span className="font-semibold text-rose-600 block mt-2">Until tonight.</span>
            </p>

            <button
              onClick={startExperience}
              className="px-8 py-3 rounded-full bg-slate-800 text-white font-bold shadow-xl active:scale-95 transition-all flex items-center gap-2 animate-pop"
            >
              January 17th, 9:00 PM <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ================= STAGE 1: THE TICKET ================= */}
        <div className={`transition-all duration-500 w-full flex justify-center ${stage === 1 ? 'opacity-100' : 'opacity-0 pointer-events-none absolute'}`}>
          <div className="flex flex-col items-center animate-fade w-full max-w-sm">

            {/* Train Ticket Visual - Responsive Width */}
            <div
              onClick={() => setStage(2)}
              className="relative bg-white border-2 border-slate-300 rounded-lg p-6 w-[85vw] max-w-[320px] shadow-xl cursor-pointer group active:scale-95 transition-transform"
            >
              {/* Perforation Lines */}
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-200 rounded-full border-r border-slate-300"></div>
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-200 rounded-full border-l border-slate-300"></div>

              <div className="border-b-2 border-dashed border-slate-300 mb-4 pb-2 flex justify-between items-end">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">From</p>
                  <p className="text-xl font-serif text-slate-700">Kolkata</p>
                </div>
                <Train className="w-6 h-6 text-slate-400 mx-2 animate-pulse" />
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">To</p>
                  <p className="text-xl font-serif text-slate-700">Jalpaiguri</p>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Date</p>
                  <p className="font-mono-tech text-slate-600">The First Meet</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Distance</p>
                  <p className="font-mono-tech text-slate-600">617 KM</p>
                </div>
              </div>

              <div className="bg-slate-800 text-white text-center py-2.5 rounded uppercase text-xs font-bold tracking-widest group-hover:bg-rose-500 transition-colors shadow-md">
                Tap to Board
              </div>
            </div>
          </div>
        </div>

        {/* ================= STAGE 2: THE JOURNEY ================= */}
        <div className={`transition-all duration-500 w-full flex justify-center ${stage === 2 ? 'opacity-100' : 'opacity-0 pointer-events-none absolute'}`}>
          <div className="flex flex-col items-center animate-fade-in w-full max-w-sm">

            <div className="mb-6 text-center">
              <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">The Journey</p>
              <h2 className="text-2xl font-serif text-slate-800">Kolkata → Jalpaiguri</h2>
            </div>

            {/* Distance Visual */}
            <div className="w-full max-w-[280px] mb-8">
              <div className="relative h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-800 to-rose-500 animate-slide"></div>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-xs text-slate-500">0 km</span>
                <span className="text-xs font-bold text-slate-700 animate-pulse-slow">616 km</span>
              </div>
            </div>

            {/* Train Animation */}
            <div className="relative w-full h-24 mb-8 overflow-hidden rounded-lg bg-gradient-to-r from-slate-100 to-rose-50 border border-slate-200">
              <div className="absolute top-1/2 -translate-y-1/2" style={{ animation: 'trainMove 3s ease-in-out infinite' }}>
                <Train className="w-10 h-10 text-slate-700" />
              </div>
            </div>

            <p className="text-sm text-slate-600 text-center mb-8 italic px-4">
              Every kilometer made the heart louder. <br />
              Every minute felt closer than the last.
            </p>

            <button
              onClick={startJourney}
              className="px-10 py-3 rounded-full bg-gradient-to-r from-slate-800 to-rose-600 text-white font-bold shadow-xl active:scale-95 transition-all"
            >
              Arrive at Station
            </button>
          </div>
        </div>

        {/* ================= STAGE 3: SHE CAME FOR ME ================= */}
        <div className={`transition-all duration-500 w-full flex justify-center ${stage === 3 ? 'opacity-100' : 'opacity-0 pointer-events-none absolute'}`}>
          <div className="flex flex-col items-center animate-blur-fade w-full max-w-md">

            <div className="flex items-center gap-2 mb-6 text-rose-800/80 bg-white/50 px-3 py-1 rounded-full border border-slate-200">
              <MapPin className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Jalpaiguri • 9:00 PM</span>
            </div>

            <h2 className="text-2xl font-serif text-slate-800 mb-6 text-center">
              and you were there for me... <br />
              with...
            </h2>

            {/* Gift Icons */}
            <div className="flex items-center justify-center gap-8 mb-8">
              <div className="flex flex-col items-center animate-pop" style={{ animationDelay: '0.2s' }}>
                <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center mb-2 shadow-lg ring-4 ring-white">
                  <Flower2 className="w-8 h-8 text-rose-500" />
                </div>
                <span className="text-xs text-slate-600 font-medium">a Flower</span>
              </div>

              <div className="flex flex-col items-center animate-pop" style={{ animationDelay: '0.4s' }}>
                <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mb-2 shadow-lg ring-4 ring-white">
                  <Candy className="w-8 h-8 text-amber-600" />
                </div>
                <span className="text-xs text-slate-600 font-medium">a Chocolate</span>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 shadow-xl max-w-xs mb-8">
              <p className="text-sm text-slate-700 leading-relaxed text-center">
                you crossed the city.<br />
                you waited at the platform.<br />
                With a flower. With chocolate.<br />
                <span className="font-bold text-rose-600 block mt-2 text-lg font-hand">With love.</span>
              </p>
            </div>

            <button
              onClick={revealMoment}
              className="px-10 py-4 rounded-full bg-slate-800 text-white font-bold shadow-xl active:scale-95 transition-all hover:bg-rose-600 flex items-center gap-2"
            >
              The First Hug
              <Heart className="w-5 h-5 fill-white" />
            </button>
          </div>
        </div>

        {/* ================= STAGE 4: THE MOMENT (FULL SCREEN VIDEO) ================= */}
        <div className={`transition-all duration-1000 w-full h-full fixed top-0 left-0 ${stage === 4 ? 'opacity-100 z-50 bg-black/90' : 'opacity-0 pointer-events-none'}`}>
          <div className="flex flex-col items-center justify-center h-full w-full animate-fade-in relative overflow-hidden">

            <CrowdSilhouettes />

            {/* Video Player */}
            <div className="relative w-full max-w-[340px] aspect-[9/16] max-h-[80vh] bg-black rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 z-10">
              <video
                ref={videoRef}
                src="/videos/station-hug.mp4"
                className="w-full h-full object-cover"
                loop
                playsInline
                onPlay={() => setVideoPlaying(true)}
                onPause={() => setVideoPlaying(false)}
              />

              {!videoPlaying && (
                <div
                  onClick={handleVideoPlay}
                  className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm cursor-pointer"
                >
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 hover:scale-110 transition-transform">
                    <Play className="w-10 h-10 text-white fill-white ml-1" />
                  </div>
                </div>
              )}

              {videoPlaying && (
                <div onClick={handleVideoPlay} className="absolute inset-0 bg-transparent cursor-pointer flex items-end justify-center pb-12">
                  <div className="bg-black/50 text-white/80 text-xs px-3 py-1 rounded-full backdrop-blur-md">Tap to pause</div>
                </div>
              )}

              {/* Caption Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 pointer-events-none pt-20">
                <p className="text-white text-center text-sm font-light leading-relaxed">
                  "In front of everyone,
                  <br />
                  <span className="font-medium text-rose-300">nothing else mattered.</span>"
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate("/hug/wish")}
              className="mt-8 px-8 py-3 rounded-full bg-white text-slate-900 font-bold text-sm shadow-2xl active:scale-95 transition-all hover:bg-rose-50 z-20 flex items-center gap-2"
            >
              Hold This Moment
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Footer - Hidden on Video Stage */}
      {stage !== 4 && (
        <div className="absolute bottom-6 text-slate-400 text-[9px] tracking-widest uppercase flex flex-col items-center gap-1 animate-fade pointer-events-none w-full text-center">
          <span>created by <b className="text-slate-600">Swarnadip</b></span>
          <span className="text-[8px] opacity-70">with love • 2026</span>
        </div>
      )}

    </div>
  );
}