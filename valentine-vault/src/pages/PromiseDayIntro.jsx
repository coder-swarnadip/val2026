import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Volume2, VolumeX, Hand, ArrowRight, MessageCircle, X } from "lucide-react";

/* ---------------- STYLES ---------------- */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Great+Vibes&family=Noto+Serif+Bengali:wght@300;500&display=swap');

  @keyframes float {
    0% { transform: translateY(0) rotate(0deg); opacity: 0.6; }
    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulse-slow {
    0%, 100% { opacity: 0.5; transform: scale(1); }
    50% { opacity: 0.8; transform: scale(1.05); }
  }

  .font-bengali { font-family: 'Noto Serif Bengali', serif; }
  .font-hand { font-family: 'Great Vibes', cursive; }
  .animate-fade { animation: fadeUp 0.8s ease-out forwards; }
  
  /* Hide Scrollbar */
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

/* ---------------- FLOATING PARTICLES ---------------- */
const FloatingParticles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {Array.from({ length: 15 }).map((_, i) => (
      <div
        key={i}
        className="absolute bg-rose-300/40 rounded-full blur-[1px]"
        style={{
          left: `${Math.random() * 100}%`,
          top: '-10%',
          width: `${Math.random() * 6 + 3}px`,
          height: `${Math.random() * 6 + 3}px`,
          animation: `float ${18 + Math.random() * 10}s linear infinite`,
          animationDelay: `${Math.random() * 5}s`,
        }}
      />
    ))}
  </div>
);

