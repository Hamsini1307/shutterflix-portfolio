import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/siteConfig";
import SectionTitleCard from "./SectionTitleCard";

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 5200);
    return () => clearInterval(id);
  }, [paused]);

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[index];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden py-16 sm:py-24 border-b border-[#d9c3b0]/10 bg-gradient-to-b from-[#170f0b] via-[#140d0a] to-[#170f0b]"
    >
      <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-10">
        <SectionTitleCard
          eyebrow="CLIENT NOTES"
          title="Reviews & Feedback"
          align="center"
        />

        <div
          onTouchStart={(e) => {
            touchStartX.current = e.touches?.[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const diff =
              (e.changedTouches?.[0]?.clientX ?? touchStartX.current) -
              touchStartX.current;
            if (Math.abs(diff) > 45) {
              if (diff > 0) prev();
              else next();
            }
            touchStartX.current = null;
          }}
          className="glass-card relative overflow-hidden rounded-2xl p-7 sm:p-11 text-center"
        >
          <Quote className="mx-auto mb-5 h-7 w-7 text-[#d71920]/80" />

          <div className="min-h-[110px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-display text-xl sm:text-2xl font-medium leading-relaxed text-[#f2e4d6]">
                  “{current.quote}”
                </p>
                <div className="mt-5">
                  <p className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-[#d71920]">
                    {current.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#d9c3b0]/65">
                    {current.role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d9c3b0]/20 bg-[#140d0a] text-[#d9c3b0] transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Go to review ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === index
                      ? "w-7 bg-[#d71920]"
                      : "w-2.5 bg-[#d9c3b0]/30 hover:bg-[#d9c3b0]/60"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d9c3b0]/20 bg-[#140d0a] text-[#d9c3b0] transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
