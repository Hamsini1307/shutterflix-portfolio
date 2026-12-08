import React from "react";
import { motion } from "framer-motion";

export default function SectionTitleCard({
  eyebrow,
  title,
  subtitle,
  align = "left",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 sm:mb-12 ${align === "center" ? "text-center" : "text-left"}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 mb-3 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-[1.5px] w-6 bg-[#d71920]" />
        <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d71920]">
          {eyebrow}
        </span>
        {align === "center" && <span className="h-[1.5px] w-6 bg-[#d71920]" />}
      </div>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-metallic">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#d9c3b0]/70 ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
