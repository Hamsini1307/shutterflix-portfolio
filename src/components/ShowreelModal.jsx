import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X, Film, ArrowUpRight, Sparkles } from "lucide-react";
import { SHOWREEL_ITEMS } from "../data/works";
import { getWhatsAppUrl } from "../data/portfolioData";

const CARD_TILT_CLASSES = [
  "sm:-rotate-[1.6deg]",
  "sm:rotate-0",
  "sm:rotate-[1.6deg]",
];

export default function ShowreelModal({ open, onClose, onSelectReel }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="showreel-picker-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[88] flex items-center justify-center bg-[#090504]/96 p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Choose a Shutterflix Showreel"
            className="relative w-full max-w-5xl max-h-[94vh] overflow-y-auto overflow-x-hidden rounded-2xl border border-[#d9c3b0]/15 bg-[#140d0a] p-4 sm:p-6 lg:p-7 shadow-[0_32px_100px_rgba(0,0,0,0.92)]"
          >
            {/* Ambient studio glow */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 20% 18%, rgba(215,25,32,0.14), transparent 45%), radial-gradient(circle at 82% 80%, rgba(217,195,176,0.07), transparent 45%)",
              }}
            />
            <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-25" />

            {/* Header */}
            <div className="relative z-10 flex items-start justify-between gap-4 border-b border-[#d9c3b0]/10 pb-4">
              <div>
                <div className="inline-flex items-center gap-2 font-heading text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.26em] text-[#d71920]">
                  <Film className="h-3.5 w-3.5" />
                  <span>SHUTTERFLIX SHOWREELS · 3 ORIGINALS</span>
                </div>
                <h2 className="mt-1 font-display text-xl sm:text-3xl font-bold text-metallic">
                  Pick a Showreel
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close showreel picker"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/85 bg-[#1a110d] text-[#d9c3b0] transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 3 Staggered iPhone Showreel Cards */}
            <div className="relative z-10 mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {SHOWREEL_ITEMS.map((reel, idx) => {
                const tiltClass = CARD_TILT_CLASSES[idx % CARD_TILT_CLASSES.length];
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      onSelectReel(reel, SHOWREEL_ITEMS, rect);
                    }}
                    className={`group mx-auto flex w-full max-w-[230px] flex-col items-center text-left transition-transform duration-300 ease-out will-change-transform ${tiltClass} hover:rotate-0 hover:-translate-y-2 hover:scale-[1.03]`}
                  >
                    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[32px] border-[3px] border-[#d9c3b0]/30 bg-[#0d0705] p-1.5 shadow-[0_18px_46px_rgba(0,0,0,0.6)] transition-all duration-300 group-hover:border-[#d71920] group-hover:shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_34px_rgba(215,25,32,0.34)]">
                      {/* Dynamic Island notch */}
                      <div
                        className="pointer-events-none absolute top-3 left-1/2 z-20 h-3 w-14 -translate-x-1/2 rounded-full border border-white/10 bg-black"
                        aria-hidden="true"
                      />

                      <div className="relative h-full w-full overflow-hidden rounded-[24px] bg-black">
                        <img
                          src={reel.thumbnail}
                          alt={reel.title}
                          decoding="async"
                          className="h-full w-full bg-black object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090504] via-transparent to-[#090504]/35" />

                        {/* Center Play */}
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                          <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#d71920] text-white shadow-[0_0_24px_rgba(215,25,32,0.8)] transition-transform group-hover:scale-110">
                            <Play className="relative z-10 h-4 w-4 fill-white ml-0.5" />
                          </div>
                        </div>

                        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5">
                          <span className="inline-block rounded-full bg-[#d71920] px-2 py-0.5 font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-white">
                            {reel.episode}
                          </span>
                          <h3 className="mt-1 font-display text-base font-bold text-[#f2e4d6]">
                            {reel.title}
                          </h3>
                          <p className="font-heading text-[9px] uppercase tracking-[0.18em] text-[#d9c3b0]/75">
                            {reel.duration} · Tap to Play
                          </p>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="relative z-10 mt-5 flex flex-col gap-3 border-t border-[#d9c3b0]/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#d9c3b0]/65">
                Tap any phone reel to open full vertical cinema playback.
              </p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-red-pill min-h-[44px] self-start sm:self-auto px-5 py-2.5 text-xs uppercase tracking-[0.18em]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Book a Shoot</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
