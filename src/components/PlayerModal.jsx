import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
  Film,
  Share2,
  Maximize2,
  Minimize2,
  Volume2,
} from "lucide-react";
import CinemaVisual from "./CinemaVisual";
import SafeVideo from "./SafeVideo";
import { CONTACT_CONFIG, getWhatsAppUrl } from "../data/portfolioData";

function isYouTubeUrl(url = "") {
  return url.includes("youtube.com") || url.includes("youtu.be");
}

function toYouTubeEmbed(url = "") {
  const match = url.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/);
  return match ? `https://www.youtube.com/embed/${match[1]}?autoplay=1` : url;
}

function getWhatsAppShareReelUrl(item) {
  if (!item) return getWhatsAppUrl();
  let route = "/";
  if (!item.isShowreel && item.key !== "showreel") {
    if (item.category === "commercial") route = "/commercial";
    else if (item.category === "event") route = "/events";
    else if (item.category === "edit") route = "/edits";
    else if (item.category === "director") route = "/director";
  }

  let siteBase = CONTACT_CONFIG.liveSiteUrl?.trim().replace(/\/$/, "") || "";
  if (!siteBase && typeof window !== "undefined") {
    const { origin, hostname } = window.location;
    if (
      hostname !== "localhost" &&
      hostname !== "127.0.0.1" &&
      !hostname.endsWith(".local")
    ) {
      siteBase = origin;
    }
  }

  const baseMsg = `Hi Arjun! I liked your "${item.title}" reel (${item.categoryLabel} · ${item.episode}) on Shutterflix and we want a similar type of video.`;
  const msg = siteBase
    ? `${baseMsg} Reel: ${siteBase}${route}?play=${encodeURIComponent(item.id)}`
    : baseMsg;
  return getWhatsAppUrl(msg);
}

// Wavy kinetic transition when moving between videos (no rotate/scale to avoid video scanline glitches)
const wavyVideoVariants = {
  enter: (dir) => ({
    x: dir >= 0 ? 68 : -68,
    y: 14,
    opacity: 0,
  }),
  center: {
    x: 0,
    y: [14, -6, 0],
    opacity: 1,
  },
  exit: (dir) => ({
    x: dir >= 0 ? -68 : 68,
    y: -10,
    opacity: 0,
  }),
};

