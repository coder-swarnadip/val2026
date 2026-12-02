import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Music, Heart, Video, MapPin, Volume2, VolumeX } from "lucide-react";

// --- Shared CSS Styles ---
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Lato:wght@300;400;700&family=Great+Vibes&display=swap');

  @keyframes float {
    0% { transform: translateY(0px) rotate(0deg); opacity: 0.8; }
    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
  }
  @keyframes heartbeat {
    0% { transform: scale(1); }
    14% { transform: scale(1.1); }
    28% { transform: scale(1); }
    42% { transform: scale(1.1); }
    70% { transform: scale(1); }
  }
  .animate-heartbeat { animation: heartbeat 1.5s infinite; }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes popIn {
    0% { opacity: 0; transform: scale(0.5); }
    70% { opacity: 1; transform: scale(1.1); }
    100% { opacity: 1; transform: scale(1); }
  }
  @keyframes wave {
    0%, 100% { height: 10px; }
    50% { height: 25px; }
  }
  
  .font-handwriting { font-family: 'Great Vibes', cursive; }
  .animate-fade-up { animation: fadeInUp 1s ease-out forwards; opacity: 0; }
  .animate-pop-in { animation: popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; opacity: 0; }
  
  .delay-100 { animation-delay: 0.1s; }
  .delay-200 { animation-delay: 0.2s; }
  .delay-300 { animation-delay: 0.3s; }
  .delay-500 { animation-delay: 0.5s; }
  .delay-700 { animation-delay: 0.7s; }
  .delay-1000 { animation-delay: 1s; }

  .music-bar {
    width: 4px;
    background-color: #f43f5e;
    border-radius: 2px;
    animation: wave 1s ease-in-out infinite;
  }
  .bar-1 { animation-delay: 0.0s; }
  .bar-2 { animation-delay: 0.2s; }
  .bar-3 { animation-delay: 0.4s; }
