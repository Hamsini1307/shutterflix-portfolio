import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { WORKS, COLOR_GRADE_COMPARISONS } from "../data/works";
import { getWhatsAppUrl } from "../data/portfolioData";
import FloatingVideoSection from "../components/FloatingVideoSection";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import SectionTitleCard from "../components/SectionTitleCard";

const SHEETS = [
  {
    index: 0,
    num: "01",
    shortLabel: "01 Commercial",
    title: "Commercial",
    sectionTitle: "Commercial Reels",
    ghostTitle: "COMMERCIAL",
    route: "/commercial",
    workCategory: "commercial",
    subtitle:
      "Ads and brand films for businesses, shot and edited by Arjun in Mangalore.",
  },
  {
    index: 1,
    num: "02",
    shortLabel: "02 Events",
    title: "Event Shoots",
    sectionTitle: "Event Shoot Reels",
    ghostTitle: "EVENT SHOOTS",
    route: "/events",
    workCategory: "event",
    subtitle:
      "Weddings, celebrations, and live events captured with cinematic motion and natural color.",
  },
  {
    index: 2,
    num: "03",
    shortLabel: "03 Edits",
    title: "Edits & Reels",
    sectionTitle: "Edits & Reels",
    ghostTitle: "EDITS",
    route: "/edits",
    workCategory: "edit",
    subtitle:
      "High-retention vertical reels, Premiere Pro narrative cuts, After Effects VFX, and Lightroom / video color grading.",
    includeBeforeAfter: true,
  },
];

const sheetVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 28 : -28,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir) => ({
    x: dir > 0 ? -28 : 28,
    opacity: 0,
  }),
};

