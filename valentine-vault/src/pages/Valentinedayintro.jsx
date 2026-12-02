import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, MapPin, Volume2, VolumeX, Calendar, Car, Sparkles, Play, Pause } from "lucide-react";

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
    60% { transform: scale(1.05); opacity: 1; }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-30px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes drawLine {
    from { stroke-dashoffset: 1000; }
    to { stroke-dashoffset: 0; }
  }
  @keyframes blurFocus {
    0% { filter: blur(20px); opacity: 0; }
    100% { filter: blur(0px); opacity: 1; }
  }
  @keyframes heartbeat {
    0%, 100% { transform: scale(1); }
    25% { transform: scale(1.1); }
    50% { transform: scale(1); }
    75% { transform: scale(1.05); }
  }
  @keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOutLeft {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(-100%); opacity: 0; }
  }

  .font-hand { font-family: 'Great Vibes', cursive; }
  .animate-fade { animation: fadeUp 0.8s ease-out forwards; }
  .animate-pop { animation: popIn 0.6s ease-out forwards; }
  .animate-slide { animation: slideIn 0.8s ease-out forwards; }
  .animate-blur-focus { animation: blurFocus 2s ease-out forwards; }
  .animate-heartbeat { animation: heartbeat 1.5s ease-in-out infinite; }
  
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

  .draw-line {
    stroke-dasharray: 1000;
    stroke-dashoffset: 1000;
    animation: drawLine 3s ease-in-out forwards;
  }
`;

/* ---------------- FLOATING HEARTS ---------------- */
const FloatingHearts = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {Array.from({ length: 20 }).map((_, i) => (
      <div
        key={i}
        className="absolute text-rose-300/40"
        style={{
          left: `${Math.random() * 100}%`,
          top: '-10%',
          fontSize: `${Math.random() * 20 + 10}px`,
          animation: `float ${15 + Math.random() * 8}s linear infinite`,
          animationDelay: `${Math.random() * 5}s`,
        }}
      >
        ❤️
      </div>
    ))}
  </div>
);

/* ---------------- MUSIC-SYNCED SLIDESHOW COMPONENT ---------------- */
const MusicSyncedSlideshow = ({ onComplete }) => {
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Photo data with captions
  const photos = [
    { src: "/images/v1.jpeg", caption: "jab we met..." },
    { src: "/images/v2.jpeg", caption: "The Proposal" },
    { src: "/images/v3.jpeg", caption: "Getting Closer" },
    { src: "/images/v5.jpeg", caption: "Against All Odds" },
    { src: "/images/v7.jpeg", caption: "Falling in Love with Everything" },
    { src: "/images/v8.jpeg", caption: "Finally in Your Arms" },
    { src: "/images/v9.jpeg", caption: "The Sadness of Festival" },
    { src: "/images/v10.jpeg", caption: "But Love Does Not Fade" },
    { src: "/images/v12.jpeg", caption: "The Peace After the Storm" },
    { src: "/images/v13.jpeg", caption: "Our journey continues..." },
  ];

  // Auto-advance every 3.5 seconds (synced with typical music rhythm)
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentPhoto((prev) => {
        if (prev < photos.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 3500); // 3.5 seconds per photo

    return () => clearInterval(timer);
  }, [isPlaying, photos.length]);

  // Handle manual navigation
  const goToNext = () => {
    if (currentPhoto < photos.length - 1) {
      setCurrentPhoto(currentPhoto + 1);
    }
  };

  const goToPrev = () => {
    if (currentPhoto > 0) {
      setCurrentPhoto(currentPhoto - 1);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md px-4 animate-fade">

      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-4 h-4 text-rose-500" />
        <h2 className="text-lg font-serif text-rose-900 text-center">Our Journey in Frames</h2>
        <Sparkles className="w-4 h-4 text-rose-500" />
      </div>

      {/* Main Photo Display */}
      <div className="relative w-full mb-6">

        {/* Polaroid Frame */}
        <div className="relative bg-white p-3 pb-12 rounded-lg shadow-2xl mx-auto w-[85vw] max-w-[340px]">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-rose-100/50 border border-rose-200/50 shadow-sm z-20"></div>

          {/* Photo Container with Transitions - NO CROP, SAME SIZE */}
          <div className="relative aspect-[4/5] w-full bg-rose-50 overflow-hidden rounded border border-rose-200 flex items-center justify-center">
            {photos.map((photo, index) => (
              <div
                key={index}
                className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out flex items-center justify-center ${index === currentPhoto
                    ? 'opacity-100 scale-100'
                    : index < currentPhoto
                      ? 'opacity-0 scale-95 -translate-x-full'
                      : 'opacity-0 scale-95 translate-x-full'
                  }`}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </div>

          {/* Caption */}
          <div className="absolute bottom-3 left-0 right-0 text-center px-2">
            <p className="text-lg text-gray-600 font-hand opacity-90 transition-opacity duration-500">
              {photos[currentPhoto].caption}
            </p>
          </div>
        </div>

        {/* Navigation Arrows - Touch Friendly */}
        <button
          onClick={goToPrev}
          disabled={currentPhoto === 0}
          className={`absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center transition-all ${currentPhoto === 0 ? 'opacity-30' : 'opacity-90 active:scale-90'
            }`}
        >
          <span className="text-rose-600 text-xl font-bold">‹</span>
        </button>

        <button
          onClick={goToNext}
          disabled={currentPhoto === photos.length - 1}
          className={`absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center transition-all ${currentPhoto === photos.length - 1 ? 'opacity-30' : 'opacity-90 active:scale-90'
            }`}
        >
          <span className="text-rose-600 text-xl font-bold">›</span>
        </button>
      </div>

      {/* Progress Dots */}
      <div className="flex gap-2 mb-6 flex-wrap justify-center">
        {photos.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPhoto(index)}
            className={`transition-all duration-300 rounded-full ${index === currentPhoto
                ? 'w-8 h-2 bg-rose-600'
                : index < currentPhoto
                  ? 'w-2 h-2 bg-rose-400'
                  : 'w-2 h-2 bg-rose-200'
              }`}
          />
        ))}
      </div>

      {/* Play/Pause Control */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="mb-6 px-4 py-2 rounded-full bg-white/60 border border-rose-200 text-rose-700 text-xs font-medium shadow-sm active:scale-95 transition-all flex items-center gap-2"
      >
        {isPlaying ? (
          <>
            <Pause className="w-3 h-3" />
            Pause
          </>
        ) : (
          <>
            <Play className="w-3 h-3" />
            Play
          </>
        )}
      </button>

      {/* Counter */}
      <p className="text-xs text-rose-600 mb-6 font-medium">
        {currentPhoto + 1} of {photos.length}
      </p>

      {/* Continue Button - Shows after viewing all or skipping */}
      {(currentPhoto === photos.length - 1 || !isPlaying) && (
        <button
          onClick={onComplete}
          className="px-8 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold shadow-lg active:scale-95 transition-all animate-pop"
        >
          Continue Journey →
        </button>
      )}
    </div>
  );
};

