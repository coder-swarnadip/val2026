import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function ProposeDay() {
  const [stage, setStage] = useState(0);
  const audioRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (stage === 1 && audioRef.current) {
      audioRef.current.volume = 0.35;
      audioRef.current.play().catch(() => {});
    }
  }, [stage]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 flex items-center justify-center px-6 text-center">

      {/* Background music */}
      <audio
        ref={audioRef}
        src="/audio/propose-bgm.mp3"
        loop
      />

      <div className="max-w-sm w-full">

        {/* ================= STAGE 0 — INTRO ================= */}
        {stage === 0 && (
          <div className="min-h-[70vh] flex flex-col justify-center animate-fadeInSlow">
            <p className="text-sm text-rose-700 opacity-70 mb-6">
              Propose Day
            </p>

            <p className="text-lg text-rose-900 font-light leading-relaxed">
              Before we met,
              <br />
              I never believed in coincidences.
            </p>

            <button
              onClick={() => setStage(1)}
              className="mt-16 px-6 py-2 rounded-full bg-rose-200 text-rose-900 text-sm shadow hover:bg-rose-300 transition"
            >
              Continue →
            </button>
          </div>
        )}

        {/* ================= STAGE 1 — CONFESSION ================= */}
        {stage === 1 && (
          <div
            className="min-h-[70vh] flex flex-col justify-center animate-fadeInSlow cursor-pointer"
            onClick={() => setStage(2)}
          >
            <p className="text-base text-rose-900 leading-relaxed font-light">
              We talked through nights,
              <br />
              argued till mornings,
              <br />
              found comfort in screens.
              <br /><br />
              Different cities.
              <br />
              Same feeling.
              <br /><br />
              Somehow,
              <br />
              we chose each other
              <br />
              before we ever touched.
            </p>

            <p className="mt-14 text-sm text-rose-700 opacity-70">
              tap to continue
            </p>
          </div>
        )}

        {/* ================= STAGE 2 — PROPOSAL ================= */}
        {stage === 2 && (
          <div className="min-h-[70vh] flex flex-col justify-center items-center animate-fadeInSlow relative">

            <p className="text-2xl text-rose-900 font-light leading-relaxed text-center mb-16">
              Shree,
              <br /><br />
              will you stay —
              <br />
              today,
              <br />
              tomorrow,
              <br />
              and after?
            </p>

            <div className="flex gap-6 relative">
              {/* YES */}
              <button
                onClick={() => navigate("/promise")}
                className="px-8 py-2 rounded-full bg-rose-300 text-rose-900 text-sm shadow hover:bg-rose-400 transition"
              >
                Yes 💖
              </button>

              {/* NO (moves away) */}
              <MovingNoButton />
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

/* ================= MOVING NO BUTTON ================= */
function MovingNoButton() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const moveButton = () => {
    const x = Math.random() * 120 - 60;
    const y = Math.random() * 80 - 40;
    setPos({ x, y });
  };

  return (
    <button
      onMouseEnter={moveButton}
      onTouchStart={moveButton}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      className="px-8 py-2 rounded-full bg-white text-rose-700 text-sm shadow transition-transform duration-300"
    >
      No 🙃
    </button>
  );
}
