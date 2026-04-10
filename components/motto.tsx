"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";

export function MottoSection() {
  return (
    <section id="motto" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-4">
          <div className="rule mb-8">{site.motto.overline}</div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
            className="font-mono text-[0.72rem] uppercase tracking-[0.18em] opacity-70 leading-relaxed"
          >
            Chapter 01 / Why we gather
          </motion.p>
        </div>

        <div className="col-span-12 md:col-span-8">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            className="display text-[9vw] md:text-[5.5vw] leading-[0.9] mb-10"
          >
            Innovation does not start with a{" "}
            <span className="display-italic opacity-60">product</span>.{" "}
            It starts with{" "}
            <span className="relative inline-block text-[var(--color-ember)]">
              us
              <svg
                aria-hidden
                viewBox="0 0 120 20"
                className="absolute left-[-8%] -bottom-3 w-[116%] h-5"
                fill="none"
              >
                <path
                  d="M2 14 C 20 4, 40 18, 60 10 S 100 4, 118 14"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
            {site.motto.body.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: 0.1 * i }}
                className="text-lg leading-snug opacity-85"
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