export default function PlayerModal({
  modalState,
  onSelectItem,
  onClose,
}) {
  const item = modalState?.item || null;
  const list = modalState?.list || (item ? [item] : []);

  const currentIdx = item ? list.findIndex((x) => x.id === item.id) : -1;
  const touchStartX = useRef(null);
  const videoRef = useRef(null);
  const [slideDir, setSlideDir] = useState(1);
  const [isMaximized, setIsMaximized] = useState(false);
  const [isMutedAutoplay, setIsMutedAutoplay] = useState(false);

  useEffect(() => {
    setIsMutedAutoplay(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) setIsMaximized(false);
  }, [item]);

  const goPrev = () => {
    if (!list.length || currentIdx < 0) return;
    setSlideDir(-1);
    const prevIdx = (currentIdx - 1 + list.length) % list.length;
    onSelectItem(list[prevIdx], list, null);
  };

  const goNext = () => {
    if (!list.length || currentIdx < 0) return;
    setSlideDir(1);
    const nextIdx = (currentIdx + 1) % list.length;
    onSelectItem(list[nextIdx], list, null);
  };

  const goToIndex = (targetIdx) => {
    if (!list.length || targetIdx === currentIdx) return;
    setSlideDir(targetIdx > currentIdx ? 1 : -1);
    onSelectItem(list[targetIdx], list, null);
  };

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (isMaximized) setIsMaximized(false);
        else onClose();
      }
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item, currentIdx, list.length, isMaximized]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || list.length <= 1) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
  };

  const reelNumber = String(currentIdx + 1).padStart(2, "0");
  const totalCount = String(list.length).padStart(2, "0");

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="cinematic-player-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={`fixed inset-0 z-[90] flex items-center justify-center bg-[#090504]/98 ${
            isMaximized ? "p-0" : "sm:p-4"
          }`}
          onClick={() => {
            if (isMaximized) setIsMaximized(false);
            else onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className={`relative flex flex-col overflow-hidden bg-[#140d0a] ${
              isMaximized
                ? "h-[100dvh] w-full rounded-none border-0"
                : "h-[100dvh] w-full sm:h-[94vh] sm:max-w-[1360px] sm:rounded-3xl sm:border sm:border-[#d9c3b0]/15 sm:shadow-[0_32px_110px_rgba(0,0,0,0.95)]"
            }`}
          >
            {/* Subtle Ambient Studio Glow */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 38% 50%, rgba(215,25,32,0.16), transparent 52%), radial-gradient(circle at 80% 22%, rgba(217,195,176,0.06), transparent 48%)",
              }}
            />

            {/* Minimal Top Header Bar */}
            <div className="relative z-20 flex shrink-0 items-center justify-between border-b border-[#d9c3b0]/10 px-4 py-2.5 sm:px-6 sm:py-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d71920] px-3 py-0.5 font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                  <Film className="h-3 w-3" />
                  {item.episode}
                </span>
                <span className="font-heading text-xs uppercase tracking-[0.2em] text-[#d9c3b0]/75">
                  {item.categoryLabel}
                </span>
                {item.duration && (
                  <span className="hidden sm:inline font-heading text-xs tabular-nums text-[#d9c3b0]/50">
                    · {item.duration}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {item.videoUrl && !isYouTubeUrl(item.videoUrl) && (
                  <button
                    type="button"
                    onClick={() => setIsMaximized((m) => !m)}
                    aria-label={isMaximized ? "Exit vertical maximize" : "Maximize vertically"}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.16em] transition ${
                      isMaximized
                        ? "border-[#d71920] bg-[#d71920] text-white"
                        : "border-white/85 bg-[#1a110d] text-[#d9c3b0] hover:border-[#d71920] hover:text-white"
                    }`}
                  >
                    {isMaximized ? (
                      <>
                        <Minimize2 className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Restore</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3.5 w-3.5 text-[#d71920]" />
                        <span className="hidden sm:inline">Maximize</span>
                      </>
                    )}
                  </button>
                )}

                <a
                  href={getWhatsAppShareReelUrl(item)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share this reel to Arjun on WhatsApp"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/85 bg-[#1a110d] px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#d9c3b0] transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white"
                >
                  <Share2 className="h-3.5 w-3.5 text-[#d71920]" />
                  <span className="hidden sm:inline">Share on WhatsApp</span>
                  <span className="sm:hidden">Share</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/85 bg-[#1a110d] text-[#d9c3b0] transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Stage Layout: Centered Full Vertical Maximize OR Creative Two-Column Showcase */}
            <div
              className={`relative z-10 grid flex-1 min-h-0 items-center ${
                isMaximized ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
              }`}
            >
              {/* Left / Center: Vertical iPhone Bezel with Wavy Transition */}
              <div
                className={`relative flex h-full min-h-0 items-center justify-center overflow-hidden ${
                  isMaximized ? "px-3 py-2 sm:py-4" : "px-4 py-3 sm:px-8 sm:py-5 lg:col-span-7"
                }`}
              >
                <AnimatePresence mode="wait" custom={slideDir} initial={false}>
                  <motion.div
                    key={item.id}
                    custom={slideDir}
                    variants={wavyVideoVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full w-full items-center justify-center"
                  >
                    {item.videoUrl ? (
                      isYouTubeUrl(item.videoUrl) ? (
                        <iframe
                          src={toYouTubeEmbed(item.videoUrl)}
                          title={item.title}
                          allow="autoplay; fullscreen; encrypted-media"
                          allowFullScreen
                          className="h-full max-h-[82vh] w-full rounded-2xl border-0 bg-black"
                        />
                      ) : (
                        <div
                          className={`relative flex aspect-[9/16] max-w-full items-center justify-center rounded-[36px] border-[3px] border-[#d9c3b0]/32 bg-[#0d0705] p-1.5 shadow-[0_28px_90px_rgba(0,0,0,0.92),0_0_55px_rgba(215,25,32,0.24)] ${
                            isMaximized
                              ? "h-[86dvh] sm:h-[88dvh] max-h-full"
                              : "h-[74dvh] sm:h-[78vh] max-h-full"
                          }`}
                        >
                          {/* Dynamic Island notch */}
                          <div
                            className="pointer-events-none absolute top-3 left-1/2 z-10 h-3.5 w-16 -translate-x-1/2 rounded-full border border-white/10 bg-black/95"
                            aria-hidden="true"
                          />
                          <SafeVideo
                            ref={videoRef}
                            key={item.videoUrl}
                            src={item.videoUrl}
                            poster={item.thumbnail}
                            controls
                            controlsList="nofullscreen nodownload"
                            autoPlay
                            playsInline
                            preload="auto"
                            onAutoplayMuted={() => setIsMutedAutoplay(true)}
                            onEnded={() => {
                              if (list.length > 1) goNext();
                            }}
                            className="reel-video-player h-full w-full rounded-[28px] bg-black object-contain"
                          />
                          {isMutedAutoplay && (
                            <button
                              type="button"
                              onClick={() => {
                                if (videoRef.current) {
                                  videoRef.current.muted = false;
                                  videoRef.current.play().catch(() => {});
                                }
                                setIsMutedAutoplay(false);
                              }}
                              className="absolute top-8 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-[#140d0a]/90 px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-lg transition hover:border-[#d71920] hover:bg-[#d71920]"
                            >
                              <Volume2 className="h-3.5 w-3.5 text-[#d71920]" />
                              <span>Tap for Sound</span>
                            </button>
                          )}
                        </div>
                      )
                    ) : (
                      <div className="relative aspect-video w-full max-h-[74vh] overflow-hidden rounded-2xl">
                        <CinemaVisual styleKey={item.visualStyle} isPlaying />
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                          <h3 className="font-display text-2xl sm:text-3xl font-bold text-metallic">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Floating Prev / Next Edges */}
                {list.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous video"
                      className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/85 bg-[#140d0a]/85 text-[#d9c3b0] backdrop-blur-md transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white shadow-lg"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next video"
                      className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/85 bg-[#140d0a]/85 text-[#d9c3b0] backdrop-blur-md transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white shadow-lg"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Right Column on Desktop (Hidden when maximized cleanly) */}
              {!isMaximized && (
                <div className="hidden lg:flex lg:col-span-5 h-full flex-col justify-center border-l border-[#d9c3b0]/10 px-8 xl:px-10">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-[11px] font-bold uppercase tracking-[0.28em] text-[#d71920]">
                        SHUTTERFLIX · ORIGINALS
                      </span>
                      {list.length > 1 && (
                        <span className="font-orbitron text-xs font-bold tabular-nums tracking-[0.2em] text-[#d9c3b0]/60">
                          {reelNumber} / {totalCount}
                        </span>
                      )}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`info-${item.id}`}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <h2 className="font-display text-3xl xl:text-4xl font-bold leading-tight text-metallic">
                          {item.title}
                        </h2>
                        {item.description && (
                          <p className="mt-3 text-sm leading-relaxed text-[#d9c3b0]/75">
                            {item.description}
                          </p>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {/* Wavy Stepper Dots + White-Border Prev / Next */}
                    {list.length > 1 && (
                      <div className="flex items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={goPrev}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/85 bg-[#1a110d] px-4 py-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#d9c3b0] transition hover:border-[#d71920] hover:text-white"
                        >
                          <ChevronLeft className="h-4 w-4 text-[#d71920]" />
                          <span>Prev</span>
                        </button>

                        {/* Wavy indicator tabs */}
                        <div className="flex flex-1 items-center justify-center gap-2">
                          {list.map((entry, idx) => {
                            const active = idx === currentIdx;
                            return (
                              <motion.button
                                key={entry.id}
                                type="button"
                                onClick={() => goToIndex(idx)}
                                aria-label={`Play ${entry.title}`}
                                animate={
                                  active
                                    ? { y: [0, -5, 0], scale: [1, 1.15, 1] }
                                    : { y: 0, scale: 1 }
                                }
                                transition={{ duration: 0.55, ease: "easeInOut" }}
                                className={`h-2.5 rounded-full transition-all ${
                                  active
                                    ? "w-7 bg-[#d71920] shadow-[0_0_14px_rgba(215,25,32,0.85)]"
                                    : "w-2.5 bg-[#d9c3b0]/30 hover:bg-white/75"
                                }`}
                              />
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={goNext}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/85 bg-[#1a110d] px-4 py-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#d9c3b0] transition hover:border-[#d71920] hover:text-white"
                        >
                          <span>Next</span>
                          <ChevronRight className="h-4 w-4 text-[#d71920]" />
                        </button>
                      </div>
                    )}

                    <div className="pt-2">
                      <a
                        href={getWhatsAppShareReelUrl(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-red-pill min-h-[48px] w-full justify-center px-6 py-3.5 text-xs uppercase tracking-[0.18em]"
                      >
                        <Sparkles className="h-4 w-4" />
                        <span>
                          {item.key === "showreel" || item.id === "showreel"
                            ? "Book a Shoot on WhatsApp"
                            : "Share & Book Similar Style"}
                        </span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Slim Single-Row Mobile Footer Bar (hidden when maximized vertically) */}
            {!isMaximized && (
              <div className="relative z-20 flex shrink-0 items-center justify-between gap-3 border-t border-[#d9c3b0]/10 bg-[#140d0a]/95 px-4 py-3 lg:hidden">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-metallic">
                    {item.title}
                  </p>
                  {list.length > 1 && (
                    <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#d9c3b0]/60">
                      {reelNumber} / {totalCount} · Swipe left or right
                    </p>
                  )}
                </div>

                <a
                  href={getWhatsAppShareReelUrl(item)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-red-pill min-h-[42px] shrink-0 px-4 py-2 text-[11px] uppercase tracking-[0.14em]"
                >
                  <span>Share Reel</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