export default function ValentineDayIntro() {
  const navigate = useNavigate();
  const audioRef = useRef(null);

  const [stage, setStage] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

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

  return (
    <div className="h-[100dvh] w-full bg-gradient-to-b from-rose-50 via-pink-50 to-red-100 flex flex-col items-center relative overflow-hidden font-sans select-none text-rose-900">
      <style>{styles}</style>

      <audio ref={audioRef} src="/audio/valentine-bgm.mp3" loop />
      <FloatingHearts />

      {/* Header Label */}
      <div className="absolute top-6 flex items-center gap-2 opacity-60 animate-fade z-20">
        <div className="h-px w-8 bg-rose-400"></div>
        <p className="text-[10px] font-bold text-rose-600 tracking-[0.3em] uppercase">
          Chapter Eight • The Final Chapter
        </p>
        <div className="h-px w-8 bg-rose-400"></div>
      </div>

      {/* Mute Button */}
      <button
        onClick={toggleMute}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition-colors z-50 shadow-sm"
      >
        {isMuted ? <VolumeX className="w-5 h-5 text-rose-600" /> : <Volume2 className="w-5 h-5 text-rose-600" />}
      </button>

      {/* Main Scrollable Content */}
      <div className="w-full h-full overflow-y-auto no-scrollbar z-10">
        <div className="min-h-full w-full flex flex-col items-center justify-center px-4 py-20 pb-32">

          {/* ================= STAGE 0: THE JOURNEY ================= */}
          {stage === 0 && (
            <div className="flex flex-col items-center animate-fade w-full max-w-md text-center">

              <div className="mb-6 p-4 bg-white/60 rounded-full shadow-lg border border-rose-200">
                <Heart className="w-10 h-10 text-rose-500 animate-heartbeat" />
              </div>

              <h1 className="text-3xl font-serif text-rose-900 mb-4 leading-tight">
                From Strangers<br />
                to Forever
              </h1>

              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-rose-200 shadow-lg max-w-xs mb-8">
                <p className="text-sm text-rose-900 leading-relaxed">
                  November 1st, 2025 →<br />
                  Two people. Two cities.<br />
                  One hometown.<br />
                  Infinite conversations.<br /><br />
                  <span className="font-bold text-rose-600">And here we are.</span>
                </p>
              </div>

              <div className="space-y-2 mb-8">
                <p className="text-xs text-rose-700 font-medium">📍 616 kilometers apart</p>
                <p className="text-xs text-rose-700 font-medium">💝 But always together</p>
              </div>

              <button
                onClick={startExperience}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold shadow-lg active:scale-95 transition-all"
              >
                Our Story →
              </button>
            </div>
          )}

          {/* ================= STAGE 1: THE COINCIDENCE ================= */}
          {stage === 1 && (
            <div className="flex flex-col items-center animate-fade w-full max-w-md">

              <div className="flex items-center gap-2 mb-6">
                <MapPin className="w-5 h-5 text-rose-500" />
                <h2 className="text-xl font-serif text-rose-900">The connection</h2>
                <MapPin className="w-5 h-5 text-rose-500" />
              </div>

              {/* Connection Map */}
              <div className="relative w-full h-[300px] mb-8 bg-white/40 backdrop-blur-sm rounded-2xl border border-rose-200 p-6 shadow-xl">

                <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                  <line
                    x1="20%" y1="50%"
                    x2="80%" y2="50%"
                    stroke="#f43f5e"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    className="draw-line"
                  />
                </svg>

                {/* Kolkata */}
                <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col items-center animate-pop">
                  <div className="bg-rose-500 w-4 h-4 rounded-full shadow-lg mb-2"></div>
                  <div className="bg-white px-3 py-2 rounded-lg shadow-md border border-rose-200">
                    <p className="text-xs font-bold text-rose-900">Kolkata</p>
                    <p className="text-[10px] text-rose-700">Swarna</p>
                  </div>
                </div>

                {/* Jalpaiguri */}
                <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center animate-pop" style={{ animationDelay: '0.5s' }}>
                  <div className="bg-pink-500 w-4 h-4 rounded-full shadow-lg mb-2"></div>
                  <div className="bg-white px-3 py-2 rounded-lg shadow-md border border-rose-200">
                    <p className="text-xs font-bold text-rose-900">Jalpaiguri</p>
                    <p className="text-[10px] text-rose-700">Shree</p>
                  </div>
                </div>

                {/* Distance Label */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pop" style={{ animationDelay: '1s' }}>
                  616 km
                </div>
              </div>

              {/* Timeline */}
              <div className="w-full max-w-xs mb-8 space-y-2">
                <div className="flex items-center gap-3 animate-slide" style={{ animationDelay: '0.2s' }}>
                  <div className="w-2 h-2 bg-rose-400 rounded-full"></div>
                  <p className="text-xs text-rose-800">Nov 1 → First conversation</p>
                </div>
                <div className="flex items-center gap-3 animate-slide" style={{ animationDelay: '0.4s' }}>
                  <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                  <p className="text-xs text-rose-800">Dec 1 → In a relationship</p>
                </div>
                <div className="flex items-center gap-3 animate-slide" style={{ animationDelay: '0.6s' }}>
                  <div className="w-2 h-2 bg-rose-600 rounded-full"></div>
                  <p className="text-xs text-rose-800">Jan 17 → First hug at station</p>
                </div>
                <div className="flex items-center gap-3 animate-slide" style={{ animationDelay: '0.8s' }}>
                  <div className="w-2 h-2 bg-rose-700 rounded-full"></div>
                  <p className="text-xs text-rose-800">Jan 18 → First kiss, proposal</p>
                </div>
                <div className="flex items-center gap-3 animate-slide" style={{ animationDelay: '1s' }}>
                  <div className="w-2 h-2 bg-pink-600 rounded-full"></div>
                  <p className="text-xs text-rose-800">Jan 28-29 → the best days</p>
                </div>
              </div>

              <p className="text-sm text-center text-rose-800/80 mb-8 italic px-4">
                Different cities. Same hometown.<br />
                <span className="font-bold text-rose-600">One destiny.</span>
              </p>

              <button
                onClick={() => setStage(2)}
                className="px-8 py-3 rounded-full bg-white border border-rose-300 text-rose-700 font-bold shadow-md active:scale-95 transition-all"
              >
                Continue →
              </button>
            </div>
          )}

          {/* ================= STAGE 2: ROTHER SAROTHI ================= */}
          {stage === 2 && (
            <div className="flex flex-col items-center animate-fade w-full max-w-md">

              <div className="flex items-center gap-2 mb-6">
                <Car className="w-5 h-5 text-rose-500" />
                <h2 className="text-xl font-serif text-rose-900">Before "Shree"...</h2>
              </div>

              {/* Large Polaroid */}
              <div className="relative bg-white p-3 pb-12 rounded-lg shadow-2xl rotate-1 w-[85vw] max-w-[320px] mb-8">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-5 bg-rose-100/50 border border-rose-200/50 shadow-sm z-20 -rotate-1"></div>

                <div className="relative w-full bg-gray-100 overflow-hidden border border-rose-200">
                  <img
                    src="/images/rother-sarothi-anime.png"
                    alt="Rother Sarothi"
                    className="w-full h-auto object-contain"
                  />
                </div>

                <div className="absolute bottom-3 left-0 right-0 text-center">
                  <p className="text-xl text-gray-600 font-hand opacity-90">My Sarothi</p>
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-rose-200 shadow-lg max-w-xs mb-8">
                <p className="text-sm text-rose-900 leading-relaxed text-center">
                  You were my sarathi<br />
                  through every argument,<br />
                  every laugh,<br />
                  every 6 AM conversation.<br /><br />
                  <span className="font-bold text-rose-600">Before you were everything,<br />you were my Sarothi.</span>
                </p>
              </div>

              <button
                onClick={() => setStage(3)}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold shadow-lg active:scale-95 transition-all"
              >
                Our Moments →
              </button>
            </div>
          )}

          {/* ================= STAGE 3: MUSIC-SYNCED PHOTO SLIDESHOW ================= */}
          {stage === 3 && (
            <MusicSyncedSlideshow onComplete={() => setStage(4)} />
          )}

          {/* ================= STAGE 4: HER COMICS ================= */}
          {stage === 4 && (
            <div className="flex flex-col items-center animate-fade w-full max-w-md">

              <h2 className="text-xl font-serif text-rose-900 mb-4 text-center">
                She Created This
              </h2>

              <p className="text-sm text-rose-700 mb-6 text-center px-4 italic">
                When Shree wanted to capture our story...<br />
                she didn't just write it.<br />
                <span className="font-bold text-rose-600">She created it.</span>
              </p>

              {/* Comics Frame - Large, centered */}
              <div className="relative w-[90vw] max-w-[400px] mb-8 animate-blur-focus">
                <div className="relative bg-white p-3 pb-10 rounded-lg shadow-2xl">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-rose-100/50 border border-rose-200/50 shadow-sm z-20"></div>

                  <div className="relative w-full overflow-hidden rounded border-2 border-rose-200 bg-rose-50">
                    <img
                      src="/images/her-comics-for-us.jpg"
                      alt="Her Comics"
                      className="w-full h-auto object-contain"
                    />
                  </div>

                  <div className="absolute bottom-2 left-0 right-0 text-center">
                    <p className="text-lg text-gray-600 font-hand">Our story, her thought</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-rose-200 shadow-lg max-w-xs mb-8">
                <p className="text-sm text-rose-900 leading-relaxed text-center">
                  you took our moments,<br />
                  our inside story,<br />
                  our journey—<br /><br />
                  <span className="font-bold text-rose-600">And made it art.<br />
                    A one-page comic,<br />
                    just for us.</span>
                </p>
              </div>

              <button
                onClick={() => setStage(5)}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold shadow-lg active:scale-95 transition-all"
              >
                My Turn →
              </button>
            </div>
          )}

          {/* ================= STAGE 5: YOUR DRAWING ================= */}
          {stage === 5 && (
            <div className="flex flex-col items-center animate-fade w-full max-w-md">

              <h2 className="text-xl font-serif text-rose-900 mb-8 text-center">
                Through My Eyes by my hand
              </h2>

              {/* Drawing - Full reveal with blur focus */}
              <div className="relative w-[85vw] max-w-[340px] mb-8 animate-blur-focus">
                <div className="relative bg-white p-4 pb-12 rounded-lg shadow-2xl">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-rose-100/50 border border-rose-200/50 shadow-sm z-20"></div>

                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded border-2 border-rose-200">
                    <img
                      src="/images/my-drawing-of-her.jpg"
                      alt="My Drawing of Shree"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="absolute bottom-3 left-0 right-0 text-center">
                    <p className="text-xl text-gray-600 font-hand">whoever owns the art already owns the artist.</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/80 to-rose-50/80 backdrop-blur-md p-6 rounded-2xl border border-rose-200 shadow-xl max-w-xs mb-8">
                <p className="text-sm text-rose-900 leading-relaxed text-center">
                  The world sees your face.<br />
                  Your photos, captured moments.<br /><br />
                  <span className="font-bold text-rose-600">But I drew you the way<br />my heart feels you.</span>
                </p>
              </div>

              <button
                onClick={() => setStage(6)}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold shadow-lg active:scale-95 transition-all"
              >
                The Truth →
              </button>
            </div>
          )}

          {/* ================= STAGE 6: THE REALITY ================= */}
          {stage === 6 && (
            <div className="flex flex-col items-center animate-fade w-full max-w-md text-center px-4">

              <div className="mb-6">
                <div className="w-16 h-16 rounded-full bg-rose-900/10 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-rose-700" />
                </div>
                <h2 className="text-2xl font-serif text-rose-900">The Reality</h2>
              </div>

              <div className="bg-rose-900/5 backdrop-blur-sm rounded-2xl p-6 border border-rose-300 shadow-lg mb-8">
                <p className="text-sm text-rose-900 leading-relaxed">
                  616 kilometers. Again.<br />
                  Sad nights.<br />
                  Arguments that hurt.<br />
                  Disappointments.<br />
                  Family problems.<br />
                  Broken plans.<br /><br />
                
                </p>
              </div>

              <p className="text-base text-rose-900 font-serif italic mb-4">
                But here's what really matters...
              </p>

              <button
                onClick={() => setStage(7)}
                className="px-10 py-4 rounded-full bg-rose-900 text-white font-bold text-lg shadow-xl active:scale-95 transition-all"
              >
                The Choice ❤️
              </button>
            </div>
          )}

          {/* ================= STAGE 7: THE CHOICE / BRIDGE ================= */}
          {stage === 7 && (
            <div className="flex flex-col items-center animate-fade w-full max-w-md text-center px-4">

              <div className="text-6xl mb-6 animate-heartbeat">❤️</div>

              <h1 className="text-3xl font-serif text-rose-900 mb-6 leading-tight">
                Every Single Day,<br />
                <span className="font-hand text-4xl text-rose-600">I Choose You.</span>
              </h1>

              <div className="bg-gradient-to-br from-white/90 to-rose-50/90 backdrop-blur-md p-8 rounded-3xl border-2 border-rose-300 shadow-2xl mb-10">
                <p className="text-base text-rose-900 leading-relaxed">
                  Not because it's easy.<br />
                  Not because it's perfect.<br />
                  Not because distance doesn't hurt.<br /><br />

                  <span className="font-bold text-lg">
                    Because you're worth every kilometer.<br />
                    Every tear.<br />
                    Every wait.
                  </span><br /><br />

                  <span className="text-rose-600 font-serif italic">
                    616 kilometers can't change<br />
                    what November 1st created.
                  </span>
                </p>
              </div>

              <p className="text-sm text-rose-800/70 mb-8 italic">
                From November 1st to forever...
              </p>

              <button
                onClick={() => navigate("/valentine/wish")}
                className="group relative px-10 py-4 rounded-full bg-gradient-to-r from-rose-500 via-pink-600 to-red-500 text-white font-bold text-lg shadow-2xl shadow-rose-300/50 active:scale-95 transition-all hover:shadow-3xl flex items-center gap-2"
              >
                My Valentine's Promise
                <Heart className="w-5 h-5 fill-white group-hover:scale-125 transition-transform" />
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 text-rose-400 text-[9px] tracking-widest uppercase flex flex-col items-center gap-1 animate-fade pointer-events-none z-20">
        <span>created by <b className="text-rose-600">Swarnadip</b> for <b className="text-rose-600">Shree</b></span>
        <span className="text-[8px] opacity-70">With All My Heart • 2026</span>
      </div>

    </div>
  );
}