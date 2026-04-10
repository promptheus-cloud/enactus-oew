"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";
import { ArrowUpRight } from "lucide-react";

export function CtaSection() {
  return (
    <section
      id="contact"
      className="relative py-28 md:py-44 bg-[var(--color-nocturne)] text-[var(--color-paper)] overflow-hidden"
    >
      {/* ember glow */}
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[70rem] h-[70rem] rounded-full opacity-[0.18] blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--color-ember) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 text-center">
        <div className="rule justify-center mb-10" style={{ color: "var(--color-mist)" }}>
          {site.cta.overline}
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          className="display text-[10vw] md:text-[7vw] leading-[0.88] max-w-5xl mx-auto"
        >
          Let us build a{" "}
          <span className="display-italic text-[var(--color-ember)]">
            custom package
          </span>{" "}
          together.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-lg md:text-xl opacity-75 max-w-2xl mx-auto mt-10"
        >
          {site.cta.body}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-14 flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <a
            href={site.event.contact.mail}
            className="group inline-flex items-center gap-3 px-8 h-14 bg-[var(--color-ember)] text-[var(--color-paper)] font-mono text-[0.78rem] uppercase tracking-[0.2em] hover:bg-[var(--color-ember-soft)] transition-colors"
          >
            {site.cta.button}
            <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href={site.event.contact.mail}
            className="ember-link font-mono text-[0.78rem] uppercase tracking-[0.2em] opacity-80"
          >
            {site.event.contact.label}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
