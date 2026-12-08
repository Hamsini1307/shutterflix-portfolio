import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "../data/siteConfig";
import SectionTitleCard from "./SectionTitleCard";

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0]?.id || null);

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 border-t border-[#d9c3b0]/10 bg-gradient-to-b from-[#140d0a] via-[#18100c] to-[#140d0a]">
      <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-10">
        <SectionTitleCard
          eyebrow="FAQ"
          title="Common Questions"
          align="center"
        />

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="glass-card overflow-hidden rounded-xl"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-[#f2e4d6]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#d71920] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-[#d9c3b0]/10 px-5 pb-5 pt-3 text-sm leading-relaxed text-[#d9c3b0]/75">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
