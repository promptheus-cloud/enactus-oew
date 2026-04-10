"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";

export function PillarsSection() {
  return (
    <section
      id="pillars"
      className="relative py-28 md:py-40 bg-[var(--color-nocturne)] text-[var(--color-paper)]"
    >
      {/* diagonal ember slash as section opener */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-[2px] opacity-40"
        style={{ background: "var(--color-ember)" }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-[2px] opacity-40"
        style={{ background: "var(--color-ember)" }}
      />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-12 gap-6 mb-20">
          <div className="col-span-12 md:col-span-5">
            <div className="rule mb-6" style={{ color: "var(--color-mist)" }}>
              Programme
            </div>
            <h2 className="display text-5xl md:text-7xl leading-[0.9]">
              Three chapters.{" "}
              <span className="display-italic opacity-60">
                One conversation.
              </span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7 md:pt-6">
            <p className="text-lg md:text-xl leading-snug opacity-80 max-w-xl">
              We structure the weekend around three things that rarely share a
              room. Honest connection. Radical compassion. Entrepreneurial
              action. All three get equal weight.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[color-mix(in_oklch,var(--color-paper)_15%,transparent)]">
          {site.pillars.map((p, i) => (
            <motion.article
              key={p.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.12 }}
              className="group relative bg-[var(--color-nocturne)] p-8 md:p-10 pt-14 md:pt-20 min-h-[24rem] md:min-h-[28rem] flex flex-col hover:bg-[var(--color-nocturne-soft)] transition-colors duration-500"
            >
              <div
                aria-hidden
                className="absolute top-6 right-6 w-2 h-2"
                style={{ background: "var(--color-ember)" }}
              />
              <div className="font-mono text-[0.72rem] uppercase tracking-[0.22em] opacity-60 mb-12">
                Chapter {p.number}
              </div>
              <div className="display text-6xl md:text-7xl text-[var(--color-ember)] mb-6 group-hover:translate-x-1 transition-transform duration-500">
                {p.number}
              </div>
              <h3 className="display text-3xl md:text-4xl mb-2">{p.title}</h3>
              <p className="display-italic text-xl md:text-2xl opacity-70 mb-5">
                {p.lead}
              </p>
              <p className="text-base leading-snug opacity-75 mt-auto max-w-sm">
                {p.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