export default function PromiseDayIntro() {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const [stage, setStage] = useState(0); 
  const [isMuted, setIsMuted] = useState(false);

  const handleStart = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(() => {});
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
    <div className="h-[100dvh] w-full bg-gradient-to-b from-slate-50 via-rose-50 to-slate-100 flex flex-col items-center relative overflow-hidden font-sans select-none text-slate-800">
      <style>{styles}</style>
      
      <audio ref={audioRef} src="/audio/promise.mp3" loop />
      <FloatingParticles />

      {/* Header Label */}
      <div className="absolute top-6 flex items-center gap-2 opacity-60 animate-fade z-20">
        <div className="h-px w-6 bg-slate-400"></div>
        <p className="text-[10px] font-bold text-slate-600 tracking-[0.3em] uppercase">
          the toughest chapter
        </p>
        <div className="h-px w-6 bg-slate-400"></div>
      </div>

      {/* Mute Button */}
      {/* <button 
        onClick={toggleMute}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition-colors z-50 shadow-sm"
      >
        {isMuted ? <VolumeX className="w-5 h-5 text-slate-600"/> : <Volume2 className="w-5 h-5 text-slate-600"/>}
      </button> */}

      {/* === FIX START: SCROLLABLE CONTAINER === */}
      {/* We use 'overflow-y-auto' on the parent, and 'min-h-full' on the child */}
      <div className="w-full h-full overflow-y-auto no-scrollbar z-10">
        <div className="min-h-full w-full flex flex-col items-center justify-center p-6 pt-24 pb-24">

          {/* ================= STAGE 0: START ================= */}
          {stage === 0 && (
            <div className="flex flex-col items-center animate-fade">
              <h1 className="text-3xl font-serif text-slate-800 mb-10 tracking-wide text-center leading-snug">
                the words<br/><span className="text-rose-400 font-hand text-4xl">Left Unsaid...</span>
              </h1>
              
              <div 
                onClick={handleStart}
                className="relative group cursor-pointer"
              >
                <div className="absolute inset-0 bg-rose-200 rounded-full blur-2xl opacity-40 group-hover:opacity-60 animate-pulse-slow transition-opacity duration-500"></div>
                
                <div className="relative bg-white/80 backdrop-blur-sm p-10 rounded-full shadow-2xl border border-white/60 active:scale-95 transition-transform duration-300 hover:scale-105">
                  <Hand className="w-14 h-14 text-slate-700 stroke-[1.5]" />
                </div>
                
                <p className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-max text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] animate-bounce">
                  Click to Begin
                </p>
              </div>
            </div>
          )}

          {/* ================= STAGE 1: FIRST MSG (FIXED OVERLAP) ================= */}
          {stage === 1 && (
            <div className="flex flex-col items-center animate-fade w-full max-w-md">
              <div className="bg-white/70 backdrop-blur-md p-6 md:p-8 rounded-xl shadow-lg border border-white/60 mb-8 relative">
                {/* Decorative Corner */}
                <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-rose-200/50 rounded-tl-lg"></div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-rose-200/50 rounded-br-lg"></div>

                <p className="font-bengali text-slate-700 leading-loose text-[14px] md:text-[15px] text-justify opacity-90">
                  যে কিনা বাঁচতে শেখালো, যে কিনা স্বপ্ন দেখতে শেখালো, যার হাতে হাত রেখে শান্তি খুঁজে পেলাম তাকে ভালো না বেসে তো থাকা যায় না। কিন্তু সেই মেয়ে যদি আমার মধ্যে ওই শান্তি খুঁজে না পায়, ওই তার নির্ভরযোগ্য পরিস্থিতি রাখতেই না পারলাম, তাহলে সেটাকে আমার অসামর্থতা ছাড়া আর কিছুই বলা যায় না। 
                  <br/><br/>
                  আর, তার পরেও যদি নিজের ব্যর্থতার প্রমাণ দেয়ার পরও তাকে নিজের জীবনে ধরে রাখতে চাই শুধুমাত্র ভালোবাসার বাহানায় তাহলে তো সেটা স্বার্থপরতা ছাড়া কিছুই না।  আমার অক্ষমতার কারণ আমি নিজেই। আমি বার বার চেষ্টা করেও হয়তো তোকে সেই জিনিসটা দিতে পারছি না যেটার জন্যেই তুই কখনও আমাকে ভরসা করেছিলি, আমাকে ভালোবেসেছিলি।
                  <br/><br/>
                  আমার নিজের সপক্ষে বলার জন্যে কিছুই নেই, আমি নিজেও আমার কাজ আমার প্রতিক্রিয়ার প্রতি যথেষ্ট অসন্তুষ্ট। তোকে আমি শুধু আমার মুখের কথার ভরসায় আটকে রাখতে পারিনা। সব হারিয়ে আমি তোকে পেয়েছি, সব কিছুর বাইরে গিয়ে তোকে চেয়েছি শুধু, আর সেখানে নিজেই যদি তোর শত্রু হয়ে যাই তাহলে আমি নিজেকেও ক্ষমা করতে পারবো না। তোর মতো করে তোকে ভালবাসতে চেয়েছিলাম, তোর মতো করে নিজেকে গড়তে চেয়েছিলাম, তোর সাথে ভালো থাকতে চেয়েছি।
                  <br/><br/>
                  হয়তো কোনো কথাই রাখতে পারিনি, কিছুই করতে পারেনি তোর জন্যে শুধু স্বপ্ন দেখিয়ে গেছি। অনেক করেছিস তুই মা, অনেক সহ্য করে এসেছিস, তুই শুধুই ভালবাসা ডিজার্ভ করিস। আঁকড়ে ধরতে খুব ইচ্ছে করছে তোকে, আমি এখনো চাই তুই থেকে যা, এখনো চাই একটা সুন্দর জীবন কাটাতে। সেসব না হলেও ভালো থাকিস মা। যদি আবার ফিরে আসতে ইচ্ছে করে, যদি আবার দেখা হয়, জড়িয়ে ধরবো আবার। সময়ের সাথে সবাই বদলে যায়, কিন্তু তাদের ইচ্ছেটা না।
                  <br/><br/>
                  নিজের খেয়াল রাখবি, খাবার খাবি ঠিক করে, আর ঘুমোবি যত ইচ্ছে। নিজের সব স্বপ্ন গুলোকে পূরণ করবি, নিজেকেই সবার আগে রাখবি। একটু ফাঁক রেখে দিস অন্তত যা দিয়ে তোকে একটু দেখতে পাই, তুই ভালো থাকলে আমিও ভালো থাকবো।
                </p>
              </div>
              
              <button 
                onClick={() => setStage(2)}
                className="bg-slate-800 text-white rounded-full p-4 shadow-xl hover:bg-slate-700 active:scale-95 transition-all duration-300 group shrink-0"
              >
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}

          {/* ================= STAGE 2: SECOND MSG ================= */}
          {stage === 2 && (
            <div className="flex flex-col items-center animate-fade w-full max-w-md">
              <div className="bg-white/70 backdrop-blur-md p-8 rounded-xl shadow-lg border border-white/60 mb-8 relative">
                 <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-rose-200/50 rounded-tl-lg"></div>
                 <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-rose-200/50 rounded-br-lg"></div>

                <p className="font-bengali text-slate-700 leading-loose text-[15px] text-center opacity-90">
                  আসলে কি বলতো মা, তোকে এখনো আমি ওই দুই মাস আগের মেয়েটার মতোই দেখি জানিস? 
                  <br/><br/>
                  যে মাঝ রাতে ঘুম ভাঙলে <span className="font-semibold text-rose-800">'স্বর্ণ'</span> বলে ডেকে উঠতো, যে তার স্বর্ণর উপর ইচ্ছে মতো জোর খাটাতো, ইচ্ছে মতো ভালোবাসতো। নির্দ্ধিধায় সব কিছু বলে দিতো, হঠাৎ করেই কেঁদে ফেলতো, আবার পরক্ষনেই হেসে গড়াগড়ি খেতো। 
                  <br/><br/>
                  আমি সেই বাচ্চাটাকেই খুঁজছি হয়তো, আর তাই বারে বারেই মনে হচ্ছে...
                </p>
              </div>
              
              <button 
                onClick={() => setStage(3)}
                className="bg-slate-800 text-white rounded-full p-4 shadow-xl hover:bg-slate-700 active:scale-95 transition-all duration-300 group shrink-0"
              >
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}

          {/* ================= STAGE 3: FINAL MSG & ACTIONS ================= */}
          {stage === 3 && (
            <div className="flex flex-col items-center animate-fade w-full max-w-md">
              <div className="bg-white/70 backdrop-blur-md p-8 rounded-xl shadow-lg border border-white/60 mb-8 relative">
                 <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-rose-200/50 rounded-tl-lg"></div>
                 <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-rose-200/50 rounded-br-lg"></div>

                <p className="font-bengali text-slate-700 leading-loose text-[15px] text-justify opacity-90"><i>
                  একা ঘুমোবে কি করে, কি করে চলবে একা রাস্তায়? কেউ যদি বকে দেয় তাহলে, যদি জোরে কথা বলে একটু? চোখের জলের সাক্ষী কে থাকবে? নাকি জল বাধবে চোখের বারণের জোরে... </i>
                  <br/><br/>
                  আমার উপরে রাগ করিস না, আমি তোকে চ্যালেঞ্জ করতে চাইনি কখনোই, যে না তুই পারবি না, তুই কি করে একা থাকবি। আমি শুধু দেখতে পারছিলাম না হয়তো তোকে তোর মতো করে। আর না রাখতে পারছি আমার মতো করে। 
                  <br/><br/>
                  আমি আমার জায়গা টা হারিয়েছি হয়তো কিন্তু তোকে একেবারেই ছাড়তে চাই না। তোর জন্যে ফেরার রাস্তা সব সময় খোলা থাকবে, কারণ তুই বাঁধা দিলেও... 
                  <span className="font-bold text-rose-800 block mt-4 text-center text-lg font-serif tracking-wide border-t border-slate-200 pt-3">"তুই এখনও আমার <b>শ্রী</b>"</span>
                </p>
              </div>
              
              <p className="text-xs text-slate-500 mb-6 font-serif italic tracking-wide text-center">
                I will be happy if you at least say something to me...
              </p>

              <div className="flex flex-col w-full gap-4">
                {/* Send Message Button */}
                <button 
                  onClick={() => navigate("/promise/message")}
                  className="group w-full py-4 rounded-xl bg-gradient-to-r from-rose-400 to-slate-500 text-white font-bold text-sm shadow-xl shadow-rose-100 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 hover:shadow-2xl"
                >
                  <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Say Something
                </button>

                {/* Skip Button */}
                <button 
                  onClick={() => navigate("/promise/reveal")}
                  className="w-full py-4 rounded-xl bg-white border border-slate-200 text-slate-500 font-medium text-sm active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 hover:bg-slate-50"
                >
                  <X className="w-4 h-4 opacity-50" />
                  Silence is enough
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
      {/* === FIX END === */}

      {/* Footer */}
      <div className="absolute bottom-6 text-slate-400 text-[9px] tracking-widest uppercase flex flex-col items-center gap-1 animate-fade delay-700 pointer-events-none z-20">
        <span>created by <b className="text-slate-500">Swarnadip</b> for <b className="text-slate-500">Shree</b></span>
        <span className="text-[8px] opacity-70">With Hope • 2026</span>
      </div>

    </div>
  );
}