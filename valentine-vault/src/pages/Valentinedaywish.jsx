import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Volume2, VolumeX, Heart, Home, Calendar } from "lucide-react";

/* ---------------- STYLES ---------------- */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Great+Vibes&display=swap');

  @keyframes float {
    0% { transform: translateY(0) rotate(0deg); opacity: 0.5; }
    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes heartbeat {
    0%, 100% { transform: scale(1); }
    25% { transform: scale(1.15); }
    50% { transform: scale(1); }
    75% { transform: scale(1.1); }
  }
  @keyframes glow {
    0%, 100% { box-shadow: 0 0 20px rgba(244, 63, 94, 0.3); }
    50% { box-shadow: 0 0 40px rgba(244, 63, 94, 0.6); }
  }

  .font-hand { font-family: 'Great Vibes', cursive; }
  .animate-fade { animation: fadeUp 0.8s ease-out forwards; }
  .animate-heartbeat { animation: heartbeat 2s ease-in-out infinite; }
  .animate-glow { animation: glow 3s ease-in-out infinite; }
  
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

/* ---------------- FLOATING HEARTS ---------------- */
const FloatingHearts = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {Array.from({ length: 25 }).map((_, i) => (
      <div
        key={i}
        className="absolute"
        style={{
          left: `${Math.random() * 100}%`,
          top: '-10%',
          fontSize: `${Math.random() * 30 + 15}px`,
          animation: `float ${12 + Math.random() * 8}s linear infinite`,
          animationDelay: `${Math.random() * 5}s`,
        }}
      >
        {Math.random() > 0.5 ? '❤️' : '💕'}
      </div>
    ))}
  </div>
);

