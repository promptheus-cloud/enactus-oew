"use client";

import { site } from "@/content/site";

export function Marquee() {
  const items = [
    site.event.motto,
    site.event.tagline,
    "Berlin 2026",
    "Entrepreneurship meets honesty",
    site.event.motto,
    site.event.tagline,
    "Berlin 2026",
    "Entrepreneurship meets honesty",
  ];

  return (
    <div className="relative py-10 md:py-14 border-y border-[color-mix(in_oklch,var(--muted)_40%,transparent)] bg-[color-mix(in_oklch,var(--color-ember)_12%,var(--background))] overflow-hidden">
      <div className="marquee-track whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center gap-14 pr-14">
            {items.map((it, i) => (
              <span
                key={`${k}-${i}`}
                className="display text-6xl md:text-8xl leading-none"
              >
                <span>{it}</span>
                <span
                  aria-hidden
                  className="inline-block w-3 h-3 md:w-4 md:h-4 ml-10 md:ml-14 -translate-y-3"
                  style={{ background: "var(--color-ember)" }}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
