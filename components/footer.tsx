import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative py-16 md:py-20 border-t border-[color-mix(in_oklch,var(--muted)_40%,transparent)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-6">
          <div className="display text-4xl md:text-5xl leading-[0.95]">
            One Enactus Weekend{" "}
            <span className="display-italic opacity-60">2026</span>
          </div>
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] opacity-60 mt-6 max-w-md">
            An event by {site.event.host}. Berlin, {site.event.dates}.
          </p>
        </div>

        <div className="col-span-6 md:col-span-3 md:col-start-8">
          <div className="rule mb-4">Reach the board</div>
          <a
            href={site.event.contact.mail}
            className="ember-link text-base break-all"
          >
            {site.event.contact.label}
          </a>
        </div>

        <div className="col-span-6 md:col-span-2">
          <div className="rule mb-4">Colophon</div>
          <p className="text-xs opacity-65 leading-relaxed">
            A Promptheus showcase. Built with Next.js, Tailwind and Motion.
            Fonts: Fraunces and Instrument Serif. Served from Berlin.
          </p>
        </div>

        <div className="col-span-12 mt-10 pt-8 border-t border-[color-mix(in_oklch,var(--muted)_30%,transparent)] flex flex-col md:flex-row justify-between gap-4 font-mono text-[0.68rem] uppercase tracking-[0.18em] opacity-60">
          <div>&copy; {new Date().getFullYear()} Enactus Berlin e.V.</div>
          <div>It starts with us.</div>
        </div>
      </div>
    </footer>
  );
}
