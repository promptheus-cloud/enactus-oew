# Design Notes — One Enactus Weekend 2026

A Promptheus showcase. Built independently from the existing Enactus Berlin
OEW page at enactusberlin.de/oew. The Enactus Mannheim site was viewed briefly
as a reference only, with a conscious decision to go in the opposite
direction: warm, editorial, crafted instead of cool, corporate, modular.

## Aesthetic direction

Editorial magazine with an Enactus undertone. Think a printed programme from a
small, well curated festival rather than a SaaS landing page. Warm paper
backgrounds, a single bold accent, serif headlines with italic swells.

Key cues:

- Large Fraunces display type, often broken across lines, set tight, with the
  occasional italic Instrument Serif swap for emphasis
- Monospace labels that act like chapter markers
- Thin rules with a square dot in front, like print registration marks
- A single accent colour (ember rust) used sparingly but unapologetically
- Grain overlay, SVG scribble underlines, sun disc in the hero: tactile
  editorial details

## Palette

| Token          | Hex       | Role                              |
| -------------- | --------- | --------------------------------- |
| Nocturne       | `#0B1026` | Dark canvas, pillars + CTA        |
| Nocturne Soft  | `#141A36` | Dark card hover / subtle surfaces |
| Paper          | `#F2ECDE` | Light canvas, main background     |
| Paper Warm     | `#ECE4D2` | Light card surfaces               |
| Ember          | `#E5633A` | Single accent, CTAs, highlights   |
| Ember Soft     | `#F08257` | Accent hover                      |
| Ink            | `#141827` | Body text on paper                |
| Mist           | `#B8B2A1` | Muted borders / subtitles         |

Light is the default, dark mode is an opposite of nocturne paired with paper
text. No gradients on white. No purple. No greyscale.

## Typography

- **Fraunces** variable serif, display, opsz 144, SOFT 30. Used for all
  headlines. Tight tracking, 0.88 line height.
- **Instrument Serif** italic, for emphasis swaps and pull quotes.
- **JetBrains Mono** for labels, numbers, navigation and chapter markers.

All three are Google Fonts, loaded via `next/font` so the build is fully
self hosted. No CDN dependency at runtime.

## Layout

12 column editorial grid with deliberate asymmetry:

1. **Hero** — sun disc on the right, headline broken over three lines, meta
   row at the top, three info columns at the bottom (pitch, date, guest count).
2. **Marquee** — motto ribbon crossing the page with a square separator between
   phrases. Paused on hover.
3. **Intro** — left column label, right column headline and two column body.
4. **Motto** — chapter 01 marker, oversized serif, italic + ember swaps,
   hand drawn SVG scribble under "us".
5. **Pillars** — dark section, three columns, hover state lifts the nocturne
   by one soft step. Chapter numbers in ember. 1px border via background
   bleed trick.
6. **About** — editorial left column, stats card on the right offset downward.
7. **Partners** — benefits grid with numbered cards, then an index list that
   renders partner names as large serif links with hover underline.
8. **CTA** — nocturne, centred, ember glow behind the headline.
9. **Footer** — colophon block, tight mono labels.

## Motion

- Hero headline reveals line by line with a slight overflow clip and easing.
- Sun disc scales in during the first seconds.
- Section headlines and paragraphs ease up on scroll with a small stagger.
- Cards enter with delayed y translate per index.
- Marquee runs at 45s full loop, paused on hover.
- All motion uses the Motion library for React. Easings lean cinematic:
  `[0.2, 0.8, 0.2, 1]`.

## Hard rules honoured

- **Nothing copied from Mannheim.** No Ubuntu or Montserrat, no card modules,
  no animated counters, no typewriter text, no illustration graphics.
- **Not the original Squarespace layout either.** Content is restructured
  into a narrative arc: arrive, hear the motto, read the three chapters,
  learn about the event, browse partners, convert.
- **No em dashes anywhere in content.** All copy rewritten.
- **Europe first hosting and assets.** Google Fonts served via next/font from
  the app itself, hosted on Hetzner Werkbank in Germany.

## What is intentionally not here

- No illustrations or stock photography in the MVP. The editorial system
  stands on typography and paper. Images can be layered in later without
  breaking the system.
- No DE translation yet. The source content on enactusberlin.de/oew is
  English, so the showcase stays English. next-intl can be added if needed.
- No stats counters on scroll. The numbers sit as editorial figures; scroll
  counting on four small numbers would feel gimmicky here.