export default function SheetsPage({ activeIndex, onSelectWork, modalOpen }) {
  const navigate = useNavigate();
  const prevIndexRef = useRef(activeIndex);
  const direction = activeIndex >= prevIndexRef.current ? 1 : -1;

  useEffect(() => {
    prevIndexRef.current = activeIndex;
  }, [activeIndex]);

  const currentSheet = SHEETS[activeIndex] || SHEETS[0];
  const nextSheet = SHEETS[activeIndex + 1] || null;
  const items = WORKS.filter((w) => w.category === currentSheet.workCategory).slice(
    0,
    5
  );

  const activeGrade = COLOR_GRADE_COMPARISONS[0];
  const touchStartX = useRef(null);

  const goToSheet = (targetIndex) => {
    const normalized = (targetIndex + SHEETS.length) % SHEETS.length;
    navigate(SHEETS[normalized].route);
  };

  // Keyboard ArrowLeft / ArrowRight navigation between sheets (when modal is closed)
  useEffect(() => {
    if (modalOpen) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") goToSheet(activeIndex + 1);
      if (e.key === "ArrowLeft") goToSheet(activeIndex - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, modalOpen]);

  return (
    <main
      onTouchStart={(e) => {
        touchStartX.current = e.touches?.[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const diff =
          (e.changedTouches?.[0]?.clientX ?? touchStartX.current) -
          touchStartX.current;
        if (Math.abs(diff) > 65) {
          if (diff < 0) goToSheet(activeIndex + 1);
          else goToSheet(activeIndex - 1);
        }
        touchStartX.current = null;
      }}
      className="min-h-screen overflow-x-hidden bg-[#140d0a]"
    >
      {/* Smooth 60fps Sheet Body transition without dual-page layout thrash */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={currentSheet.route}
            custom={direction}
            variants={sheetVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            {/* Compact Sheet Header */}
            <section className="relative overflow-hidden border-b border-[#d9c3b0]/10 py-10 sm:py-14 bg-gradient-to-b from-[#1a100c] to-[#140d0a]">
              <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:px-10 md:flex-row md:items-end md:justify-between lg:px-14">
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      window.history.length > 1 ? navigate(-1) : navigate("/")
                    }
                    className="group mb-5 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/85 bg-[#1a110d]/95 px-4 py-1.5 font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#f2e4d6] transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 text-[#d71920] transition-colors group-hover:text-white" />
                    <span>Back</span>
                  </button>
                  <p className="font-heading text-xs font-bold uppercase tracking-[0.28em] text-[#d71920]">
                    SHEET {currentSheet.num} / 03
                  </p>
                  <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-metallic">
                    {currentSheet.title}
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#d9c3b0]/75">
                    {currentSheet.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/#contact"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/85 bg-[#1a110d]/90 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#f2e4d6] transition hover:border-[#d71920] hover:text-white"
                  >
                    <span>Contact</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#d71920]" />
                  </Link>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-red-pill min-h-[44px] px-5 py-2.5 text-xs uppercase tracking-[0.18em]"
                  >
                    <span>Book a Shoot</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </section>

            {/* Unified Creative 5-iPhone Reel Wall */}
            <FloatingVideoSection
              indexLabel={`${currentSheet.num} / ${currentSheet.title.toUpperCase()} · 5 REELS`}
              title={currentSheet.sectionTitle}
              ghostTitle={currentSheet.ghostTitle}
              items={items}
              onSelectWork={onSelectWork}
              modalOpen={modalOpen}
              compact
              hideHeader
            />

            {/* Before/After Color Grade Slider on Sheet 03 (/edits) */}
            {currentSheet.includeBeforeAfter && activeGrade && (
              <section className="relative overflow-hidden py-14 sm:py-20 border-b border-[#d9c3b0]/10 bg-gradient-to-b from-[#160e0b] to-[#140d0a]">
                <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-35" />
                <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
                  <SectionTitleCard
                    eyebrow="COLOR GRADING SUITE"
                    title="Before & After Grade Lab"
                    subtitle="Drag the slider across the frame to compare original capture against Shutterflix finishing."
                  />

                  <div className="glass-card overflow-hidden rounded-2xl">
                    <div className="h-[52vh] min-h-[320px] w-full">
                      <BeforeAfterSlider
                        preset={activeGrade.gradePreset}
                        beforeImage={activeGrade.beforeImage}
                        afterImage={activeGrade.afterImage}
                        beforeLabel={activeGrade.beforeLabel}
                        afterLabel={activeGrade.afterLabel}
                        fit={activeGrade.beforeImage ? "contain" : "cover"}
                      />
                    </div>
                    <div className="border-t border-[#d9c3b0]/10 p-5">
                      <h4 className="font-display text-lg font-bold text-metallic">
                        {activeGrade.title}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-[#d9c3b0]/70">
                        {activeGrade.description}
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Bottom Sheet Navigation: NEXT SHEET -> (omitted on final Edits sheet) */}
            {nextSheet && (
              <section className="relative overflow-hidden border-b border-[#d9c3b0]/10 bg-[#170f0b] py-12 sm:py-16">
                <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-35" />
                <div className="relative z-10 mx-auto flex max-w-7xl justify-end px-6 sm:px-10 lg:px-14">
                  <button
                    type="button"
                    onClick={() => goToSheet(activeIndex + 1)}
                    className="group inline-flex min-h-[52px] items-center justify-between gap-4 rounded-full border border-white/85 bg-[#140d0a] px-6 py-3 text-left transition hover:border-[#d71920] hover:bg-[#d71920]"
                  >
                    <div>
                      <span className="block font-heading text-[10px] font-bold uppercase tracking-[0.24em] text-[#d71920] group-hover:text-white/85">
                        NEXT SHEET
                      </span>
                      <span className="font-display text-lg font-bold text-metallic group-hover:text-white">
                        {nextSheet.shortLabel}
                      </span>
                    </div>
                    <ArrowRight className="h-5 w-5 text-[#d9c3b0] transition-transform group-hover:translate-x-1 group-hover:text-white" />
                  </button>
                </div>
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
