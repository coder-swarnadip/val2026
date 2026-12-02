import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Send, ArrowLeft, Volume2, VolumeX } from "lucide-react";

export default function PromiseMessage() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  
  // Audio State & Ref
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);

  // Play Audio on Mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch((e) => console.log("Autoplay prevented:", e));
    }
  }, []);

  const toggleMute = (e) => {
    e.stopPropagation();
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(audioRef.current.muted);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSending(true);

    const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSdJ8OJqwUDcfi0yUwY5Cj73UWu7EGJjTJpeuT8K5rf259SgLA/formResponse";
    const formData = new FormData();
    formData.append("entry.184292966", message); 

    try {
      await fetch(formUrl, {
        method: "POST",
        mode: "no-cors",
        body: formData,
      });
      // Artificial delay to feel like "sending"
      setTimeout(() => {
        navigate("/promise/reveal"); 
      }, 1500);
    } catch (error) {
      navigate("/promise/reveal"); 
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 flex flex-col items-center px-6 py-8 font-sans relative overflow-hidden">
      
      {/* Background Audio */}
      <audio ref={audioRef} src="/audio/October_Theme_128k.mp3" loop />

      {/* Header Row (Back Button + Mute Button) */}
      <div className="w-full flex items-center justify-between mb-8 z-10">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2.5 bg-white rounded-full shadow-sm border border-slate-100 text-slate-500 active:scale-95 transition-transform"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* <button 
          onClick={toggleMute}
          className="p-2.5 bg-white rounded-full shadow-sm border border-slate-100 text-slate-500 active:scale-95 transition-transform"
        >
          {isMuted ? <VolumeX className="w-5 h-5"/> : <Volume2 className="w-5 h-5"/>}
        </button> */}
      </div>

      <div className="w-full max-w-md flex-1 flex flex-col z-10">
        
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-slate-800 mb-2">Speak your heart.</h1>
          <p className="text-sm text-slate-500 leading-relaxed">
            Whatever it is, I'm listening. <br/>
            Your words matter more than you know.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-100 focus-within:ring-2 focus-within:ring-rose-200 transition-all">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message here..."
              className="w-full h-48 resize-none outline-none text-slate-700 bg-transparent placeholder:text-slate-300 font-medium leading-relaxed"
            />
          </div>

          <button
            type="submit"
            disabled={isSending || !message.trim()}
            className={`
              w-full py-4 rounded-xl font-bold text-white shadow-xl flex items-center justify-center gap-2 transition-all duration-300
              ${isSending 
                ? "bg-slate-400 cursor-not-allowed" 
                : "bg-gradient-to-r from-rose-400 to-slate-500 active:scale-95 hover:shadow-2xl"
              }
            `}
          >
            {isSending ? (
              <span className="animate-pulse">Sending...</span>
            ) : (
              <>
                Send <Send className="w-4 h-4 ml-1" />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Subtle Background Elements */}
      <div className="absolute top-20 -left-10 w-40 h-40 bg-rose-200/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 -right-10 w-40 h-40 bg-slate-200/30 rounded-full blur-3xl pointer-events-none"></div>

    </div>
  );
}