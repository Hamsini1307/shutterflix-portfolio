import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const CINEMA_EASE = [0.22, 1, 0.36, 1];
const SHUTTER_EASE = [0.65, 0, 0.35, 1];
const IRIS_BLADES = [0, 45, 90, 135, 180, 225, 270, 315];

function CameraShutterIris({ stage }) {
  return (
    <div className="relative flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center">
      {/* Subtle circular lens housing */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: CINEMA_EASE }}
        className="relative h-full w-full overflow-hidden rounded-full border border-[#d9c3b0]/30 bg-black shadow-[0_0_70px_rgba(215,25,32,0.22)]"
      >
        <div className="pointer-events-none absolute inset-3 z-20 rounded-full border border-[#d71920]/40" />

        {/* 8 mechanical shutter blades pivoting around center via pure CSS transforms:
            Start open -> close shut -> hold briefly -> open wide */}
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: [0, 28, 28, -12] }}
          transition={{ duration: 2.1, times: [0, 0.36, 0.48, 1], ease: SHUTTER_EASE }}
          className="absolute inset-0 z-10"
          aria-hidden="true"
        >
          {IRIS_BLADES.map((deg) => (
            <div
              key={deg}
              className="pointer-events-none absolute inset-0"
              style={{ transform: `rotate(${deg}deg)` }}
            >
              <motion.div
                initial={{ y: "-82%" }}
                animate={{ y: ["-82%", "-8%", "-8%", "-96%"] }}
                transition={{
                  duration: 2.1,
                  times: [0, 0.36, 0.48, 1],
                  ease: SHUTTER_EASE,
                }}
                className="h-1/2 w-full border-b border-[#d9c3b0]/30 bg-[#120b09]"
                style={{
                  boxShadow: "0 2px 10px rgba(0,0,0,0.9)",
                }}
              />
            </div>
          ))}
        </motion.div>

        {/* Red S zooming in as the shutter opens */}
        <div className="relative z-20 flex h-full w-full items-center justify-center">
          <motion.div
            initial={{ scale: 0.2, opacity: 0 }}
            animate={
              stage === "zoomS"
                ? { scale: [0.22, 1.12, 1], opacity: [0, 1, 1] }
                : { scale: 0.2, opacity: 0 }
            }
            transition={{ duration: 1.15, ease: CINEMA_EASE }}
            className="flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border border-[#d71920]/65 bg-black/85 shadow-[0_0_45px_rgba(215,25,32,0.55)]"
          >
            <span className="font-orbitron text-6xl sm:text-7xl font-black leading-none text-[#d71920] drop-shadow-[0_0_20px_rgba(215,25,32,0.85)]">
              S
            </span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Intro({ onRevealSite, onComplete }) {
  const [ready, setReady] = useState(false);
  // Stages: "shutter" (black + shutter closes/opens) -> "zoomS" (red S zooms in) -> "presents" ("SHUTTERFLIX presents" fades in) -> "reveal" (site loads smoothly)
  const [stage, setStage] = useState("shutter");
  const [showSkip, setShowSkip] = useState(false);
  const completedRef = useRef(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    onComplete();
  };

  useEffect(() => {
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);

    const safetyTimeout = setTimeout(() => {
      if (onRevealSite) onRevealSite();
      finishIntro();
    }, 8000);

    return () => {
      clearTimeout(safetyTimeout);
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let mounted = true;
    const preloadImg = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = src;
      });
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    const maxWait = new Promise((r) => setTimeout(r, 700));

    Promise.race([
      Promise.all([fonts, preloadImg("/assets/logo.png")]),
      maxWait,
    ]).then(() => {
      if (mounted) setReady(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return undefined;

    const tSkip = setTimeout(() => setShowSkip(true), 300);
    // 0.95s: shutter reopens -> Red S zooms smoothly in
    const tZoomS = setTimeout(() => setStage("zoomS"), 950);
    // 2.65s: "SHUTTERFLIX presents" fades cleanly in and holds
    const tPresents = setTimeout(() => setStage("presents"), 2650);
    // 5.25s: Homepage mounts behind and shutter curtains glide open smoothly
    const tReveal = setTimeout(() => {
      if (onRevealSite) onRevealSite();
      setStage("reveal");
    }, 5250);
    // 6.45s: intro completes cleanly
    const tDone = setTimeout(() => {
      finishIntro();
    }, 6450);

    return () => {
      clearTimeout(tSkip);
      clearTimeout(tZoomS);
      clearTimeout(tPresents);
      clearTimeout(tReveal);
      clearTimeout(tDone);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  return (
    <div
      className={`fixed inset-0 z-[9999] overflow-hidden select-none ${
        stage === "reveal" ? "pointer-events-none bg-transparent" : "bg-black"
      }`}
    >
      {/* Top & bottom shutter curtains parting smoothly when revealing the site */}
      <motion.div
        initial={{ y: "0%" }}
        animate={stage === "reveal" ? { y: "-100%" } : { y: "0%" }}
        transition={{ duration: 1.05, ease: SHUTTER_EASE }}
        className={`pointer-events-none fixed inset-x-0 top-0 z-10 h-1/2 transition-colors duration-500 ${
          stage === "presents" || stage === "reveal" ? "bg-[#140d0a]" : "bg-black"
        } ${
          stage === "reveal"
            ? "border-b border-[#d71920]/75 shadow-[0_8px_34px_rgba(215,25,32,0.28)]"
            : ""
        }`}
      />
      <motion.div
        initial={{ y: "0%" }}
        animate={stage === "reveal" ? { y: "100%" } : { y: "0%" }}
        transition={{ duration: 1.05, ease: SHUTTER_EASE }}
        className={`pointer-events-none fixed inset-x-0 bottom-0 z-10 h-1/2 transition-colors duration-500 ${
          stage === "presents" || stage === "reveal" ? "bg-[#140d0a]" : "bg-black"
        } ${
          stage === "reveal"
            ? "border-t border-[#d71920]/75 shadow-[0_-8px_34px_rgba(215,25,32,0.28)]"
            : ""
        }`}
      />

      {/* Rich crimson & warm metallic-beige studio UI atmosphere matching the Shutterflix logo */}
      {(stage === "presents" || stage === "reveal") && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: stage === "reveal" ? 0 : 1 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none fixed inset-0 z-20"
          style={{
            background:
              "radial-gradient(circle at 26% 32%, rgba(215,25,32,0.28), transparent 48%), radial-gradient(circle at 74% 68%, rgba(217,195,176,0.16), transparent 50%), radial-gradient(circle at 50% 50%, rgba(215,25,32,0.1), transparent 62%)",
          }}
        />
      )}

      {/* Cinema viewfinder corner accents during SHUTTERFLIX presents */}
      {stage === "presents" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: CINEMA_EASE }}
          className="pointer-events-none fixed inset-6 sm:inset-10 z-20"
        >
          <span className="absolute top-0 left-0 h-7 w-7 border-t-2 border-l-2 border-[#d71920]/70" />
          <span className="absolute top-0 right-0 h-7 w-7 border-t-2 border-r-2 border-[#d9c3b0]/45" />
          <span className="absolute bottom-0 left-0 h-7 w-7 border-b-2 border-l-2 border-[#d9c3b0]/45" />
          <span className="absolute bottom-0 right-0 h-7 w-7 border-b-2 border-r-2 border-[#d71920]/70" />
        </motion.div>
      )}

      {/* Center Stage */}
      <div className="relative z-30 flex h-full w-full items-center justify-center px-6">
        {(stage === "shutter" || stage === "zoomS") && (
          <CameraShutterIris stage={stage} />
        )}

        {(stage === "presents" || stage === "reveal") && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={
              stage === "reveal"
                ? { opacity: 0, scale: 1.06, y: -8 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{
              duration: stage === "reveal" ? 0.55 : 0.85,
              ease: CINEMA_EASE,
            }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative flex flex-col items-center rounded-2xl border border-[#d9c3b0]/15 bg-[#1a100c]/75 px-6 py-7 sm:px-12 sm:py-9 shadow-[0_24px_80px_rgba(0,0,0,0.75),0_0_55px_rgba(215,25,32,0.2)]">
              <img
                src="/assets/logo.png"
                alt="SHUTTERFLIX"
                draggable={false}
                className="h-11 sm:h-16 md:h-20 w-auto object-contain select-none drop-shadow-[0_0_24px_rgba(215,25,32,0.38)]"
              />
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.25, ease: CINEMA_EASE }}
                className="mt-5 h-[2px] w-36 sm:w-52 origin-center bg-gradient-to-r from-transparent via-[#d71920] to-transparent"
              />
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.4, ease: CINEMA_EASE }}
                className="mt-4 font-heading text-xs sm:text-base font-bold uppercase tracking-[0.5em] text-[#f2e4d6]"
              >
                presents
              </motion.p>
            </div>
          </motion.div>
        )}

        {/* Aperture light ring pulsing smoothly outward as site loads */}
        {stage === "reveal" && (
          <motion.div
            initial={{ scale: 0.25, opacity: 0.9 }}
            animate={{ scale: 3.4, opacity: 0 }}
            transition={{ duration: 0.95, ease: SHUTTER_EASE }}
            className="pointer-events-none absolute h-44 w-44 rounded-full border-2 border-[#d71920]/75 shadow-[0_0_50px_rgba(215,25,32,0.5)]"
          />
        )}
      </div>

      {/* Skip Button */}
      {showSkip && stage !== "reveal" && (
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          onClick={() => {
            if (onRevealSite) onRevealSite();
            finishIntro();
          }}
          className="fixed bottom-4 sm:bottom-5 right-5 sm:right-8 z-50 inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-black/85 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#d9c3b0] transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white"
        >
          <span>Skip</span>
          <span aria-hidden="true">→</span>
        </motion.button>
      )}
    </div>
  );
}
