import React from "react";

const STYLE_MAP = {
  "crimson-anamorphic": {
    bg: "from-[#28090b] via-[#140d0a] to-[#0b0605]",
    accent: "#d71920",
    glow: "rgba(215, 25, 32, 0.45)",
    pattern: "anamorphic",
  },
  "amber-macro": {
    bg: "from-[#2a170c] via-[#170e09] to-[#0d0806]",
    accent: "#d9c3b0",
    glow: "rgba(217, 195, 176, 0.35)",
    pattern: "bokeh",
  },
  "crimson-streak": {
    bg: "from-[#2b090c] via-[#120a09] to-[#080504]",
    accent: "#d71920",
    glow: "rgba(215, 25, 32, 0.55)",
    pattern: "streak",
  },
  "gold-bokeh": {
    bg: "from-[#26190d] via-[#140d0a] to-[#0a0605]",
    accent: "#e2be96",
    glow: "rgba(226, 190, 150, 0.35)",
    pattern: "bokeh",
  },
  "urban-grid": {
    bg: "from-[#21120e] via-[#140d0a] to-[#0c0705]",
    accent: "#d71920",
    glow: "rgba(215, 25, 32, 0.32)",
    pattern: "grid",
  },
  "ember-flame": {
    bg: "from-[#32120a] via-[#190c08] to-[#0b0604]",
    accent: "#ef4444",
    glow: "rgba(239, 68, 68, 0.4)",
    pattern: "streak",
  },
  "dusk-silhouette": {
    bg: "from-[#2e1510] via-[#170d0a] to-[#0b0605]",
    accent: "#d9c3b0",
    glow: "rgba(215, 25, 32, 0.36)",
    pattern: "aperture",
  },
  "crimson-studio": {
    bg: "from-[#350a0e] via-[#160b0a] to-[#090504]",
    accent: "#d71920",
    glow: "rgba(215, 25, 32, 0.52)",
    pattern: "aperture",
  },
  "monsoon-mood": {
    bg: "from-[#1c1614] via-[#140d0a] to-[#090605]",
    accent: "#d9c3b0",
    glow: "rgba(217, 195, 176, 0.28)",
    pattern: "anamorphic",
  },
  "aperture-ring": {
    bg: "from-[#24130f] via-[#140d0a] to-[#0a0604]",
    accent: "#d71920",
    glow: "rgba(215, 25, 32, 0.4)",
    pattern: "aperture",
  },
  "noir-beam": {
    bg: "from-[#1f120f] via-[#100907] to-[#070403]",
    accent: "#d9c3b0",
    glow: "rgba(217, 195, 176, 0.25)",
    pattern: "beam",
  },
  "speed-ramp": {
    bg: "from-[#2e0b0e] via-[#140d0a] to-[#0a0605]",
    accent: "#d71920",
    glow: "rgba(215, 25, 32, 0.5)",
    pattern: "streak",
  },
  "waveform-red": {
    bg: "from-[#270b0d] via-[#140d0a] to-[#090504]",
    accent: "#d71920",
    glow: "rgba(215, 25, 32, 0.45)",
    pattern: "waveform",
  },
  "viewfinder-hud": {
    bg: "from-[#201410] via-[#140d0a] to-[#0a0605]",
    accent: "#d9c3b0",
    glow: "rgba(215, 25, 32, 0.35)",
    pattern: "grid",
  },
};

