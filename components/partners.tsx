"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";
import { ArrowUpRight } from "lucide-react";

export function PartnersSection() {
  return (
    <section
      id="partners"
      className="relative py-28 md:py-40 bg-[color-mix(in_oklch,var(--color-paper-warm)_100%,transparent)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* headline block */}
        <div className="grid grid-cols-12 gap-6 mb-20 md:mb-28">
          <div className="col-span-12 md:col-span-5">
            <div className="rule mb-6">{site.partners.overline}</div>
            <h2 className="display text-5xl md:text-7xl leading-[0.9]">
              Meet the people behind the{" "}
              <span className="display-italic text-[var(--color-ember)]">
                entrepreneurial action.
              </span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7 md:pt-8">
            <p className="text-lg md:text-xl leading-snug opacity-85 max-w-xl mb-8">
              {site.partners.body[0]}
            </p>
          </div>
        </div>

        {/* benefits grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[color-mix(in_oklch,var(--muted)_40%,transparent)] mb-28">
          {site.partners.benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
              className="bg-[var(--background)] p-8 md:p-10 min-h-[14rem] flex flex-col"
            >
              <div className="font-mono text-[0.7rem] uppercase tracking-[0.2em] opacity-50 mb-6">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="display text-2xl md:text-3xl mb-3">{b.title}</h3>
              <p className="text-base leading-snug opacity-80 mt-auto max-w-sm">
                {b.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* partners index */}
        <div className="grid grid-cols-12 gap-6 mb-14">
          <div className="col-span-12 md:col-span-4">
            <div className="rule mb-6">Index</div>
            <h3 className="display text-4xl md:text-5xl leading-[0.95]">
              Our 2026 partners.
            </h3>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6 md:pt-4 text-base md:text-lg opacity-80 max-w-xl">
            A growing circle of companies and institutions who back the people
            behind the projects. In alphabetical spirit, tier by tier.
          </div>
        </div>

        <div className="space-y-10">
          {site.partnersList.map((tier) => (
            <div key={tier.tier} className="border-t border-[color-mix(in_oklch,var(--muted)_40%,transparent)] pt-8">
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 md:col-span-3 font-mono text-[0.72rem] uppercase tracking-[0.18em] opacity-70">
                  {tier.tier}
                </div>
                <div className="col-span-12 md:col-span-9">
                  <ul className="flex flex-wrap gap-x-8 gap-y-4">
                    {tier.entries.map((e) => (
                      <li key={e.name}>
                        <a
                          href={e.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group display text-2xl md:text-4xl leading-none inline-flex items-start gap-2 hover:text-[var(--color-ember)] transition-colors"
                        >
                          {e.name}
                          <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 mt-1 opacity-50 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
