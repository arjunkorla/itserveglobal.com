# Design system: "Signal"

The v2 identity pairs a deep **ink** navy and warm **paper** neutrals with one bright accent, **signal coral**, and a secondary **volt blue**. It is built for a software services company: editorial typography, blueprint grid textures and monospaced index labels ("01 — Services") suggest engineering precision without cliché stock imagery.

Source of truth: `src/css/01-base.css` (`:root`). Everything below is a token there.

## Colour

| Token | Hex | Use |
|---|---|---|
| `--ink-950` / `--ink-900` | #080C16 / #0C1222 | Dark sections, hero, primary buttons, text on coral |
| `--ink-800` / `--ink-700` | #141C30 / #222B42 | Cards and panels on dark |
| `--paper` / `--paper-2` | #F5F3EE / #ECE8DF | Page background / alternate sections |
| `--line` | #D9D4C8 | Rules and borders on paper |
| `--text` / `--text-2` / `--muted` | #1A2133 / #4A5266 / #5E6577 | Body text on paper |
| `--on-dark` / `--on-dark-2` | #F5F3EE / #A9B0C2 | Text on ink |
| `--signal` | #FF5C39 | CTA backgrounds (**with ink text**), dots, rules, icons on dark |
| `--signal-ink` | #B83216 | Coral **text** on paper |
| `--signal-soft` | #FF7A5C | Coral text on ink |
| `--volt-ink` / `--volt` | #2F4BD8 / #8FA6FF | Links and focus rings on paper / on ink |

Industry accents (Industry page only): eGovernance coral, Automobiles volt, Healthcare #5FD3B0, Infrastructure #F2C14E, Mining #D9A27A, Power #B9A3FF. Each has a darker `--accent-ink` for text.

### Verified contrast (WCAG 2.2)

| Pair | Ratio |
|---|---|
| Ink #0C1222 on Signal #FF5C39 (CTA buttons) | 6.08:1 ✅ |
| White on Signal | 3.07:1 ❌, **never use** (this is why CTAs use ink text) |
| Signal-ink #B83216 on paper | 5.40:1 ✅ |
| Volt-ink #2F4BD8 on paper (links) | 6.07:1 ✅ |
| Volt #8FA6FF on ink | 8.06:1 ✅ |
| On-dark-2 #A9B0C2 on ink | 8.60:1 ✅ |
| Text-2 #4A5266 on paper | 7.04:1 ✅ |
| Muted #5E6577 on paper / paper-2 | 5.25 / 4.77:1 ✅ |
| Signal-soft #FF7A5C on ink | 7.28:1 ✅ |
| Statement "dim" text #6B7181 on paper (large text) | ≈4.6:1 ✅ |

Lighthouse/axe report no contrast failures on any page.

## Typography

Fonts are self-hosted variable WOFF2 files (Latin subset; SIL OFL 1.1; licences in `assets/fonts/`). Metric-adjusted local fallbacks limit layout shift.

| Role | Family | Weights | Notes |
|---|---|---|---|
| Display / headings / buttons | Space Grotesk | 500–700 | Tight tracking (−0.025 to −0.045em), `text-wrap: balance` |
| Body | Inter | 400–600 | 16px base, line-height 1.65, `text-wrap: pretty` |
| Labels, indices, data | JetBrains Mono | 500 | Uppercase, +0.08em tracking, 12px |

Fluid scale: `--fs-sm` 14px · `--fs-md` 16px · `--fs-lg` 17→20 · `--fs-xl` 20→26 · `--fs-2xl` 26→40 · `--fs-3xl` 34→64 · `--fs-4xl` 40→92 (via `clamp()`).

## Layout and space

- Container 1320px plus a fluid gutter (`clamp(1.25rem, 4vw, 3rem)`).
- Section rhythm `--section` 72→144px; `.section--tight` 56→96px.
- Radii 6 / 14 / 22px. Header height 72px (sticky, translucent paper with blur).
- Grids collapse at 1024 / 860 / 640px. Every grid track uses `minmax(0, 1fr)` so long words or scroll strips never widen the page.

## Components (where to find them)

