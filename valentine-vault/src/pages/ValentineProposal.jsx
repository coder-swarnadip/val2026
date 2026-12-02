import { useState, useRef } from "react";
import { Heart, Stars, Music, Volume2, VolumeX } from "lucide-react";
import confetti from "canvas-confetti";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Great+Vibes&display=swap');
  @keyframes heartbeat { 0%, 100% { transform: scale(1); } 25% { transform: scale(1.1); } 50% { transform: scale(1); } 75% { transform: scale(1.1); } }
  .font-hand { font-family: 'Great Vibes', cursive; }
  .animate-heartbeat { animation: heartbeat 1.5s infinite; }
`;

export default function ValentineProposal() {
  const [accepted, setAccepted] = useState(false);
  const [noBtnPos, setNoBtnPos] = useState({ x: 0, y: 0 });
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  const handleNoHover = () => {
    const x = Math.random() * 150 - 75;
    const y = Math.random() * 150 - 75;
    setNoBtnPos({ x, y });
  };

  const handleYes = () => {
    setAccepted(true);
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
    
    // Massive Confetti Explosion
    const duration = 3000;
    const end = Date.now() + duration;
    (function frame() {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#f43f5e', '#fb7185'] });
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#f43f5e', '#fb7185'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  };

  return (
    <div className="h-[100dvh] w-full bg-gradient-to-b from-rose-50 to-pink-100 flex flex-col items-center justify-center relative overflow-hidden font-sans select-none text-slate-800">
      <style>{styles}</style>
      <audio ref={audioRef} src="/audio/valentine-song.mp3" loop />

      {/* Mute Button */}
      <button onClick={() => { setIsMuted(!isMuted); if(audioRef.current) audioRef.current.muted = !isMuted; }} className="absolute top-4 right-4 p-2 bg-white/50 rounded-full z-50">
        {isMuted ? <VolumeX className="w-5 h-5 text-rose-600"/> : <Volume2 className="w-5 h-5 text-rose-600"/>}
      </button>

      {!accepted ? (
        <div className="w-full max-w-sm px-6 text-center z-10 flex flex-col items-center">
          <div className="mb-8 relative inline-block">
             <div className="absolute inset-0 bg-rose-400 blur-2xl opacity-40 animate-pulse"></div>
             {/* HER BEST PHOTO */}
             <img src="/images/her-best-photo.jpg" alt="Shree" className="relative w-40 h-40 rounded-full object-cover border-4 border-white shadow-2xl mx-auto" />
             <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full shadow-md">
                <Heart className="w-6 h-6 text-rose-500 fill-rose-500 animate-heartbeat" />
             </div>
          </div>

          <h1 className="text-3xl font-serif text-rose-900 mb-2">My Dearest Shree,</h1>
          <p className="text-slate-600 mb-10 text-sm leading-relaxed px-2">
            You guided me as my <i>Rother Sarothi</i>.<br/>
            You loved me as my wife for those 2 days.<br/>
            Now, I want to make it official for eternity.<br/>
            <br/>
            <span className="font-bold text-rose-700 text-lg">Will you be my Valentine?</span>
          </p>

          <div className="flex flex-col gap-4 items-center w-full">
            <button 
              onClick={handleYes}
              className="w-full py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white text-lg font-bold rounded-xl shadow-xl active:scale-95 transition-all hover:shadow-2xl hover:scale-105"
            >
              YES, Forever! 💍
            </button>
            
            <button
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
              style={{ transform: `translate(${noBtnPos.x}px, ${noBtnPos.y}px)`, transition: 'transform 0.2s' }}
              className="px-8 py-2 bg-white/50 text-slate-400 text-xs rounded-full border border-slate-200"
            >
              No (Not an option)
            </button>
          </div>
        </div>
      ) : (
        /* AFTER YES */
        <div className="w-full h-full flex flex-col items-center justify-center text-center z-20 relative px-6">
          <div className="bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border-2 border-rose-100 relative">
             <Stars className="w-12 h-12 text-amber-400 mx-auto mb-4 animate-spin-slow" />
             
             <h1 className="text-4xl font-hand text-rose-600 mb-4">Happy Valentine's Day!</h1>
             
             <p className="text-slate-700 font-serif leading-relaxed text-sm">
               I promise to hold on through the distance.<br/>
               I promise to feed you again.<br/>
               I promise to treat you like my child, always.<br/>
               <br/>
               <span className="font-bold text-lg">I love you, Shree.</span>
             </p>
             
             <p className="mt-8 text-[10px] text-slate-400 uppercase tracking-widest">
               Forever Yours,<br/>Swarnadip
             </p>
          </div>
        </div>
      )}
    </div>
  );
}