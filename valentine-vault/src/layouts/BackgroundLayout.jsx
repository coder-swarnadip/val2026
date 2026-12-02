// src/layouts/BackgroundLayout.jsx
import { Volume2, VolumeX } from "lucide-react";
import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display&family=Great+Vibes&display=swap');

  @keyframes float {
    0% { transform: translateY(0) rotate(0deg); opacity: 0.8; }
    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
  }
`;

const FallingPetals = () => {
  const petals = Array.from({ length: 15 });
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map((_, i) => (
        <div
          key={i}
          className="absolute opacity-60 rounded-tl-[100%] rounded-br-[100%]"
          style={{
            left: `${Math.random() * 100}%`,
            top: "-10%",
            width: `${Math.random() * 10 + 8}px`,
            height: `${Math.random() * 10 + 8}px`,
            backgroundColor: Math.random() > 0.5 ? "#ffb7b2" : "#fecdd3",
            animation: `float ${12 + Math.random() * 10}s linear infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  );
};

export default function BackgroundLayout({ children }) {
  const [muted, setMuted] = useState(false);

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-rose-50 via-pink-50 to-rose-100 font-sans">
      <style>{styles}</style>

      {/* Floating petals */}
      <FallingPetals />

      {/* Page content */}
      <div className="relative z-10">{children}</div>

      {/* Global Mute Button */}
      
    </div>
  );
}
