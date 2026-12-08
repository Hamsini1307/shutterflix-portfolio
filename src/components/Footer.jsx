import React, { useState } from "react";
import { X } from "lucide-react";
import { CONTACT_CONFIG } from "../data/portfolioData";

const LEGAL_CONTENT = {
  terms: {
    title: "Terms of Service",
    body: "All commercial shoots, event shoots, reels, and editing engagements with Shutterflix are scheduled upon date confirmation and project scope alignment. Turnaround timelines, deliverables, and usage rights are agreed directly prior to production in Mangalore.",
  },
  privacy: {
    title: "Privacy Policy",
    body: "Shutterflix respects your privacy. This website collects zero user accounts or tracking databases. Details you enter in the booking form are formatted into a direct WhatsApp message to Arjun (+91 91082 26354) and are never sold or shared with third parties.",
  },
};

export default function Footer() {
  const [legalModal, setLegalModal] = useState(null);

  return (
    <footer className="relative overflow-hidden border-t border-[#d9c3b0]/10 bg-gradient-to-b from-[#140d0a] to-[#0f0907] pb-24 pt-10 md:pb-20">
      <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-25" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Center End-Credits Rolling Strip */}
        <div className="relative mx-auto mb-8 h-24 max-w-xl overflow-hidden text-center">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-6 bg-gradient-to-b from-[#0d0806] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-6 bg-gradient-to-t from-[#0d0806] to-transparent" />

          <div className="animate-credits-scroll space-y-3 py-2 text-center">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#d9c3b0]/90">
              Directed, shot and edited by Arjun. Website by Hamsini.
            </p>
            <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-[#d9c3b0]/50">
              Picture by SHUTTERFLIX · Bijai, Mangalore
            </p>
            <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-[#d71920]/80">
              Commercial · Event Shoots · Reels · Grading
            </p>
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#d9c3b0]/90">
              Directed, shot and edited by Arjun. Website by Hamsini.
            </p>
          </div>
        </div>

        {/* Bottom Meta Row */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#d9c3b0]/10 pt-6 text-[11px] text-[#d9c3b0]/50 sm:flex-row">
          <p className="font-heading uppercase tracking-[0.2em]">
            © 2026 Shutterflix
          </p>

          <p className="font-heading uppercase tracking-[0.24em] text-[#d9c3b0]/45">
            BIJAI · MANGALORE · EVERY FRAME HAS A STORY
          </p>

          <div className="flex items-center gap-5 font-medium">
            <a
              href={CONTACT_CONFIG.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center transition hover:text-[#d71920]"
            >
              Instagram
            </a>
            <button
              type="button"
              onClick={() => setLegalModal("terms")}
              className="inline-flex min-h-[44px] items-center transition hover:text-[#d9c3b0]"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => setLegalModal("privacy")}
              className="inline-flex min-h-[44px] items-center transition hover:text-[#d9c3b0]"
            >
              Privacy
            </button>
          </div>
        </div>
      </div>

      {/* Terms / Privacy Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-lg border border-[#d9c3b0]/15 bg-[#140d0a] p-6 text-left shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#d9c3b0]/10 pb-3">
              <h3 className="font-display text-base font-bold text-[#d9c3b0]">
                {LEGAL_CONTENT[legalModal].title}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
                className="rounded-full p-1 text-[#d9c3b0]/70 hover:bg-[#d71920] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#d9c3b0]/75">
              {LEGAL_CONTENT[legalModal].body}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
