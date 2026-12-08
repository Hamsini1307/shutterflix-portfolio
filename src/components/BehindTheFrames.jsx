import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Play, Pause } from "lucide-react";
import { TIMELINE_CLIPS } from "../data/portfolioData";
import SectionTitleCard from "./SectionTitleCard";
import { MouseSpotlight } from "./InteractiveElements";

function MonitorStage({ activeClip }) {
  if (activeClip.id === "plan") {
    // 4-frame storyboard photo grid backed by real stills
    const frames = [
      { label: "01 WIDE · ESTABLISH", img: "/media/posters/C1.jpg" },
      { label: "02 MED · SUBJECT", img: "/media/posters/C2.jpg" },
      { label: "03 CLOSE · DETAIL", img: "/media/posters/E1.jpg" },
      { label: "04 TRACK · REVEAL", img: "/media/posters/R1.jpg" },
    ];
    return (
      <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-2.5 p-3 sm:p-4 bg-[#0d0705]">
        {frames.map((frame) => (
          <div
            key={frame.label}
            className="relative overflow-hidden rounded-lg border border-[#d9c3b0]/25 bg-[#1a110d]"
          >
            <img
              src={frame.img}
              alt={frame.label}
              className="h-full w-full object-cover object-center opacity-80"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0705]/90 via-transparent to-[#0d0705]/50" />
            <div className="absolute inset-x-2 top-2 flex items-center justify-between">
              <span className="rounded bg-[#140d0a]/85 px-1.5 py-0.5 font-heading text-[9px] font-bold tracking-[0.18em] text-[#f2e4d6]">
                {frame.label}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#d71920]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (activeClip.id === "shoot") {
    // Real on-set camera monitor view with viewfinder HUD overlay
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0d0705]">
        <img
          src="/assets/camera-studio.jpg"
          alt="On-set Sony cinema monitor feed"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div className="pointer-events-none absolute inset-0 bg-[#140d0a]/30" />

        {/* Corner brackets + HUD overlay */}
        <div className="pointer-events-none absolute inset-3 sm:inset-4 rounded-lg border border-[#d9c3b0]/25">
          <span className="absolute top-2.5 left-2.5 h-5 w-5 border-t-2 border-l-2 border-[#f2e4d6]/85" />
          <span className="absolute top-2.5 right-2.5 h-5 w-5 border-t-2 border-r-2 border-[#f2e4d6]/85" />
          <span className="absolute bottom-2.5 left-2.5 h-5 w-5 border-b-2 border-l-2 border-[#f2e4d6]/85" />
          <span className="absolute bottom-2.5 right-2.5 h-5 w-5 border-b-2 border-r-2 border-[#f2e4d6]/85" />

          <div className="absolute top-3 left-5 flex items-center gap-2 rounded bg-[#140d0a]/80 px-2.5 py-1 backdrop-blur-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#d71920] animate-ping" />
            <span className="font-heading text-[10px] sm:text-xs font-bold tracking-[0.22em] text-[#f2e4d6]">
              REC · 24FPS · S-LOG3
            </span>
          </div>

          <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between font-heading text-[10px] tracking-[0.18em] text-[#f2e4d6]/90">
            <span className="rounded bg-[#140d0a]/75 px-2 py-0.5">
              ISO 800 · F/1.8 · 1/50
            </span>
            <span className="rounded bg-[#d71920] px-2 py-0.5 font-bold text-white">
              AF-C LOCKED
            </span>
          </div>

          {/* Center focus tracking box */}
          <div className="absolute left-1/2 top-1/2 flex h-20 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-[#d71920]/90">
            <span className="h-2 w-2 rounded-full bg-[#d71920]" />
          </div>
        </div>
      </div>
    );
  }

  if (activeClip.id === "edit") {
    // Real Before/After color grade preview + multi-track timeline bars
    return (
      <div className="flex h-full w-full flex-col justify-between gap-2.5 p-3 sm:p-4 bg-[#0d0705]">
        <div className="grid flex-1 min-h-0 grid-cols-2 gap-2">
          <div className="relative overflow-hidden rounded-md border border-[#d9c3b0]/15">
            <img
              src="/media/before.jpg"
              alt="Before color grading"
              className="h-full w-full object-cover"
            />
            <span className="absolute top-2 left-2 rounded bg-black/75 px-2 py-0.5 font-heading text-[9px] font-bold tracking-[0.2em] text-[#d9c3b0]">
              RAW · S-LOG3
            </span>
          </div>
          <div className="relative overflow-hidden rounded-md border border-[#d71920]/45">
            <img
              src="/media/after.jpg"
              alt="After Shutterflix grade"
              className="h-full w-full object-cover"
            />
            <span className="absolute top-2 right-2 rounded bg-[#d71920] px-2 py-0.5 font-heading text-[9px] font-bold tracking-[0.2em] text-white">
              GRADED · MASTER
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          {[
            { track: "V2 · AE VFX", blocks: [{ w: "28%", c: "#9999FF" }, { w: "42%", c: "#d71920" }] },
            { track: "V1 · PR CUT", blocks: [{ w: "35%", c: "#d9c3b0" }, { w: "25%", c: "#b45309" }, { w: "30%", c: "#d9c3b0" }] },
            { track: "A1 · SFX", blocks: [{ w: "48%", c: "#31A8FF" }, { w: "40%", c: "#31A8FF" }] },
          ].map((row) => (
            <div key={row.track} className="flex items-center gap-2.5">
              <span className="w-20 shrink-0 font-heading text-[9px] font-bold tracking-[0.16em] text-[#d9c3b0]/75">
                {row.track}
              </span>
              <div className="flex flex-1 gap-1.5 rounded bg-[#140d0a] p-1 border border-[#d9c3b0]/10">
                {row.blocks.map((b, i) => (
                  <div
                    key={i}
                    className="h-3.5 rounded-sm opacity-90"
                    style={{ width: b.w, backgroundColor: b.c }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 04 DELIVER: Real looping highlight reel preview with master export badge
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0d0705]">
      <video
        src="/media/showreel.mp4"
        poster="/media/posters/C2.jpg"
        muted
        autoPlay
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover object-center opacity-85"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0705] via-transparent to-[#0d0705]/40" />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#d71920]/95 text-white shadow-[0_0_32px_rgba(215,25,32,0.65)]">
          <Play className="h-7 w-7 fill-white ml-1" />
          <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#140d0a] bg-emerald-500 text-white shadow">
            <Check className="h-3.5 w-3.5 stroke-[3]" />
          </span>
        </div>
        <span className="rounded-full border border-[#d9c3b0]/25 bg-[#140d0a]/85 px-4 py-1.5 font-heading text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#f2e4d6] backdrop-blur-md">
          MASTER EXPORTED · 4K &amp; 9:16 READY TO POST
        </span>
      </div>
    </div>
  );
}

export default function BehindTheFrames() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.3 });

  const [playheadPct, setPlayheadPct] = useState(6);
  const [autoPlaying, setAutoPlaying] = useState(true);
  const [dragging, setDragging] = useState(false);

  // Auto-advance playhead gently when section is in view and not dragging
  useEffect(() => {
    if (!inView || !autoPlaying || dragging) return;
    const id = setInterval(() => {
      setPlayheadPct((p) => (p >= 99 ? 0 : p + 0.35));
    }, 50);
    return () => clearInterval(id);
  }, [inView, autoPlaying, dragging]);

  const activeClip =
    TIMELINE_CLIPS.find(
      (c) => playheadPct >= c.startPct && playheadPct < c.endPct
    ) || TIMELINE_CLIPS[TIMELINE_CLIPS.length - 1];

  const updatePlayheadFromClientX = (clientX) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPlayheadPct(Math.max(0, Math.min(99.5, pct)));
  };

  // Format fake 12-second timeline timecode from playhead percentage
  const totalFrames = Math.round((playheadPct / 100) * 12 * 24);
  const ff = String(totalFrames % 24).padStart(2, "0");
  const ss = String(Math.floor(totalFrames / 24)).padStart(2, "0");
  const tc = `00:00:${ss}:${ff}`;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-16 sm:py-24 border-b border-[#d9c3b0]/10 bg-gradient-to-b from-[#140d0a] via-[#19100c] to-[#140d0a]"
    >
      <MouseSpotlight containerRef={sectionRef} />
      <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <SectionTitleCard
          eyebrow="WORKFLOW TIMELINE"
          title="Behind the Frames"
          subtitle="Scrub or tap the timeline clips to step through how every Shutterflix production comes together."
          align="center"
        />

        {/* Video Editor Frame */}
        <div className="glass-card overflow-hidden rounded-2xl p-4 sm:p-6">
          {/* Top Monitor */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-center rounded-xl border border-[#d9c3b0]/10 bg-[#0e0806] p-4 sm:p-6">
            <div className="lg:col-span-7 aspect-video w-full overflow-hidden rounded-lg border border-[#d9c3b0]/15 bg-[#140d0a]">
              <MonitorStage activeClip={activeClip} />
            </div>

            <div className="lg:col-span-5 space-y-3 px-1">
              <div className="flex items-center justify-between">
                <span className="font-orbitron text-xs font-bold tracking-[0.22em] text-[#d71920]">
                  {activeClip.title}
                </span>
                <span className="font-heading text-xs tabular-nums tracking-[0.2em] text-[#d9c3b0]/75">
                  {tc}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-metallic">
                {activeClip.label}
              </h3>
              <p className="text-sm leading-relaxed text-[#d9c3b0]/75">
                {activeClip.description}
              </p>

              <button
                type="button"
                onClick={() => setAutoPlaying((p) => !p)}
                className="mt-2 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#d9c3b0]/20 bg-[#1a110d] px-4 py-2 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#d9c3b0] transition hover:border-[#d71920] hover:text-white"
              >
                {autoPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[#d71920]" />
                    <span>Pause Playhead</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-[#d71920] fill-current" />
                    <span>Resume Playhead</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Interactive Timeline Below */}
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between font-heading text-[10px] uppercase tracking-[0.22em] text-[#d9c3b0]/55">
              <span>TIMELINE · V1 / MASTER SEQUENCE</span>
              <span className="tabular-nums text-[#d71920] font-bold">{tc}</span>
            </div>

            <div
              ref={trackRef}
              onPointerDown={(e) => {
                if (window.innerWidth < 768) return;
                setDragging(true);
                setAutoPlaying(false);
                e.currentTarget.setPointerCapture(e.pointerId);
                updatePlayheadFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!dragging) return;
                updatePlayheadFromClientX(e.clientX);
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              className="relative grid grid-cols-4 gap-1.5 rounded-xl border border-[#d9c3b0]/15 bg-[#0e0806] p-2 select-none md:cursor-ew-resize"
            >
              {TIMELINE_CLIPS.map((clip) => {
                const isActive = activeClip.id === clip.id;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => {
                      setAutoPlaying(false);
                      setPlayheadPct(clip.startPct + 4);
                    }}
                    className={`min-h-[48px] rounded-lg border px-2 py-2.5 text-left transition ${
                      clip.bgClass
                    } ${
                      isActive
                        ? "ring-2 ring-white/80"
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    <span className="block font-heading text-[10px] font-bold uppercase tracking-widest opacity-80">
                      {clip.number}
                    </span>
                    <span className="block font-display text-xs sm:text-sm font-bold tracking-wide">
                      {clip.label}
                    </span>
                  </button>
                );
              })}

              {/* Red Playhead Needle */}
              <div
                className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-[#d71920] shadow-[0_0_12px_rgba(215,25,32,0.95)]"
                style={{ left: `${playheadPct}%` }}
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#d71920]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
