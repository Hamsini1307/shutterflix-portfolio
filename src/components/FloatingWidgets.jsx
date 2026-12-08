import React, { useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import {
  MessageSquare,
  X,
  Phone,
  ArrowDown,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ASK_SHUTTERFLIX_FAQS,
  CONTACT_CONFIG,
  getWhatsAppUrl,
} from "../data/portfolioData";

export function ScrollTimelineBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 z-[80] h-[2.5px] bg-[#d71920] shadow-[0_0_10px_rgba(215,25,32,0.85)] pointer-events-none"
      aria-hidden="true"
    />
  );
}

export function SkipToBookButton() {
  const location = useLocation();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      const bookEl = document.getElementById("contact");
      const pastHero = window.scrollY > 140;
      const nearContact = bookEl
        ? bookEl.getBoundingClientRect().top < window.innerHeight * 0.7
        : false;
      setVisible(pastHero && !nearContact);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  const handleClick = () => {
    if (location.pathname === "/") {
      const el = document.getElementById("contact");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    navigate("/#contact");
  };

  if (!visible && location.pathname === "/") return null;

  return (
    <button
      type="button"
      onClick={handleClick}
      className="fixed bottom-16 left-3 sm:left-4 md:bottom-5 md:left-6 z-40 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#d9c3b0]/15 bg-[#1a110d]/90 px-3.5 py-2 text-[10px] sm:text-[11px] font-medium text-[#d9c3b0]/85 backdrop-blur-md shadow-lg transition hover:border-[#d71920] hover:text-white"
    >
      <span>Skip to Book a Shoot</span>
      <ArrowDown className="h-3 w-3 text-[#d71920]" />
    </button>
  );
}

export function AskShutterflixWidget() {
  const [open, setOpen] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState(ASK_SHUTTERFLIX_FAQS[0]);

  return (
    <div className="fixed bottom-16 right-4 md:bottom-5 md:right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[310px] sm:w-[340px] overflow-hidden rounded-lg border border-[#d9c3b0]/15 bg-[#140d0a]/95 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#d9c3b0]/10 bg-[#1a110d] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#d71920] animate-pulse" />
                <span className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#d9c3b0]">
                  ASK SHUTTERFLIX
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Ask Shutterflix"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/80 p-1 text-[#d9c3b0]/85 transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Question Chips */}
            <div className="p-4 space-y-3.5">
              <p className="font-heading text-[11px] uppercase tracking-[0.2em] text-[#d9c3b0]/55">
                Quick Answers · Bijai, Mangalore
              </p>

              <div className="grid grid-cols-2 gap-2">
                {ASK_SHUTTERFLIX_FAQS.map((faq) => {
                  const active = selectedFaq.id === faq.id;
                  return (
                    <button
                      key={faq.id}
                      type="button"
                      onClick={() => setSelectedFaq(faq)}
                      className={`min-h-[44px] rounded-md border px-2.5 py-2 text-left text-xs font-medium transition ${
                        active
                          ? "border-[#d71920] bg-[#d71920]/15 text-white"
                          : "border-white/75 bg-[#1a110d] text-[#d9c3b0]/85 hover:border-[#d71920]"
                      }`}
                    >
                      {faq.label}
                    </button>
                  );
                })}
              </div>

              {/* Answer Display */}
              <div className="rounded-md border border-[#d9c3b0]/10 bg-[#1a110d]/90 p-3.5">
                <span className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#d71920]">
                  {selectedFaq.label}
                </span>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#d9c3b0]/90">
                  {selectedFaq.answer}
                </p>
              </div>

              {/* Chat on WhatsApp CTA */}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#d71920] px-4 py-2.5 text-xs font-semibold tracking-wide text-white shadow-[0_0_20px_rgba(215,25,32,0.35)] transition hover:bg-[#a61117]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/85 bg-[#1a110d]/95 px-4 py-2 text-xs font-semibold tracking-wide text-[#d9c3b0] shadow-[0_10px_28px_rgba(0,0,0,0.65)] backdrop-blur-md transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white"
      >
        <span className="h-2 w-2 rounded-full bg-[#d71920]" />
        <span>ASK SHUTTERFLIX</span>
      </button>
    </div>
  );
}

export function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 border-t border-[#d9c3b0]/15 bg-[#140d0a]/95 backdrop-blur-xl md:hidden">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[48px] items-center justify-center gap-2 bg-[#d71920] py-3 text-xs font-semibold uppercase tracking-wider text-white"
      >
        <MessageSquare className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
      <a
        href={CONTACT_CONFIG.phoneHref}
        className="flex min-h-[48px] items-center justify-center gap-2 border-l border-[#d9c3b0]/10 bg-[#1a110d] py-3 text-xs font-semibold uppercase tracking-wider text-[#d9c3b0]"
      >
        <Phone className="h-4 w-4 text-[#d71920]" />
        <span>Call</span>
      </a>
    </div>
  );
}