export default function ValentineDayWish() {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {});
    }
  }, []);

  const toggleMute = (e) => {
    e.stopPropagation();
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(audioRef.current.muted);
    }
  };

  return (
    <div className="h-[100dvh] w-full bg-gradient-to-b from-rose-100 via-pink-100 to-red-50 flex flex-col items-center relative overflow-hidden font-sans select-none text-rose-900">
      <style>{styles}</style>
      
      <audio ref={audioRef} src="/audio/wish.mp3" loop />
      <FloatingHearts />

      {/* Mute Button */}
      <button 
        onClick={toggleMute}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition-colors z-50 shadow-sm"
      >
        {isMuted ? <VolumeX className="w-5 h-5 text-rose-600"/> : <Volume2 className="w-5 h-5 text-rose-600"/>}
      </button>

      {/* Main Scrollable Content */}
      <div className="w-full h-full overflow-y-auto no-scrollbar z-10">
        <div className="min-h-full w-full flex flex-col items-center py-12 px-4 pb-32">

          {/* Header */}
          <div className="text-center mb-8 animate-fade">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-rose-500" />
              <p className="text-xs text-rose-600 tracking-widest uppercase font-bold">
                Valentine's Day 2026
              </p>
              <Calendar className="w-5 h-5 text-rose-500" />
            </div>
            
            <div className="text-7xl mb-4 animate-heartbeat">💝</div>
            
            <h1 className="text-4xl font-hand text-rose-600 mb-2">
              Dear Shree,
            </h1>
          </div>

          {/* The Letter */}
          <div className="w-full max-w-lg mx-auto animate-fade" style={{animationDelay: '0.3s'}}>
            
            {/* Main Letter Card */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl border-2 border-rose-200 shadow-2xl p-8 md:p-10 mb-8 animate-glow">
              
              <div className="space-y-6 text-rose-900 leading-relaxed">
                
                {/* Opening */}
                <p className="text-base md:text-lg">
                  <span className="font-serif italic text-rose-600 text-lg">November 1st, 2025.</span><br/>
                  A song. An argument. 6 AM conversations that should've ended hours ago.
                </p>

                <p className="text-base">
                  Who knew that disagreeing with a stranger's Instagram story would lead to <span className="font-bold text-rose-600">this</span>?
                </p>

                <div className="h-px w-full bg-gradient-to-r from-transparent via-rose-300 to-transparent my-6"></div>

                {/* The Journey */}
                <p className="text-base">
                  <span className="font-serif text-rose-600 font-semibold">From Kolkata to Jalpaiguri.</span><br/>
                  616 kilometers between us, yet somehow you felt closer than anyone ever had.
                </p>

                <p className="text-base">
                  We built something through screens first—<br/>
                  Video calls where we got physical on December 5th.<br/>
                  Christmas together, but apart.<br/>
                  New Year's kisses through pixels.<br/>
                  Date nights where distance couldn't touch us.
                </p>

                <div className="bg-rose-50 rounded-2xl p-6 my-6 border border-rose-200">
                  <p className="text-base italic text-center">
                    <span className="font-hand text-2xl text-rose-600 block mb-2">"January 17th, 9:00 PM"</span>
                    The train pulled in.<br/>
                    You were standing there with a flower and chocolate.<br/>
                    And in front of everyone, we held each other for the first time.
                  </p>
                </div>

                {/* The Best Moments */}
                <p className="text-base">
                  <span className="font-serif text-rose-600 font-semibold">January 18th.</span><br/>
                  White flowers. A long walk. The first kiss by Tista River.<br/>
                  The proposal that made everything real.<br/>
                  <span className="font-bold">You said yes.</span>
                </p>

                <p className="text-base">
                  <span className="font-serif text-rose-600 font-semibold">January 28th-29th.</span><br/>
                  I came back without telling anyone. Just for you.<br/>
                  Two days as husband and wife.<br/>
                  I fed you with my own hands like you were my child.<br/>
                  We lived a lifetime in 48 hours.
                </p>

                <div className="h-px w-full bg-gradient-to-r from-transparent via-rose-300 to-transparent my-6"></div>

                {/* The Reality */}
                <p className="text-base">
                  <span className="font-serif text-rose-600 font-semibold">But then...</span><br/>
                  January 30th. Long distance again.<br/>
                  Arguments. Family problems. Disappointment. Sad nights.<br/>
                  You got frustrated with me. I felt like I let you down.
                </p>

                <p className="text-base font-medium">
                  Distance returned. And I don't know when it'll end again.
                </p>

                <div className="bg-gradient-to-br from-rose-600 to-pink-600 rounded-2xl p-8 my-8 text-white shadow-xl">
                  <p className="text-lg md:text-xl font-serif text-center leading-relaxed">
                    But here's what I know, Shree:
                  </p>
                  <div className="h-px w-20 bg-white/50 mx-auto my-4"></div>
                  <p className="text-base leading-relaxed">
                    <span className="font-bold block mb-2">Every single day, I choose you.</span>
                    
                    Not because the distance is easy.<br/>
                    Not because we don't fight.<br/>
                    Not because everything is perfect.<br/><br/>

                    <span className="text-yellow-200 font-medium">
                      I choose you because even in the chaos,<br/>
                      even in the distance,<br/>
                      even in disappointment—
                    </span><br/><br/>

                    <span className="text-xl font-hand">My heart still walks back to you.</span>
                  </p>
                </div>

                {/* The Names */}
                <p className="text-base">
                  You were my <span className="font-hand text-xl text-rose-600">Sarothi</span> first—<br/>
                  
                </p>

                <p className="text-base">
                  Then you became <span className="font-hand text-xl text-rose-600">Shree</span>—<br/>
                  the name only I call you,<br/>
                  because you're mine in ways the world doesn't see.
                </p>

                <div className="h-px w-full bg-gradient-to-r from-transparent via-rose-300 to-transparent my-6"></div>

                {/* The Promise */}
                <div className="bg-rose-50 rounded-2xl p-8 border-2 border-rose-300">
                  <p className="text-lg font-serif text-rose-900 text-center mb-4">
                    <span className="font-hand text-3xl text-rose-600 block mb-2">for my Valentine</span>
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    I can't promise distance won't hurt.<br/>
                    I can't promise we won't argue at 6 AM again.<br/>
                    I can't promise perfection.<br/><br/>

                    <span className="font-bold text-rose-600 text-lg block my-4">
                      But I promise this:
                    </span>

                    I'll love you on the hardest days.<br/>
                    I'll choose you when it's difficult.<br/>
                    I'll hold your hand through the screens until I can hold it in person again.<br/><br/>

                    <span className="text-rose-700 font-medium">
                      I'll be your parth through every journey.<br/>
                      I'll be the one who feeds you like my child.<br/>
                      I'll be the one who draws you with love.<br/>
                      I'll be yours 616 kilometers away or right beside you.
                      and you are my shree, my love, my everything.
                    </span>
                  </p>
                </div>

                <div className="text-center pt-6">
                  <p className="text-2xl font-hand text-rose-600 mb-3">
                    Happy Valentine's Day, My Shree
                  </p>
                  
                  <p className="text-base text-rose-800">
                    From the boy who argued with you at 6 AM,<br/>
                    fell in love between screens,<br/>
                    and will choose you<br/>
                    <span className="font-hand text-2xl text-rose-600">every single day.</span>
                  </p>

                  <div className="mt-6 pt-6 border-t border-rose-200">
                    <p className="font-hand text-3xl text-rose-600">
                      Forever Yours,
                    </p>
                    <p className="font-serif text-xl text-rose-900 mt-2">
                      Swarnadip
                    </p>
                    <p className="text-xs text-rose-500 mt-2 italic">
                      November 1, 2025 → Forever
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Final Message Card */}
            <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-3xl p-8 shadow-2xl text-white text-center mb-8">
              <Heart className="w-12 h-12 mx-auto mb-4 fill-white animate-heartbeat" />
              <p className="text-lg font-serif leading-relaxed">
                "616 kilometers can't change<br/>
                what 6 AM arguments created."
              </p>
              <div className="mt-6 flex items-center justify-center gap-2 text-sm">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>

            {/* Navigation Button */}
            <button
              onClick={() => navigate("/")}
              className="w-full py-4 rounded-full bg-white border-2 border-rose-300 text-rose-700 font-bold shadow-lg active:scale-95 transition-all hover:bg-rose-50 flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              Back to Our Journey
            </button>

          </div>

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