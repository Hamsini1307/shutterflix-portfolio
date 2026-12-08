import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { WORKS } from "../data/works";
import FloatingVideoSection from "../components/FloatingVideoSection";
import { MagneticWrapper } from "../components/InteractiveElements";

const CRAFT_PILLARS = [
  {
    title: "Through my lens",
    text: "Every frame composed with a story in mind.",
  },
  {
    title: "With colors",
    text: "Rich grading that gives each video its own mood.",
  },
  {
    title: "With emotions",
    text: "Real moments, real feelings, never staged.",
  },
];

export default function DirectorPage({ onSelectWork, modalOpen = false }) {
  const navigate = useNavigate();
  const directorFilms = WORKS.filter((w) => w.category === "director").slice(0, 5);

  return (
    <main className="min-h-screen bg-[#140d0a]">
      {/* About / Director Hero */}
      <section className="relative overflow-hidden border-b border-[#d9c3b0]/10 py-16 sm:py-24 bg-gradient-to-b from-[#1a100c] to-[#140d0a]">
        <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-45" />
        <div
          className="pointer-events-none absolute -top-20 right-0 h-[420px] w-[420px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(215,25,32,0.2) 0%, rgba(217,195,176,0.05) 48%, transparent 72%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <button
            type="button"
            onClick={() =>
              window.history.length > 1 ? navigate(-1) : navigate("/")
            }
            className="group mb-8 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/85 bg-[#1a110d]/95 px-4 py-1.5 font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#f2e4d6] transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#d71920] transition-colors group-hover:text-white" />
            <span>Back</span>
          </button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <p className="font-heading text-xs font-bold uppercase tracking-[0.28em] text-[#d71920]">
              ABOUT · BEHIND THE LENS
            </p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-metallic">
              Meet Mr. Arjun
            </h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#d9c3b0]/75">
              Videographer and editor from Mangalore, turning real moments into
              stories worth reliving.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story, Quote & Natural Color Photo */}
      <section className="relative overflow-hidden border-b border-[#d9c3b0]/10 py-16 sm:py-24 bg-gradient-to-b from-[#140d0a] via-[#19100c] to-[#140d0a]">
        <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-35" />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          <div className="lg:col-span-5 flex justify-center">
            <div className="glass-card relative w-full max-w-[360px] overflow-hidden rounded-2xl p-2.5 shadow-[0_0_60px_rgba(215,25,32,0.2)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
                <img
                  src="/assets/arjun-camera.jpg"
                  alt="Arjun — Director and Videographer at Shutterflix"
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140d0a]/90 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                  <p className="font-heading text-[10px] font-bold uppercase tracking-[0.32em] text-[#d71920]">
                    DIRECTED BY
                  </p>
                  <p className="mt-0.5 font-display text-3xl font-bold text-metallic">
                    Arjun
                  </p>
                  <p className="mt-1 font-heading text-[10px] uppercase tracking-[0.26em] text-[#d9c3b0]/75">
                    BIJAI · MANGALORE
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <blockquote className="border-l-2 border-[#d71920] pl-5 sm:pl-6">
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-snug text-metallic">
                “Creating stories through my lens, bringing them to life with colors and
                emotions.”
              </p>
            </blockquote>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#d9c3b0]/80">
              <p>
                Two years ago, I picked up a camera and the world looked
                different. Since then it&apos;s been late nights, endless edits
                and one stubborn belief: a good story deserves to be told well.
                That hunger still drives every frame I shoot.
              </p>
              <p>
                I&apos;ve filmed the first splash of a new boat, the joy of an
                engagement, the fire of Theyyam and the energy of Ganesh
                Chaturthi. Different stories, same belief: if it makes you feel
                something, it&apos;s worth filming.
              </p>
              <p>
                I&apos;m the creator of Shutterflix. Every video starts with one
                question: what will you want to relive in ten years?
              </p>
            </div>

            {/* 3 Small Cards Below Bio */}
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
              {CRAFT_PILLARS.map((card) => (
                <div
                  key={card.title}
                  className="glass-card rounded-xl p-4 sm:p-5"
                >
                  <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#d71920]">
                    {card.title}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#d9c3b0]/80">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5 Director's-Cut Films */}
      <FloatingVideoSection
        indexLabel="DIRECTOR'S CUT · 5 FILMS"
        title="Director's Selection"
        ghostTitle="DIRECTOR"
        items={directorFilms}
        onSelectWork={onSelectWork}
        modalOpen={modalOpen}
        compact
      />

      {/* Closing Section */}
      <section className="relative overflow-hidden border-b border-[#d9c3b0]/10 bg-[#170f0b] py-14 sm:py-18">
        <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-35" />
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-bold leading-snug text-metallic">
            Your moment happens once. Let&apos;s make it last.
          </h2>

          <MagneticWrapper>
            <Link
              to="/#contact"
              className="btn-red-pill min-h-[48px] px-7 py-3.5 text-xs uppercase tracking-[0.2em]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Book your shoot</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </MagneticWrapper>
        </div>
      </section>
    </main>
  );
}
