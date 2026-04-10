"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";

export function IntroSection() {
  return (
    <section className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-4">
          <div className="rule mb-6">{site.intro.overline}</div>
        </div>

        <div className="col-span-12 md:col-span-8">
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            className="display text-[6.5vw] md:text-[3.2vw] leading-[1.02] mb-12 max-w-4xl"
          >
            {site.intro.headline}
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
            {site.intro.body.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: 0.1 * i }}
                className="text-base md:text-lg leading-snug opacity-85"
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
