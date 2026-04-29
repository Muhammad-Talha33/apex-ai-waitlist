"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { WaitlistForm } from "@/components/waitlist-form";

export function Hero() {
  const reduced = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduced ? 0 : 0.08, delayChildren: reduced ? 0 : 0.2 } },
  };
  const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
  const word = {
    hidden: { opacity: 0, y: reduced ? 0 : 24, filter: reduced ? "blur(0px)" : "blur(4px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.7, ease },
    },
  };

  const line1Words = siteConfig.hero.headlineLine1.split(" ");
  const line2Words = siteConfig.hero.headlineLine2.split(" ");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-6 pt-28 sm:pt-24 pb-20 overflow-hidden"
    >
      <div className="grid-bg" />
      <div className="hero-glow" />

      <div className="relative z-10 flex flex-col items-center text-center gap-5 sm:gap-6 w-full max-w-4xl">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-medium tracking-widest uppercase text-[#555] border border-[#1c1c1c] px-3 sm:px-3.5 py-1.5 rounded-full bg-[#080808]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#555] animate-pulse" />
            {siteConfig.hero.badge}
          </span>
        </motion.div>

        {/* Headline */}
        <h1
          className="text-[clamp(2.6rem,8vw,5.5rem)] font-semibold leading-[1.02] text-[#ededed] w-full"
          style={{ letterSpacing: "-0.04em" }}
        >
          <motion.span variants={container} initial="hidden" animate="show" className="block">
            {line1Words.map((w, i) => (
              <motion.span key={i} variants={word} className="inline-block mr-[0.22em] last:mr-0">
                {w}
              </motion.span>
            ))}
          </motion.span>
          <motion.span
            variants={container}
            initial="hidden"
            animate="show"
            className="block text-[#555]"
          >
            {line2Words.map((w, i) => (
              <motion.span key={i} variants={word} className="inline-block mr-[0.22em] last:mr-0">
                {w}
              </motion.span>
            ))}
          </motion.span>
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: reduced ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: reduced ? 0 : 0.55 }}
          className="text-[14px] sm:text-[15px] text-[#666] leading-relaxed max-w-[520px] text-balance"
        >
          {siteConfig.hero.subtext}
        </motion.p>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: reduced ? 0 : 0.7 }}
          className="w-full flex flex-col items-center gap-3 mt-1"
          id="waitlist"
        >
          <WaitlistForm />
          <p className="text-[11px] sm:text-[12px] text-[#3a3a3a] flex items-center gap-1.5">
            <span className="inline-block w-1 h-1 rounded-full bg-[#3a3a3a]" />
            {siteConfig.hero.socialProof}
          </p>
        </motion.div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #000)" }}
      />
    </section>
  );
}
