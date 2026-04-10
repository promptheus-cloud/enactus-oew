"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#motto", label: "Motto" },
  { href: "#pillars", label: "Programme" },
  { href: "#about", label: "About" },
  { href: "#partners", label: "Partners" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = resolvedTheme ?? theme;

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "backdrop-blur-md bg-[color-mix(in_oklch,var(--background)_78%,transparent)] border-b border-[color-mix(in_oklch,var(--muted)_30%,transparent)]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3 group">
          <span
            aria-hidden
            className="block w-2.5 h-2.5 bg-ember group-hover:rotate-45 transition-transform duration-500"
            style={{ background: "var(--color-ember)" }}
          />
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em]">
            OEW / 2026
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 font-mono text-[0.72rem] uppercase tracking-[0.18em]">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="ember-link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={() => setTheme(current === "dark" ? "light" : "dark")}
            className="w-9 h-9 grid place-items-center border border-[color-mix(in_oklch,var(--muted)_40%,transparent)] hover:border-[var(--color-ember)] transition-colors"
          >
            {mounted && current === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 px-4 h-9 font-mono text-[0.7rem] uppercase tracking-[0.18em] bg-[var(--color-ember)] text-[var(--color-paper)] hover:bg-[var(--color-ember-soft)] transition-colors"
          >
            Become a partner
          </a>
        </div>
      </div>
    </header>
  );
}
