import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Volume2, VolumeX, Play, Pause, Music } from "lucide-react";

// --- CSS Styles ---
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Lato:wght@300;400;700&family=Great+Vibes&display=swap');

  @keyframes float {
    0% { transform: translateY(0px) rotate(0deg); opacity: 0.8; }
    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
  }
  @keyframes wave {
    0%, 100% { height: 10px; }
    50% { height: 25px; }
  }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .font-handwriting { font-family: 'Great Vibes', cursive; }
  .animate-fade-up { animation: fadeInUp 1s ease-out forwards; opacity: 0; }
  .delay-100 { animation-delay: 0.1s; }
  .delay-300 { animation-delay: 0.3s; }
  .delay-500 { animation-delay: 0.5s; }
  .delay-700 { animation-delay: 0.7s; }

  .music-bar {
    width: 4px;
    background-color: #f43f5e;
    border-radius: 2px;
    animation: wave 1s ease-in-out infinite;
  }
  .bar-1 { animation-delay: 0.0s; }
  .bar-2 { animation-delay: 0.2s; }
  .bar-3 { animation-delay: 0.4s; }
  .bar-4 { animation-delay: 0.1s; }
`;

const FallingPetals = () => {
  const petals = Array.from({ length: 15 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {petals.map((_, i) => (
        <div
          key={i}
          className="absolute opacity-60 rounded-tl-[100%] rounded-br-[100%]"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-10%',
            width: `${Math.random() * 10 + 8}px`,
            height: `${Math.random() * 10 + 8}px`,
            backgroundColor: Math.random() > 0.5 ? '#ffb7b2' : '#fecdd3',
            animation: `float ${12 + Math.random() * 10}s linear infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  );
};

export default function RoseDayStart() {
  const [isPlaying, setIsPlaying] = useState(true); // Default to playing (autoPlay)
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const navigate = useNavigate();

  // Handle Play/Pause (Main Click)
  const handlePlayPause = () => {
    if (!videoRef.current) return;
    
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  // Handle Mute/Unmute (Corner Button)
  const handleMuteToggle = (e) => {
    e.stopPropagation(); // Prevent triggering play/pause
    if (!videoRef.current) return;

    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <div className="h-[100dvh] w-full bg-gradient-to-b from-rose-50 via-pink-50 to-rose-100 flex flex-col items-center justify-center px-4 relative overflow-hidden font-sans select-none">
      <style>{styles}</style>
      
      {/* Background & Ambience */}
      <FallingPetals />
      
      {/* Chapter Label */}
      <div className="absolute top-6 flex items-center gap-2 opacity-60 animate-fade-up">
        <div className="h-px w-8 bg-rose-400"></div>
        <p className="text-[10px] md:text-xs font-bold text-rose-500 tracking-[0.3em] uppercase">
          Chapter One
        </p>
        <div className="h-px w-8 bg-rose-400"></div>
      </div>

      {/* Main Content Wrapper */}
      <div className="w-full flex flex-col items-center z-10">
        
        {/* === POLAROID VIDEO FRAME === */}
        <div 
          className="relative bg-white p-2 pb-8 rounded-lg shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-700 cursor-pointer group animate-fade-up delay-100 w-[75vw] max-w-[280px]"
          onClick={handlePlayPause}
        >
          {/* Tape Effect */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-white/30 backdrop-blur-sm border border-white/40 rotate-2 shadow-sm z-20"></div>

          <div className="relative aspect-square w-full bg-gray-100 overflow-hidden rounded-sm border border-gray-200">
            <video
              ref={videoRef}
              src="/videos/first-reel.mp4"
              autoPlay
              loop
              muted
              playsInline
              webkit-playsinline="true"
              className="w-full h-full object-cover"
            />

            {/* Play/Pause Overlay (Center) */}
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[1px] transition-all duration-300">
                <div className="bg-white/30 backdrop-blur-md p-4 rounded-full shadow-lg border border-white/50 active:scale-95 transition-transform">
                  <Play className="w-8 h-8 text-white fill-white ml-1" />
                </div>
              </div>
            )}

            {/* Mute Button (Bottom Right) */}
            <button 
              onClick={handleMuteToggle}
              className="absolute bottom-3 right-3 bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/20 hover:bg-black/60 transition-colors z-20"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-white" />
              ) : (
                <Volume2 className="w-4 h-4 text-white" />
              )}
            </button>
          </div>
          
          {/* Handwritten Caption */}
          <div className="absolute bottom-2 left-0 right-0 text-center">
             <p className="text-lg md:text-xl text-gray-600 font-handwriting transform -rotate-2 opacity-80">The moment I stopped scrolling...</p>
          </div>
        </div>

        {/* === STORY TEXT === */}
        <div className="mt-6 md:mt-10 text-center space-y-3 md:space-y-5 w-full px-4">
          
          <div className="flex items-center justify-center gap-2 animate-fade-up delay-300">
             <Music className="w-4 h-4 text-rose-400" />
             <p className="text-lg md:text-xl text-rose-900 font-serif leading-relaxed italic">
               It started with a song.
             </p>
             {/* Mini Audio Visualizer (Only shows when playing + unmuted) */}
             {isPlaying && !isMuted && (
               <div className="flex items-end gap-1 h-4">
                 <div className="music-bar bar-1 h-2"></div>
                 <div className="music-bar bar-2 h-4"></div>
                 <div className="music-bar bar-3 h-3"></div>
                 <div className="music-bar bar-4 h-2"></div>
               </div>
             )}
          </div>
          
          <div className="h-px w-12 bg-rose-200 mx-auto my-3 animate-fade-up delay-500"></div>

          <p className="text-rose-700 font-light leading-relaxed text-sm animate-fade-up delay-500">
            A random reel,<br />
            on a quiet night,<br />
            that didn’t let me scroll away.
          </p>
        </div>

        {/* === ACTION BUTTON === */}
        <button
          onClick={() => navigate("/rose-day/wish")}
          className="mt-8 md:mt-12 group relative px-8 py-3 rounded-full bg-white/80 backdrop-blur-sm border border-rose-200 text-rose-700 text-sm font-bold tracking-wide shadow-sm active:scale-95 active:bg-white transition-all duration-200 animate-fade-up delay-700"
        >
          <span className="flex items-center gap-2">
            Open the Wish <span className="group-hover:translate-x-1 transition-transform">→</span>
          </span>
        </button>

      </div>

      <div className="absolute bottom-6 text-rose-900/40 text-[10px] tracking-widest uppercase flex flex-col items-center gap-1 animate-fade-up delay-700">
        <span>created by <b className="text-rose-900/60">Swarnadip</b> for <b className="text-rose-900/60">Shree</b></span>
        <span className="text-[9px] opacity-70">With Love • 2026</span>
      </div>

    </div>
  );
}