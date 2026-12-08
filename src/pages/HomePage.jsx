import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Play,
  ArrowUpRight,
  Clapperboard,
  Camera,
  Sliders,
  Film,
  MessageSquare,
  Phone,
  Mail,
  Instagram,
  Sparkles,
  Check,
} from "lucide-react";
import {
  WHAT_CAN_I_DO,
  CREATIVE_APP_TOOLS,
  CONTACT_CONFIG,
  getWhatsAppUrl,
} from "../data/portfolioData";
import SectionTitleCard from "../components/SectionTitleCard";
import {
  AvailabilityBadge,
  MagneticWrapper,
  MouseSpotlight,
} from "../components/InteractiveElements";
import FaqSection from "../components/FaqSection";

const SERVICE_ICONS = {
  clapperboard: Clapperboard,
  camera: Camera,
  sliders: Sliders,
  film: Film,
};

const QUOTE_SERVICES = [
  "Commercial Shoot",
  "Event Shoot",
  "Reels & Video Edit",
  "Full Production",
];

const QUOTE_TIMELINES = ["This week", "This month", "Next 1–3 months", "Flexible"];

function CapCutMark() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="h-7 w-7 text-white"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 11 L29 25" />
      <path d="M29 11 L7 25" />
      <path d="M7 11 H23 M7 25 H23" />
    </svg>
  );
}

function CameraRigLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-8 w-8 text-[#f2e4d6]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Cinema camera body + lens + phone silhouette */}
      <rect x="4" y="12" width="22" height="17" rx="3" />
      <path d="M9 12 L11.5 8 H18.5 L21 12" />
      <circle cx="15" cy="20.5" r="4.5" stroke="#d71920" strokeWidth="2.2" />
      <rect x="28" y="10" width="8" height="19" rx="2" fill="#140d0a" />
      <circle cx="32" cy="14" r="1" fill="#d71920" stroke="none" />
    </svg>
  );
}

