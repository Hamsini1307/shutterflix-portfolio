import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

const PRESET_GRADES = {
  "crimson-noir": {
    beforeBg: "linear-gradient(135deg, #4b4a48 0%, #373634 45%, #2b2a29 100%)",
    afterBg: "linear-gradient(135deg, #3a0d11 0%, #140d0a 55%, #090504 100%)",
    afterGlow: "rgba(215, 25, 32, 0.55)",
    afterHighlight: "#d9c3b0",
  },
  "amber-cinema": {
    beforeBg: "linear-gradient(135deg, #565653 0%, #3f403d 50%, #2f302e 100%)",
    afterBg: "linear-gradient(135deg, #3b2010 0%, #1c100a 55%, #0b0604 100%)",
    afterGlow: "rgba(217, 195, 176, 0.45)",
    afterHighlight: "#f0c896",
  },
  "moody-editorial": {
    beforeBg: "linear-gradient(135deg, #525456 0%, #3d3e40 50%, #2c2d2f 100%)",
    afterBg: "linear-gradient(135deg, #271512 0%, #140d0a 55%, #080403 100%)",
    afterGlow: "rgba(215, 25, 32, 0.42)",
    afterHighlight: "#d9c3b0",
  },
  "velvet-red": {
    beforeBg: "linear-gradient(135deg, #4f4e4d 0%, #383837 50%, #272726 100%)",
    afterBg: "linear-gradient(135deg, #470c11 0%, #190c0a 52%, #0a0504 100%)",
    afterGlow: "rgba(215, 25, 32, 0.62)",
    afterHighlight: "#ff9b8f",
  },
};

function GradeScene({ isAfter, preset }) {
  const cfg = PRESET_GRADES[preset] || PRESET_GRADES["crimson-noir"];
  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{ background: isAfter ? cfg.afterBg : cfg.beforeBg }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: isAfter
            ? `radial-gradient(circle at 68% 35%, ${cfg.afterGlow} 0%, transparent 58%)`
            : "radial-gradient(circle at 68% 35%, rgba(255,255,255,0.16) 0%, transparent 58%)",
        }}
      />

      <svg
        viewBox="0 0 400 225"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M0 165 Q 130 132, 245 155 T 400 142 L 400 225 L 0 225 Z"
          fill={isAfter ? "#0c0705" : "#2b2b2b"}
          opacity={isAfter ? "0.9" : "0.75"}
        />
        <circle
          cx="265"
          cy="86"
          r="52"
          fill="none"
          stroke={isAfter ? "#d71920" : "#b8b8b8"}
          strokeWidth={isAfter ? "2" : "1.2"}
          strokeOpacity={isAfter ? "0.7" : "0.35"}
        />
        <circle
          cx="265"
          cy="86"
          r="26"
          fill={isAfter ? cfg.afterHighlight : "#d1d1d1"}
          fillOpacity={isAfter ? "0.18" : "0.14"}
        />
        <rect
          x="40"
          y="85"
          width="320"
          height={isAfter ? "2.5" : "1.5"}
          fill={isAfter ? "#d71920" : "#cccccc"}
          opacity={isAfter ? "0.8" : "0.3"}
        />
        <path
          d="M24 38 L24 22 L42 22 M376 38 L376 22 L358 22 M24 187 L24 203 L42 203 M376 187 L376 203 L358 203"
          fill="none"
          stroke={isAfter ? "#d9c3b0" : "#a3a3a3"}
          strokeOpacity={isAfter ? "0.55" : "0.35"}
          strokeWidth="1.2"
        />
      </svg>

      <div className="absolute bottom-3 left-4 flex items-center gap-1 opacity-85">
        {(isAfter
          ? ["#140d0a", "#5c1114", "#d71920", "#b87f5a", "#d9c3b0"]
          : ["#3d3d3c", "#545453", "#70706f", "#8a8a88", "#a8a8a6"]
        ).map((c, i) => (
          <span
            key={i}
            className="h-1.5 w-4 rounded-[1px]"
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
    </div>
  );
}

export default function BeforeAfterSlider({
  preset = "crimson-noir",
  beforeImage,
  afterImage,
  beforeLabel = "BEFORE",
  afterLabel = "AFTER",
  compact = false,
  fit = "cover",
}) {
  const containerRef = useRef(null);
  const [percent, setPercent] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(4, Math.min(96, next)));
  };

  const handlePointerDown = (e) => {
    e.stopPropagation();
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    e.stopPropagation();
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e) => {
    e.stopPropagation();
    setDragging(false);
  };

  const hasImages = Boolean(beforeImage && afterImage);
  const imgClass =
    fit === "contain"
      ? "h-full w-full object-contain bg-[#090504] select-none"
      : "h-full w-full object-cover object-center select-none";

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      data-cursor-hover="true"
      className="relative w-full h-full overflow-hidden select-none touch-none cursor-ew-resize bg-[#090504]"
      role="slider"
      aria-label="Before and after color grade comparison"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percent)}
    >
      {/* After layer (full base, exact original colors & clarity) */}
      <div className="absolute inset-0">
        {hasImages ? (
          <img
            src={afterImage}
            alt="After color grading"
            draggable={false}
            className={imgClass}
          />
        ) : (
          <GradeScene isAfter={true} preset={preset} />
        )}
      </div>

      {/* Before layer (clipped left, exact original colors & clarity) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        {hasImages ? (
          <img
            src={beforeImage}
            alt="Before color grading"
            draggable={false}
            className={imgClass}
          />
        ) : (
          <GradeScene isAfter={false} preset={preset} />
        )}
      </div>

      {/* Labels */}
      <span
        className={`absolute top-2.5 left-2.5 z-10 rounded-sm bg-[#140d0a]/85 border border-[#d9c3b0]/25 px-2 py-0.5 font-heading uppercase tracking-widest text-[#d9c3b0] backdrop-blur-sm ${
          compact ? "text-[9px]" : "text-[11px]"
        }`}
      >
        {beforeLabel}
      </span>
      <span
        className={`absolute top-2.5 right-2.5 z-10 rounded-sm bg-[#d71920]/90 px-2 py-0.5 font-heading font-semibold uppercase tracking-widest text-white shadow ${
          compact ? "text-[9px]" : "text-[11px]"
        }`}
      >
        {afterLabel}
      </span>

      {/* Divider line & draggable handle */}
      <div
        className="absolute top-0 bottom-0 z-20 w-[2px] bg-[#d71920] shadow-[0_0_12px_rgba(215,25,32,0.9)] pointer-events-none"
        style={{ left: `${percent}%` }}
      >
        <div
          className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border-2 border-[#d9c3b0] bg-[#d71920] text-white shadow-lg transition-transform ${
            dragging ? "scale-110" : ""
          } ${compact ? "h-7 w-7" : "h-9 w-9"}`}
        >
          <MoveHorizontal className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} />
        </div>
      </div>
    </div>
  );
}