| Component | Class | File |
|---|---|---|
| Buttons (signal, ink, ghost, ghost-light, light) | `.btn--*` | 01-base |
| Index label "● 01 — Services" | `.label` | 01-base |
| Media frame + tone/duotone overlays (unifies mixed-source photos) | `.media`, `.media--tone`, `.media--duo` | 01-base |
| Header, mega menus, mobile drawer, breadcrumbs, footer | `.site-header`, `.mega`, `.drawer`, `.crumbs`, `.site-footer` | 02-chrome |
| Home hero slider (auto-advance, pause, progress) | `.hero`, `.slider` | 03-components |
| Service explorer (ARIA tabs) | `.explorer`, `.panel` | 03-components |
| Lifecycle timeline, phase map | `.lifecycle`, `.phases` | 03-components |
| Scroll-snap carousel, industry cards | `.carousel`, `.ind-card` | 03-components |
| Cards, features, facts strip, checklist, CTA band, pull quote | `.card`, `.features`, `.facts`, `.checklist`, `.cta-band`, `.pull` | 03-components |
| Page heroes: split, dark, typographic | `.page-hero`, `--dark`, `--type` | 03-components |
| Service-specific layouts | `.symptoms` + `.bento` (Custom), `.platforms` + `.duo` (Mobile), `.spectrum` + `.methods` (OPD), `.console` (Maintenance), `.migrate` (Reengineering), `.pipeline` (QA) | 04-pages |
| Industry index + toned sections | `.ind-layout`, `.ind`, `data-tone` | 04-pages |
| Contact form, alerts, map facade | `.form-card`, `.field`, `.alert`, `.map` | 04-pages |

## Iconography

A set of 59 original 24×24 line icons (`src/lib/icons.mjs`), stroke 1.6, round caps. They are rendered inline with `aria-hidden="true"`. No third-party icon library is used.

## Imagery

- Royalty-free CC0 / Public Domain photography only (see `image-sources-and-licenses.md`). No people's faces, no brand logos, nothing presented as ITSG premises or staff.
- Sources are about 960–1024px wide, so photos are always used **framed** (split heroes, cards, panels, carousel tiles), never as full-bleed backgrounds, and always cropped to 16:9 and served as AVIF → WebP → JPEG with `srcset`/`sizes`.
- A subtle blue-to-coral multiply tone (`.media--tone`) makes images from different photographers read as one set.
- The ITSG logo PNG has navy lettering, so it only appears on paper (header and footer are always light).

## Motion

- Scroll reveal: fade/rise with an 800ms ease-out and a staggered `--d` delay. Content is visible by default; it is hidden only once JS confirms IntersectionObserver support and motion is allowed.
- Hero: staggered entrance; slow Ken-Burns zoom on the active slide; a progress bar animated with `transform: scaleX` (compositor only).
- Marquee (pauses on hover), card lifts, link underline draw, mega-menu fade.
- Cross-document **View Transitions** (`@view-transition`) for smooth page-to-page navigation in supporting browsers.
- `prefers-reduced-motion: reduce` disables all animation, transitions, the marquee, smooth scrolling and view transitions. The hero slider **starts paused**.

## Accessibility patterns

- Skip link; one `<h1>` per page; no heading-level skips; landmarks (`header`, `nav` ×2 labelled, `main`, `footer`).
- Mega menus: disclosure buttons with `aria-expanded`/`aria-controls`; Arrow keys, Escape (returns focus) and outside click/focus close. With no JS, they open on hover and `:focus-within`.
- Mobile drawer: `inert` background, focus containment, Escape, accordions. With no JS it becomes an in-flow menu.
- Slider: tabs with Arrow/Home/End, a pause button (`aria-pressed`, WCAG 2.2.2), pause on hover and focus, inactive slides `inert`.
- Tabs: full ARIA tabs pattern; without JS, all panels are shown.
- Form: visible labels, `aria-describedby` errors, `aria-invalid`, an error summary with `role="alert"`, focus moved to the first invalid field.
- Focus ring 3px: volt-ink on paper, volt on ink, ink on coral. Targets are at least 44px.
