import React, { useRef, useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import CinemaVisual from "./CinemaVisual";

const PHONE_STYLES = [
  { tiltClass: "lg:-rotate-[1.8deg]", staggerClass: "lg:mt-0" },
  { tiltClass: "lg:rotate-[1.4deg]", staggerClass: "lg:mt-8" },
  { tiltClass: "lg:-rotate-[1.2deg]", staggerClass: "lg:mt-2" },
  { tiltClass: "lg:rotate-[1.6deg]", staggerClass: "lg:mt-10" },
  { tiltClass: "lg:-rotate-[1.5deg]", staggerClass: "lg:mt-4" },
];

function IPhoneReelCard({ item, idx, allItems, onSelectWork }) {
  const cardRef = useRef(null);
  const [thumbLoaded, setThumbLoaded] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  const cfg = PHONE_STYLES[idx % PHONE_STYLES.length];

  const handleOpen = () => {
    const rect = cardRef.current ? cardRef.current.getBoundingClientRect() : null;
    onSelectWork(item, allItems, rect);
  };

  return (
    <div
      ref={cardRef}
      className={`mx-auto w-full max-w-[260px] sm:max-w-[240px] ${cfg.staggerClass}`}
    >
      <article
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleOpen();
          }
        }}
        className={`group relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-[34px] border-[3px] border-[#d9c3b0]/28 bg-[#0d0705] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-all duration-300 ease-out will-change-transform ${cfg.tiltClass} hover:rotate-0 hover:-translate-y-2.5 hover:scale-[1.03] hover:border-[#d71920] hover:shadow-[0_26px_70px_rgba(0,0,0,0.85),0_0_38px_rgba(215,25,32,0.34)]`}
      >
        {/* Dynamic Island Notch */}
        <div
          className="pointer-events-none absolute top-3 left-1/2 z-20 h-3.5 w-14 -translate-x-1/2 rounded-full border border-white/10 bg-black"
          aria-hidden="true"
        />

        <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-black">
          {item.thumbnail && !thumbLoaded && !thumbFailed && (
            <div className="absolute inset-0 bg-gradient-to-br from-[#261812] via-[#1c120d] to-[#140d0a]" />
          )}

          {item.thumbnail && !thumbFailed ? (
            <img
              src={item.thumbnail}
              alt={item.title}
              loading={idx < 5 ? "eager" : "lazy"}
              decoding="async"
              onLoad={() => setThumbLoaded(true)}
              onError={() => setThumbFailed(true)}
              className={`h-full w-full bg-black object-contain transition-transform duration-500 group-hover:scale-[1.04] ${
                thumbLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          ) : (
            <CinemaVisual styleKey={item.visualStyle} />
          )}

          {/* Soft Top & Bottom Gradient Scrim */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090504] via-transparent to-[#090504]/35" />

          {/* Center Red Circular Play Button */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d71920] text-white shadow-[0_0_28px_rgba(215,25,32,0.7)] transition-transform duration-300 scale-95 opacity-95 group-hover:scale-110 group-hover:opacity-100">
              <Play className="h-4 w-4 fill-white ml-0.5" />
            </div>
          </div>

          {/* Bottom Episode & Title Overlay */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#d71920] px-2 py-0.5 font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-white">
                {item.episode}
              </span>
              {item.duration && (
                <span className="rounded-full border border-[#d9c3b0]/20 bg-[#140d0a]/85 px-2 py-0.5 font-heading text-[9px] font-semibold tabular-nums tracking-widest text-[#d9c3b0]">
                  {item.duration}
                </span>
              )}
            </div>
            <h3 className="mt-1.5 line-clamp-2 font-display text-sm leading-snug font-bold text-[#f2e4d6] sm:text-base">
              {item.title}
            </h3>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function FloatingVideoSection({
  indexLabel,
  title,
  ghostTitle,
  items,
  viewAllRoute,
  onSelectWork,
  modalOpen = false,
  compact = false,
  hideHeader = false,
  bgTone = "from-[#170f0b] via-[#140d0a] to-[#170f0b]",
}) {
  return (
    <section
      className={`relative overflow-hidden border-b border-[#d9c3b0]/10 bg-gradient-to-b ${bgTone} ${
        compact ? "py-10 sm:py-14" : "py-14 sm:py-20"
      }`}
    >
      <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-45" />
      <div
        className="pointer-events-none absolute -right-24 top-1/4 h-[460px] w-[460px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(215,25,32,0.14) 0%, rgba(217,195,176,0.04) 48%, transparent 72%)",
        }}
      />

      {/* Giant Faded Ghost Title Behind Cards */}
      <div
        className="pointer-events-none absolute inset-x-0 top-8 sm:top-10 flex justify-center overflow-hidden select-none"
        aria-hidden="true"
      >
        <span className="font-orbitron text-[13vw] sm:text-[10.5vw] font-black uppercase tracking-[0.08em] text-[#d9c3b0]/[0.04] whitespace-nowrap">
          {ghostTitle || title}
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {!hideHeader && (
          <div className="mb-10 sm:mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-2">
                <span className="h-[1.5px] w-6 bg-[#d71920]" />
                <span className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#d71920]">
                  {indexLabel}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.02em] text-metallic">
                {title}
              </h2>
            </div>

            {viewAllRoute && (
              <Link
                to={viewAllRoute}
                className="inline-flex min-h-[44px] items-center gap-1.5 self-start sm:self-auto rounded-full border border-white/85 bg-[#1a110d]/80 px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#d9c3b0] backdrop-blur-md transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white"
              >
                <span>View all</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        )}

        {/* Creative 5-iPhone Reel Wall across Commercial, Events, Edits, & Director */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5 pb-4">
          {items.map((item, idx) => (
            <IPhoneReelCard
              key={item.id}
              item={item}
              idx={idx}
              allItems={items}
              onSelectWork={onSelectWork}
              modalOpen={modalOpen}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
