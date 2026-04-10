"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";

export function AboutSection() {
  return (
    <section id="about" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-7">
          <div className="rule mb-10">{site.about.overline}</div>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            className="display text-[8vw] md:text-[5vw] leading-[0.9] mb-12 max-w-4xl"
          >
            A weekend dedicated to the{" "}
            <span className="display-italic text-[var(--color-ember)]">
              people
            </span>{" "}
            behind the projects.
          </motion.h2>

          <div className="space-y-6 max-w-2xl text-lg md:text-xl leading-snug opacity-85">
            {site.about.body.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: 0.1 * i }}
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>

        <div className="col-span-12 md:col-span-4 md:col-start-9 md:pt-24">
          <div className="paper-card p-8 md:p-10">
            <div className="rule mb-8">By the numbers</div>
            <div className="grid grid-cols-2 gap-8">
              {site.stats.map((s) => (
                <div key={s.label}>
                  <div className="display text-5xl md:text-6xl leading-none">
                    {s.value}
                  </div>
                  <div className="font-mono text-[0.68rem] uppercase tracking-[0.18em] opacity-70 mt-2">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
