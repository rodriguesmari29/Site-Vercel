import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

const CITY_BG = "https://images.unsplash.com/photo-1653142267767-a66c7cf17bc1?w=1920&h=1080&fit=crop&auto=format";

function GridBackground() {
  return (
    <div
      className="absolute inset-0 opacity-10"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0,174,239,0.4) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,174,239,0.4) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }}
    />
  );
}

function ScanlineEffect() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(0,0,0,0.08) 2px,
          rgba(0,0,0,0.08) 4px
        )`,
      }}
    />
  );
}

function HUDCorners() {
  const corner = (pos: string) => (
    <div
      key={pos}
      className="absolute w-10 h-10"
      style={{
        ...(pos.includes("top") ? { top: "24px" } : { bottom: "24px" }),
        ...(pos.includes("left") ? { left: "24px" } : { right: "24px" }),
        borderTop: pos.includes("top") ? "2px solid #00AEEF" : "none",
        borderBottom: pos.includes("bottom") ? "2px solid #00AEEF" : "none",
        borderLeft: pos.includes("left") ? "2px solid #00AEEF" : "none",
        borderRight: pos.includes("right") ? "2px solid #00AEEF" : "none",
      }}
    />
  );
  return (
    <>
      {corner("top-left")}
      {corner("top-right")}
      {corner("bottom-left")}
      {corner("bottom-right")}
    </>
  );
}

function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: "#00AEEF",
            boxShadow: "0 0 6px rgba(0,174,239,0.8)",
            animation: `particle-float ${4 + Math.random() * 6}s ease-in-out ${Math.random() * 4}s infinite`,
            opacity: 0.6,
          }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  const handleScroll = () => {
    const el = document.querySelector("#about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#0A0A0A" }}
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${CITY_BG})` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, rgba(10,10,10,0.85) 0%, rgba(7,24,40,0.75) 50%, rgba(10,10,10,0.9) 100%)",
        }}
      />

      <GridBackground />
      <ScanlineEffect />
      <Particles />
      <HUDCorners />

      {/* HUD accent lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #00AEEF, transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #00AEEF, transparent)" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Status indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 text-xs"
          style={{
            fontFamily: "var(--font-mono)",
            color: "#00AEEF",
            border: "1px solid rgba(0,174,239,0.3)",
            background: "rgba(0,174,239,0.05)",
            borderRadius: "2px",
            letterSpacing: "0.12em",
          }}
        >
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{
              background: "#00AEEF",
              boxShadow: "0 0 8px #00AEEF",
              animation: "pulse 2s ease-in-out infinite",
            }}
          />
          SERVIDOR ONLINE · 247 JOGADORES
        </motion.div>

        {/* Logo / Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-2"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.4rem, 8vw, 6rem)",
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: "0.06em",
            lineHeight: 1.05,
            textShadow: "0 0 40px rgba(0,174,239,0.3)",
          }}
        >
          BORDERLAND
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mb-8"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.4rem, 8vw, 6rem)",
            fontWeight: 900,
            color: "#00AEEF",
            letterSpacing: "0.06em",
            lineHeight: 1.05,
            textShadow: "0 0 40px rgba(0,174,239,0.7), 0 0 80px rgba(0,174,239,0.3)",
          }}
        >
          IN MADNESS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-10 max-w-2xl mx-auto"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
            color: "#9DCCDF",
            lineHeight: 1.7,
            fontWeight: 400,
          }}
        >
          Sobreviva aos jogos. Construa sua história. Domine Borderland.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => {
              const el = document.querySelector("#about");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 text-sm transition-all duration-200"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "12px",
              letterSpacing: "0.12em",
              background: "#00AEEF",
              color: "#0A0A0A",
              border: "none",
              borderRadius: "2px",
              cursor: "pointer",
              boxShadow: "0 0 24px rgba(0,174,239,0.6)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(0,174,239,0.9)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 24px rgba(0,174,239,0.6)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            ENTRAR NO SERVIDOR
          </button>

          <button
            onClick={() => {
              const el = document.querySelector("#shop");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 text-sm transition-all duration-200"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "12px",
              letterSpacing: "0.12em",
              background: "transparent",
              color: "#00AEEF",
              border: "1px solid rgba(0,174,239,0.6)",
              borderRadius: "2px",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(0,174,239,0.1)";
              (e.currentTarget as HTMLElement).style.borderColor = "#00AEEF";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(0,174,239,0.3)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,174,239,0.6)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            COMPRAR VIP
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 grid grid-cols-3 gap-4 max-w-md mx-auto"
        >
          {[
            { value: "247", label: "Online Agora" },
            { value: "12K+", label: "Jogadores" },
            { value: "3 Anos", label: "de História" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "#00AEEF",
                  textShadow: "0 0 12px rgba(0,174,239,0.6)",
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  color: "#6B8FA3",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={handleScroll}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        style={{ color: "#00AEEF", animation: "bounce 2s ease-in-out infinite" }}
      >
        <ChevronDown size={24} />
      </button>

      <style>{`
        @keyframes particle-float {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.6; }
          50% { transform: translateY(-20px) scale(1.2); opacity: 1; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}