export default function CinemaVisual({
  styleKey = "crimson-anamorphic",
  isPlaying = false,
  className = "",
}) {
  const cfg = STYLE_MAP[styleKey] || STYLE_MAP["crimson-anamorphic"];

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${cfg.bg} ${className}`}
    >
      {/* Ambient radial glow */}
      <div
        className={`absolute -top-1/4 -right-1/4 w-3/4 h-3/4 rounded-full blur-3xl transition-transform duration-1000 ${
          isPlaying ? "animate-pulse" : ""
        }`}
        style={{ background: cfg.glow }}
      />
      <div
        className="absolute -bottom-1/3 -left-1/4 w-2/3 h-2/3 rounded-full blur-3xl opacity-40"
        style={{ background: "rgba(217, 195, 176, 0.16)" }}
      />

      {/* Pattern layers */}
      {cfg.pattern === "anamorphic" && (
        <>
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#d71920]/80 to-transparent blur-[1px]" />
          <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#d9c3b0]/60 to-transparent" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border border-[#d9c3b0]/15" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-[#d71920]/40" />
        </>
      )}

      {cfg.pattern === "aperture" && (
        <svg
          viewBox="0 0 200 120"
          className="absolute inset-0 w-full h-full opacity-45"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <circle cx="100" cy="60" r="46" fill="none" stroke={cfg.accent} strokeOpacity="0.35" strokeWidth="0.8" />
          <circle cx="100" cy="60" r="32" fill="none" stroke="#d9c3b0" strokeOpacity="0.25" strokeWidth="0.6" strokeDasharray="4 4" />
          <circle cx="100" cy="60" r="16" fill="none" stroke="#d71920" strokeOpacity="0.55" strokeWidth="1" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line
              key={a}
              x1="100"
              y1="60"
              x2={100 + Math.cos((a * Math.PI) / 180) * 52}
              y2={60 + Math.sin((a * Math.PI) / 180) * 52}
              stroke="#d9c3b0"
              strokeOpacity="0.14"
              strokeWidth="0.6"
            />
          ))}
        </svg>
      )}

      {cfg.pattern === "bokeh" && (
        <div className="absolute inset-0">
          <div className="absolute top-[22%] left-[24%] w-16 h-16 rounded-full bg-[#d9c3b0]/10 border border-[#d9c3b0]/20 blur-[1px]" />
          <div className="absolute top-[48%] left-[55%] w-24 h-24 rounded-full bg-[#d71920]/15 border border-[#d71920]/25 blur-[1px]" />
          <div className="absolute bottom-[18%] left-[38%] w-10 h-10 rounded-full bg-[#d9c3b0]/15 blur-[0.5px]" />
          <div className="absolute top-[18%] right-[16%] w-8 h-8 rounded-full bg-[#d71920]/25" />
        </div>
      )}

      {cfg.pattern === "streak" && (
        <div className="absolute inset-0 opacity-65">
          <div className="absolute top-[30%] -left-10 w-[130%] h-1 -rotate-12 bg-gradient-to-r from-transparent via-[#d71920] to-transparent blur-[2px]" />
          <div className="absolute top-[52%] -left-10 w-[130%] h-[2px] -rotate-12 bg-gradient-to-r from-transparent via-[#d9c3b0]/70 to-transparent" />
          <div className="absolute top-[68%] -left-10 w-[130%] h-0.5 -rotate-12 bg-gradient-to-r from-transparent via-[#d71920]/50 to-transparent" />
        </div>
      )}

      {cfg.pattern === "grid" && (
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(217,195,176,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(217,195,176,0.16) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      )}

      {cfg.pattern === "beam" && (
        <div
          className="absolute inset-0 opacity-50"
          style={{
            background:
              "conic-gradient(from 210deg at 20% 0%, transparent 0deg, rgba(217,195,176,0.18) 25deg, rgba(215,25,32,0.22) 42deg, transparent 65deg)",
          }}
        />
      )}

      {cfg.pattern === "waveform" && (
        <div className="absolute inset-x-8 bottom-8 top-8 flex items-center justify-center gap-1.5 opacity-60">
          {[32, 60, 44, 86, 54, 96, 40, 72, 88, 48, 66, 36, 78, 52, 30].map((h, idx) => (
            <span
              key={idx}
              className="w-1.5 rounded-full bg-gradient-to-t from-[#d71920] to-[#d9c3b0]"
              style={{ height: `${h}%`, opacity: 0.45 + (idx % 3) * 0.2 }}
            />
          ))}
        </div>
      )}

      {/* Subtle cinema letterbox / frame lines */}
      <div className="absolute inset-3 border border-[#d9c3b0]/10 pointer-events-none" />
      <div className="cinema-scanlines absolute inset-0 opacity-35 pointer-events-none" />
    </div>
  );
}