`;

// --- Falling Petals Component ---
const FallingPetals = () => {
  const petals = Array.from({ length: 12 }); // Reduced count for mobile performance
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

export default function ProposeIntro() {
  const [stage, setStage] = useState(0); 
  const [showRealPhotos, setShowRealPhotos] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  const navigate = useNavigate();
  const audioRef = useRef(null);

  const startExperience = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch((e) => console.log("Audio play failed", e));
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
    <div className="h-[100dvh] w-full bg-gradient-to-b from-rose-50 via-pink-50 to-rose-100 flex flex-col items-center justify-center px-4 relative overflow-hidden font-sans select-none">
      <style>{styles}</style>
      <audio ref={audioRef} src="/audio/propose-bgm.mp3" loop />
      
      <FallingPetals />
      
      {/* Chapter Label - Smaller on mobile */}
      <div className="absolute top-6 flex items-center gap-2 opacity-60 animate-fade-up z-20">
        <div className="h-px w-6 bg-rose-400"></div>
        <p className="text-[10px] font-bold text-rose-500 tracking-[0.3em] uppercase">
          Chapter Two
        </p>
        <div className="h-px w-6 bg-rose-400"></div>
      </div>

      {/* Main Content Area */}
      <div className="w-full flex flex-col items-center z-10 max-w-sm mx-auto">

        {/* ================= STAGE 0: MUSIC START ================= */}
        {stage === 0 && (
          <div className="flex flex-col items-center w-full animate-fade-up delay-100">
            
            <h1 className="text-xl md:text-2xl font-serif text-rose-900 mb-8 tracking-wide opacity-80 text-center">
               It's a little too quiet here...
            </h1>

            {/* The "Excuse" Interaction */}
            <div 
              className="relative cursor-pointer group"
              onClick={startExperience}
            >
               <div className="absolute inset-0 bg-rose-400 rounded-full blur-xl opacity-20 group-hover:opacity-50 animate-pulse transition-opacity duration-500"></div>
               
               <div className="relative bg-white/50 backdrop-blur-sm p-6 md:p-8 rounded-full shadow-2xl border border-white/60 group-active:scale-95 transition-transform duration-200">
                  <Heart className="w-12 h-12 md:w-16 md:h-16 text-rose-500 fill-rose-200 animate-heartbeat" />
               </div>

               <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-max opacity-60 animate-bounce">
                  <p className="text-[10px] md:text-xs text-rose-800 font-bold uppercase tracking-[0.2em]">
                    Tap to make it beat
                  </p>
               </div>
            </div>

            <p className="mt-20 text-rose-800/60 text-xs md:text-sm leading-relaxed font-light max-w-[200px] text-center">
              My world was silent<br/>
              until you walked in.
            </p>
          </div>
        )}

        {/* ================= STAGE 1: ANIME MEMORY ================= */}
        {stage === 1 && (
          <div className="flex flex-col items-center w-full animate-fade-up">
            
            {/* Polaroid Frame - Responsive Width */}
            <div className="relative bg-white p-2 pb-8 rounded-lg shadow-2xl rotate-[-2deg] w-[80vw] max-w-[260px]">
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-4 bg-white/30 backdrop-blur-sm border border-white/40 rotate-[-1deg] shadow-sm z-20"></div>
               
               <div className="relative aspect-[4/3] w-full bg-gray-100 overflow-hidden rounded-sm border border-gray-200">
                  <img src="/images/anime-meet.jpg" className="w-full h-full object-cover" alt="Anime Meet" />
               </div>
               
               <div className="absolute bottom-2 left-0 right-0 text-center">
                  <p className="text-lg text-gray-600 font-handwriting transform rotate-1 opacity-80">We talked through nights...</p>
               </div>
            </div>

            <div className="mt-6 text-center space-y-3 px-2">
               <div className="flex items-center justify-center gap-2">
                 <p className="text-base md:text-lg text-rose-900 font-serif italic">"Argued till mornings..."</p>
                 {!isMuted && (
                   <div className="flex items-end gap-0.5 h-3">
                     <div className="music-bar bar-1 h-1.5 w-0.5"></div>
                     <div className="music-bar bar-2 h-3 w-0.5"></div>
                     <div className="music-bar bar-3 h-2 w-0.5"></div>
                   </div>
                 )}
               </div>

               <p className="text-rose-700 font-light text-xs md:text-sm leading-relaxed">
                 Just two strangers on Instagram.<br/>
                 A debate at 6 AM.<br/>
                 Who knew that angry reply would lead to <b>forever?</b>
               </p>
            </div>

            <button
              onClick={() => setStage(2)}
              className="mt-8 w-10 h-10 flex items-center justify-center rounded-full bg-white border border-rose-100 shadow-md text-rose-500 active:scale-90 transition-transform"
            >
              ↓
            </button>
          </div>
        )}

        {/* ================= STAGE 2: REALITY ================= */}
        {stage === 2 && (
          <div className="flex flex-col items-center w-full animate-fade-up">
             
             {!showRealPhotos ? (
                // SUB-STAGE 2A: Anime Video Call
                <>
                  <div className="relative bg-white p-2 pb-8 rounded-lg shadow-2xl rotate-2 w-[80vw] max-w-[260px]">
                     <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-4 bg-white/30 backdrop-blur-sm border border-white/40 rotate-2 shadow-sm z-20"></div>
                     
                     <div className="relative aspect-square w-full bg-gray-100 overflow-hidden rounded-sm">
                        <img src="/images/anime-video-call.jpg" className="w-full h-full object-cover" alt="Video Call" />
                        <div className="absolute bottom-2 right-2 bg-black/40 p-1 rounded-full backdrop-blur-md">
                           <Video className="w-3 h-3 text-white" />
                        </div>
                     </div>
                     
                     <div className="absolute bottom-2 left-0 right-0 text-center">
                        <p className="text-lg text-gray-600 font-handwriting transform -rotate-1 opacity-80">Screens & Silence</p>
                     </div>
                  </div>

                  <div className="mt-6 text-center space-y-3 px-4">
                     <p className="text-base md:text-lg text-rose-900 font-serif italic">"Different cities. Same feeling."</p>
                     <p className="text-rose-700/80 text-xs md:text-sm">We built a world through screens.<br/>But I always wondered...</p>
                  </div>

                  <button
                    onClick={() => setShowRealPhotos(true)}
                    className="mt-6 px-6 py-2.5 rounded-full bg-rose-100 text-rose-700 text-xs md:text-sm font-bold shadow-sm active:scale-95 transition-all"
                  >
                    See Our Reality →
                  </button>
                </>
             ) : (
                // SUB-STAGE 2B: Real Photo Grid (Optimized for Mobile)
                <div className="w-full flex flex-col items-center animate-fade-up">
                   
                   {/* The Pile - Scaled for Mobile */}
                   <div className="relative w-full h-[320px] mt-2 mb-2">
                      {/* Background Photos - Using percentages for fluid layout */}
                      <div className="absolute left-[5%] top-0 rotate-[-12deg] z-10 w-20 h-20 bg-white p-1 shadow-md rounded animate-pop-in delay-100"><img src="/images/real-1.jpg" className="w-full h-full object-cover" /></div>
                      <div className="absolute right-[5%] top-4 rotate-[12deg] z-10 w-20 h-20 bg-white p-1 shadow-md rounded animate-pop-in delay-200"><img src="/images/real-2.jpg" className="w-full h-full object-cover" /></div>
                      <div className="absolute left-[2%] top-28 rotate-[-6deg] z-20 w-20 h-20 bg-white p-1 shadow-md rounded animate-pop-in delay-300"><img src="/images/real-3.jpg" className="w-full h-full object-cover" /></div>
                      <div className="absolute right-[2%] top-24 rotate-[6deg] z-20 w-20 h-20 bg-white p-1 shadow-md rounded animate-pop-in delay-500"><img src="/images/real-4.jpg" className="w-full h-full object-cover" /></div>
                      
                      {/* Bottom layer images positioned to not cover the button */}
                      <div className="absolute left-[10%] bottom-8 rotate-[-8deg] z-30 w-20 h-20 bg-white p-1 shadow-md rounded animate-pop-in delay-700"><img src="/images/real-5.jpg" className="w-full h-full object-cover" /></div>
                      <div className="absolute right-[10%] bottom-4 rotate-[8deg] z-30 w-20 h-20 bg-white p-1 shadow-md rounded animate-pop-in delay-700"><img src="/images/real-6.jpg" className="w-full h-full object-cover" /></div>

                      {/* Main Center Photo */}
                      <div className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 z-40">
                         <div className="w-40 h-52 bg-white p-1.5 pb-6 shadow-2xl rounded-sm rotate-0 animate-pop-in delay-1000">
                            <img src="/images/real-7.jpg" className="w-full h-full object-cover bg-gray-100" />
                            <div className="absolute bottom-1.5 left-0 right-0 text-center">
                               <p className="text-gray-600 font-handwriting text-base">The first touch...</p>
                            </div>
                            <div className="absolute -top-2 -right-2 bg-rose-500 p-1.5 rounded-full shadow-lg animate-bounce z-50">
                               <MapPin className="w-3 h-3 text-white" />
                            </div>
                         </div>
                      </div>
                   </div>

                   <p className="text-xs md:text-sm text-rose-800 font-serif leading-relaxed px-4 text-center animate-fade-up delay-1000">
                       From screens on Nov 21st...<br/> To holding hands on Jan 17th.<br/><br/>
                      <span className="font-bold text-rose-600 bg-rose-100 px-2 py-0.5 rounded mt-1 inline-block">The reality was better.</span>
                   </p>

                   <button
                     onClick={() => setStage(3)}
                     className="mt-6 w-10 h-10 flex items-center justify-center rounded-full bg-white border border-rose-100 shadow-md text-rose-500 active:scale-90 transition-transform"
                   >
                     ↓
                   </button>
                </div>
             )}
          </div>
        )}

        {/* ================= STAGE 3: BRIDGE ================= */}
        {stage === 3 && (
          <div className="flex flex-col items-center w-full animate-fade-up text-center px-4">
             <div className="mb-6 relative">
                <div className="absolute inset-0 bg-rose-300 blur-2xl opacity-40 rounded-full animate-pulse"></div>
                <Heart className="w-16 h-16 md:w-20 md:h-20 text-rose-500 relative z-10 fill-rose-100 animate-float-slow" />
             </div>

             <h2 className="text-xl md:text-2xl text-rose-900 font-light leading-relaxed mb-6">
                Somehow,<br/>
                we chose each other<br/>
                <span className="font-serif italic text-2xl md:text-3xl">before we ever touched.</span>
             </h2>

             <p className="text-rose-700/70 text-xs md:text-sm mb-10">
                And now, I have a question for you.
             </p>

             <button
                onClick={() => navigate("/propose/her")}
                className="w-full py-3.5 rounded-full bg-white border border-rose-200 text-rose-600 font-bold text-base shadow-sm active:bg-rose-50 active:scale-95 transition-all duration-300"
             >
                Open the Question →
             </button>
          </div>
        )}
      </div>

      {/* Signature Footer */}
       <div className="absolute bottom-6 text-rose-900/40 text-[10px] tracking-widest uppercase flex flex-col items-center gap-1 animate-fade-up delay-700">
        <span>created by <b className="text-rose-900/60">Swarnadip</b> for <b className="text-rose-900/60">Shree</b></span>
        <span className="text-[9px] opacity-70">With Love • 2026</span>
      </div>

      {/* Global Mute Button */}
      <button 
        onClick={toggleMute}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition-colors z-50"
      >
        {isMuted ? <VolumeX className="w-5 h-5 text-rose-500"/> : <Volume2 className="w-5 h-5 text-rose-500"/>}
      </button>

    </div>
  );
}