export default function HomePage({ onOpenShowreel }) {
  const heroRef = useRef(null);
  const contactRef = useRef(null);

  const [quoteService, setQuoteService] = useState(QUOTE_SERVICES[0]);
  const [quoteTimeline, setQuoteTimeline] = useState(QUOTE_TIMELINES[1]);
  const [quoteName, setQuoteName] = useState("");

  const buildQuoteUrl = () => {
    const cleanName = quoteName.trim();
    const intro = cleanName
      ? `Hi Arjun, this is ${cleanName}. I found you on your Shutterflix website.`
      : "Hi Arjun, I found you on your Shutterflix website.";
    const msg = `${intro} I want to book a shoot — Service: ${quoteService}, Timeline: ${quoteTimeline}.`;
    return getWhatsAppUrl(msg);
  };

  const handlePlayShowreel = () => {
    if (onOpenShowreel) onOpenShowreel();
  };

  return (
    <main className="overflow-x-hidden bg-[#140d0a]">
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-[#d9c3b0]/10 pt-10 pb-16 sm:pt-16 sm:pb-24"
      >
        {/* Warm studio bokeh + film strip backdrop */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 75% 32%, rgba(215,25,32,0.18), transparent 46%), radial-gradient(circle at 18% 72%, rgba(217,195,176,0.08), transparent 45%)",
          }}
        />
        <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-35" />
        <MouseSpotlight containerRef={heroRef} />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 font-heading text-[11px] font-bold uppercase tracking-[0.28em] text-[#d9c3b0]/70">
                <span className="h-[1px] w-6 bg-[#d71920]" />
                BIJAI · MANGALORE
              </span>
              <AvailabilityBadge />
            </div>

            <h1 className="font-display text-3xl font-bold leading-[1.18] tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              <span className="block text-metallic">
                Stories through my lens.
              </span>
              <span className="mt-1 block text-metallic">
                Alive with <span className="text-[#d71920]">color</span> and
                emotion.
              </span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#d9c3b0]/75 sm:text-base">
              Shutterflix is the videography, photography, and editing house of
              Arjun in Bijai, Mangalore — crafting Commercial Shoots, Event
              Shoots, high-retention Reels, and cinema-grade edits.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={handlePlayShowreel}
                  className="btn-red-pill min-h-[48px] px-6 py-3.5 text-xs uppercase tracking-[0.18em]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Play Showreel</span>
                </button>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/85 bg-[#1a110d]/85 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#f2e4d6] transition hover:border-[#d71920] hover:bg-[#d71920]/15"
                >
                  <span>Book a Shoot</span>
                  <ArrowUpRight className="h-4 w-4 text-[#d71920]" />
                </a>
              </MagneticWrapper>
            </div>
          </div>

          {/* Right Natural-Color Photo Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px]">
              {/* Soft red rim glow behind frame */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-3xl opacity-55"
                style={{
                  background:
                    "radial-gradient(circle at 60% 40%, rgba(215,25,32,0.28), transparent 68%)",
                }}
              />

              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#d9c3b0]/15 bg-[#140d0a] shadow-[0_28px_70px_rgba(0,0,0,0.75)]">
                <img
                  src="/assets/arjun-camera.jpg"
                  alt="Arjun with his camera — Shutterflix director in Mangalore"
                  className="animate-ken-burns h-full w-full object-cover object-top"
                />
                {/* Soft edge fade into #140d0a only (keeps natural color crisp) */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, #140d0a 0%, rgba(20,13,10,0.35) 22%, transparent 48%), linear-gradient(to right, rgba(20,13,10,0.45) 0%, transparent 18%)",
                  }}
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="font-heading text-[10px] font-bold uppercase tracking-[0.26em] text-[#d71920]">
                      DIRECTOR · DP · EDITOR
                    </p>
                    <p className="font-display text-xl font-bold text-[#f2e4d6]">
                      Arjun
                    </p>
                  </div>
                  <span className="rounded-full border border-[#d9c3b0]/25 bg-[#140d0a]/75 px-3 py-1 font-heading text-[10px] uppercase tracking-[0.2em] text-[#d9c3b0] backdrop-blur-md">
                    SHUTTERFLIX
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT CAN I DO FOR YOU? (4 TILTED CARDS) */}
      <section className="relative overflow-hidden py-16 sm:py-24 border-b border-[#d9c3b0]/10">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(215,25,32,0.08), transparent 55%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <SectionTitleCard
            eyebrow="SPECIALITIES"
            title="What can I do for you?"
            subtitle="Tap any card to flip straight into that portfolio sheet."
            align="center"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {WHAT_CAN_I_DO.map((card, idx) => {
              const IconComp = SERVICE_ICONS[card.icon] || Film;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 24, rotate: card.tilt }}
                  whileInView={{ opacity: 1, y: 0, rotate: card.tilt }}
                  whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    to={card.route}
                    className={`group flex h-full min-h-[240px] flex-col justify-between rounded-2xl border bg-gradient-to-br p-6 sm:p-7 shadow-[0_24px_55px_rgba(0,0,0,0.55)] transition-colors ${card.gradient} ${card.borderClass}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-current/20 bg-black/15">
                        <IconComp className={`h-6 w-6 ${card.textClass}`} />
                      </div>
                      <span
                        className={`font-heading text-[10px] font-bold uppercase tracking-[0.22em] opacity-75 ${card.textClass}`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="mt-8">
                      <h3
                        className={`font-display text-2xl font-bold leading-tight ${card.textClass}`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`mt-2 text-xs sm:text-sm leading-relaxed opacity-85 ${card.textClass}`}
                      >
                        {card.subtitle}
                      </p>
                      <div
                        className={`mt-5 inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.18em] ${card.textClass}`}
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MY CREATIVE TOOLS (5 UNIFORM LOGO CARDS IN ONE ROW) */}
      <section className="relative overflow-hidden py-16 sm:py-20 border-b border-[#d9c3b0]/10">
        <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-25" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 22% 50%, rgba(215,25,32,0.12), transparent 50%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <SectionTitleCard
            eyebrow="THE KIT"
            title="My Creative Tools"
            subtitle="Cinema optics on set paired with a precision finishing suite."
            align="center"
          />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {CREATIVE_APP_TOOLS.map((tool, idx) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20, rotate: tool.tilt }}
                whileInView={{ opacity: 1, y: 0, rotate: tool.tilt }}
                whileHover={{ y: -6, rotate: 0, scale: 1.04 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`glass-card flex flex-col items-center justify-between rounded-2xl p-5 text-center ${
                  idx === 0 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 shadow-lg"
                  style={{
                    backgroundColor: tool.bg,
                    borderColor: tool.border,
                    color: tool.text,
                  }}
                >
                  {tool.isCameraRig ? (
                    <CameraRigLogo />
                  ) : tool.isCapCut ? (
                    <CapCutMark />
                  ) : (
                    <span className="font-display text-2xl font-bold tracking-tight">
                      {tool.code}
                    </span>
                  )}
                </div>

                <div className="mt-5">
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#f2e4d6]">
                    {tool.name}
                  </h3>
                  <p className="mt-1 font-heading text-[10px] uppercase tracking-[0.2em] text-[#d9c3b0]/60">
                    {tool.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GREAT THINGS BEGIN TOGETHER (BOOKING & CONTACT) */}
      <section
        id="contact"
        ref={contactRef}
        className="relative overflow-hidden py-16 sm:py-24"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 78% 45%, rgba(215,25,32,0.14), transparent 50%), radial-gradient(circle at 20% 25%, rgba(217,195,176,0.06), transparent 45%)",
          }}
        />
        <MouseSpotlight containerRef={contactRef} />

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: 3-step Quick Quote Builder + 4 Tappable Contact Rows */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="inline-flex items-center gap-2 font-heading text-[11px] font-bold uppercase tracking-[0.28em] text-[#d71920]">
                  <span className="h-[1px] w-6 bg-[#d71920]" />
                  BOOKING STUDIO
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-metallic sm:text-4xl md:text-5xl">
                  Great Things Begin Together
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#d9c3b0]/75">
                  Build your quick brief below and launch straight into WhatsApp
                  with Arjun — no long forms or waiting.
                </p>
              </div>

              {/* 3-Step Quick Quote Builder */}
              <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
                {/* Step 1: Service */}
                <div>
                  <p className="mb-2.5 font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#d9c3b0]/65">
                    01 · Choose Service
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUOTE_SERVICES.map((service) => {
                      const active = quoteService === service;
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => setQuoteService(service)}
                          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                            active
                              ? "border-[#d71920] bg-[#d71920] text-white shadow-[0_0_18px_rgba(215,25,32,0.45)]"
                              : "border-white/75 bg-[#140d0a] text-[#d9c3b0]/85 hover:border-[#d71920]"
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" />}
                          <span>{service}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Timeline */}
                <div>
                  <p className="mb-2.5 font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#d9c3b0]/65">
                    02 · Shoot Timeline
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUOTE_TIMELINES.map((tl) => {
                      const active = quoteTimeline === tl;
                      return (
                        <button
                          key={tl}
                          type="button"
                          onClick={() => setQuoteTimeline(tl)}
                          className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-semibold transition ${
                            active
                              ? "border-[#d9c3b0] bg-[#d9c3b0] text-[#140d0a]"
                              : "border-white/75 bg-[#140d0a] text-[#d9c3b0]/85 hover:border-white"
                          }`}
                        >
                          {tl}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Name + Let's roll CTA */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                  <div className="flex-1">
                    <label
                      htmlFor="quote-name"
                      className="mb-2 block font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#d9c3b0]/65"
                    >
                      03 · Your Name (Optional)
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={quoteName}
                      onChange={(e) => setQuoteName(e.target.value)}
                      placeholder="e.g. Rohan / Studio Name"
                      className="min-h-[46px] w-full rounded-xl border border-[#d9c3b0]/15 bg-[#140d0a] px-4 py-2.5 text-sm text-[#f2e4d6] placeholder:text-[#d9c3b0]/35 focus:border-[#d71920] focus:outline-none"
                    />
                  </div>

                  <MagneticWrapper>
                    <a
                      href={buildQuoteUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-red-pill min-h-[46px] w-full sm:w-auto px-6 py-3 text-xs uppercase tracking-[0.18em]"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>Let&apos;s roll</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </MagneticWrapper>
                </div>
              </div>

              {/* 4 Tappable Contact Rows */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card flex min-h-[52px] items-center justify-between rounded-xl px-4 py-3 transition hover:border-[#d71920]/60"
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-4 w-4 text-[#d71920]" />
                    <span className="text-xs font-semibold text-[#f2e4d6]">
                      WhatsApp Direct
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#d9c3b0]/60" />
                </a>

                <a
                  href={CONTACT_CONFIG.phoneHref}
                  className="glass-card flex min-h-[52px] items-center justify-between rounded-xl px-4 py-3 transition hover:border-[#d71920]/60"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#d71920]" />
                    <span className="text-xs font-semibold text-[#f2e4d6]">
                      {CONTACT_CONFIG.phoneDisplay}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#d9c3b0]/60" />
                </a>

                <a
                  href={CONTACT_CONFIG.emailHref}
                  className="glass-card flex min-h-[52px] items-center justify-between rounded-xl px-4 py-3 transition hover:border-[#d71920]/60"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 shrink-0 text-[#d71920]" />
                    <span className="truncate text-xs font-semibold text-[#f2e4d6]">
                      {CONTACT_CONFIG.email}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#d9c3b0]/60" />
                </a>

                <a
                  href={CONTACT_CONFIG.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card flex min-h-[52px] items-center justify-between rounded-xl px-4 py-3 transition hover:border-[#d71920]/60"
                >
                  <div className="flex items-center gap-3">
                    <Instagram className="h-4 w-4 text-[#d71920]" />
                    <span className="text-xs font-semibold text-[#f2e4d6]">
                      {CONTACT_CONFIG.instagramHandle}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#d9c3b0]/60" />
                </a>
              </div>
            </div>

            {/* Right: Tall Natural-Color Movie Poster Frame (arjun-wall.jpg) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6 }}
                className="relative w-full max-w-[380px] overflow-hidden rounded-2xl border border-[#d9c3b0]/20 bg-[#140d0a] shadow-[0_28px_80px_rgba(0,0,0,0.8)]"
              >
                <div className="relative aspect-[3/4]">
                  <img
                    src="/assets/arjun-wall.jpg"
                    alt="Arjun — Director of Shutterflix in Mangalore"
                    className="h-full w-full object-cover object-top"
                  />
                  {/* Soft bottom fade for crisp poster typography only */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, #140d0a 0%, rgba(20,13,10,0.35) 24%, transparent 50%)",
                    }}
                  />

                  <span className="absolute top-4 left-4 rounded-full bg-[#d71920] px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.24em] text-white shadow-[0_0_20px_rgba(215,25,32,0.5)]">
                    NOW BOOKING
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-heading text-[10px] font-bold uppercase tracking-[0.28em] text-[#d71920]">
                      A SHUTTERFLIX ORIGINAL
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#f2e4d6]">
                      Arjun
                    </p>
                    <p className="mt-0.5 text-xs text-[#d9c3b0]/75">
                      Commercial &amp; Event Films · Bijai, Mangalore
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ ACCORDION */}
      <FaqSection />
    </main>
  );
}
