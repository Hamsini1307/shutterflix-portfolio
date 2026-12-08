import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { AVAILABILITY_BADGE, SITE_STATS } from "../data/siteConfig";

export function AvailabilityBadge({ className = "" }) {
  if (!AVAILABILITY_BADGE.enabled) return null;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#f2e4d6] backdrop-blur-md ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-85" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      <span>{AVAILABILITY_BADGE.text}</span>
    </span>
  );
}

export function MagneticWrapper({ children, strength = 0.22, className = "" }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    setCanHover(
      typeof window !== "undefined" &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
    );
  }, []);

  const handleMove = (e) => {
    if (!canHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.4 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function MouseSpotlight({ containerRef }) {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef?.current;
    if (!el) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    el.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [containerRef]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <div
        className="absolute h-[420px] w-[420px] rounded-full"
        style={{
          transform: `translate3d(${pos.x - 210}px, ${pos.y - 210}px, 0)`,
          background:
            "radial-gradient(circle, rgba(215,25,32,0.14) 0%, rgba(215,25,32,0.04) 40%, transparent 70%)",
        }}
      />
    </div>
  );
}

export function LineReveal({ lines, className = "" }) {
  return (
    <div className={className}>
      {lines.map((line, i) => (
        <div key={i} className="pb-1.5 -mb-1.5">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.div>
        </div>
      ))}
    </div>
  );
}

function AnimatedCounter({ target, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1200;
    let raf = 0;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export function StatsStrip() {
  return (
    <section className="relative overflow-hidden border-b border-[#d9c3b0]/10 bg-[#18100c] py-10 sm:py-12">
      <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-35" />
      <div className="relative z-10 mx-auto grid max-w-5xl grid-cols-3 gap-4 px-6 text-center sm:px-10">
        {SITE_STATS.map((stat) => (
          <div key={stat.id} className="px-2">
            <p className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-metallic">
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-1 font-heading text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#d9c3b0]/65">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BackPageButton() {
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname === "/") return null;

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      onClick={handleBack}
      aria-label="Go back to previous page"
      className="group fixed bottom-16 left-4 md:bottom-5 md:left-6 z-40 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/85 bg-[#1a110d]/95 px-4 py-2 font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#f2e4d6] shadow-[0_8px_28px_rgba(0,0,0,0.65)] backdrop-blur-md transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white"
    >
      <ArrowLeft className="h-3.5 w-3.5 text-[#d71920] transition-colors group-hover:text-white" />
      <span>Back</span>
    </motion.button>
  );
}
