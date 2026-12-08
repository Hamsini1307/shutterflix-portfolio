import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { MagneticWrapper } from "../components/InteractiveElements";

export default function NotFoundPage() {
  return (
    <main className="relative flex min-h-[78vh] items-center justify-center overflow-hidden bg-[#140d0a] px-6 py-20">
      <div className="film-strip-pattern pointer-events-none absolute inset-0 opacity-45" />
      <div
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(215,25,32,0.18) 0%, transparent 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex max-w-lg flex-col items-center text-center"
      >
        {/* Clapperboard Graphic */}
        <div className="mb-8 w-56 sm:w-64">
          <div
            className="h-6 w-full origin-bottom-left -rotate-12 rounded-t border border-[#d9c3b0]/35"
            style={{
              backgroundImage:
                "repeating-linear-gradient(125deg, #f2e4d6 0px, #f2e4d6 18px, #140d0a 18px, #140d0a 36px)",
            }}
          />
          <div className="rounded-b-xl border border-[#d9c3b0]/25 bg-[#1a110d] p-5 shadow-2xl">
            <div className="flex items-center justify-between font-heading text-[10px] uppercase tracking-[0.25em] text-[#d9c3b0]/65">
              <span>SCENE 404</span>
              <span className="text-[#d71920] font-bold">MISSING REEL</span>
            </div>
            <p className="mt-2 font-orbitron text-3xl font-black text-metallic">
              404
            </p>
          </div>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-metallic">
          CUT! Scene not found.
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#d9c3b0]/70">
          Looks like this reel was left on the editing room floor. Head back to the main
          premiere.
        </p>

        <div className="mt-8">
          <MagneticWrapper>
            <Link to="/" className="btn-red-pill min-h-[48px] px-7 py-3.5 text-sm">
              <span>Back to home</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </MagneticWrapper>
        </div>
      </motion.div>
    </main>
  );
}
