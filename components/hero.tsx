"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const line = {
  hidden: { y: "110%", opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] },
  },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden pt-28 md:pt-36 pb-16 md:pb-20"
    >
      {/* decorative editorial grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px)",
          backgroundSize: "calc(100% / 12) 100%",
        }}
      />

      {/* sun disc, hidden on small screens to keep headline legible */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }}
        aria-hidden
        className="hidden md:block absolute right-[-6rem] top-[7rem] w-[34rem] h-[34rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 40% 40%, var(--color-ember) 0%, var(--color-ember-soft) 38%, transparent 72%)",
          filter: "blur(2px)",
          mixBlendMode: "multiply",
        }}
      />

      {/* mobile ember bar as a restrained alternative */}
      <div
        aria-hidden
        className="md:hidden absolute right-6 top-32 w-12 h-[3px]"
        style={{ background: "var(--color-ember)" }}
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10">
        {/* top meta row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="grid grid-cols-12 gap-6 mb-12 md:mb-20"
        >
          <div className="col-span-12 md:col-span-4">
            <div className="rule">Enactus Berlin e.V. presents</div>
          </div>
          <div className="col-span-6 md:col-span-4 font-mono text-[0.72rem] uppercase tracking-[0.18em] opacity-70">
            Edition {site.event.edition}
          </div>
          <div className="col-span-6 md:col-span-4 font-mono text-[0.72rem] uppercase tracking-[0.18em] opacity-70 md:text-right">
            {site.event.city} / Germany
          </div>
        </motion.div>

        {/* big headline */}
        <motion.h1
          variants={stagger}
          initial="hidden"
          animate="show"
          className="display text-[18vw] md:text-[13vw] lg:text-[11.5vw] leading-[0.82]"
        >
          <span className="sr-only">
            One Enactus Weekend 2026. It starts with us.
          </span>
          <div aria-hidden className="block overflow-hidden">
            <motion.span variants={line} className="inline-block">
              One
            </motion.span>{" "}
            <motion.span
              variants={line}
              className="display-italic inline-block text-[var(--color-ember)]"
            >
              Enactus
            </motion.span>
          </div>
          <div aria-hidden className="block overflow-hidden">
            <motion.span variants={line} className="inline-block">
              Weekend
            </motion.span>
          </div>
          <div aria-hidden className="block overflow-hidden">
            <motion.span variants={line} className="inline-block display-italic opacity-80">
              it starts with us.
            </motion.span>
          </div>
        </motion.h1>

        {/* foot of hero */}
        <div className="mt-12 md:mt-24 grid grid-cols-12 gap-6 items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="col-span-12 md:col-span-5"
          >
            <p className="text-lg md:text-xl leading-snug max-w-md opacity-85">
              {site.event.guests} student founders. One long weekend in {site.event.city}.
              A practice ground for the kind of leaders the next decade actually
              needs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="col-span-6 md:col-span-3 md:col-start-8"
          >
            <div className="font-mono text-[0.7rem] uppercase tracking-[0.2em] opacity-60 mb-2">
              Date
            </div>
            <div className="display text-4xl md:text-5xl">
              08<span className="opacity-40">/</span>10
            </div>
            <div className="font-mono text-[0.72rem] uppercase tracking-[0.18em] opacity-70 mt-1">
              May 2026
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1 }}
            className="col-span-6 md:col-span-2"
          >
            <div className="font-mono text-[0.7rem] uppercase tracking-[0.2em] opacity-60 mb-2">
              Guests
            </div>
            <div className="display text-4xl md:text-5xl">200</div>
            <div className="font-mono text-[0.72rem] uppercase tracking-[0.18em] opacity-70 mt-1">
              Student founders
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
