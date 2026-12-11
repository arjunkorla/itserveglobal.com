# QA report (v2 redesign)

Tested on 11 Dec 2026: Windows 11, Chrome (headless, via the DevTools Protocol), XAMPP Apache 2.4 + PHP 8.2 serving `dist/`. Lighthouse 12.8 was also run against a local gzip server that mirrors the production `.htaccess` compression and cache rules (XAMPP ships with `mod_deflate` and `mod_expires` disabled; cPanel hosts normally enable them).

## 1. Summary

| Area | Result |
|---|---|
| Pages | 17 (15 live URLs + new `credits.html` + `404.html`) |
| Layout matrix | 17 pages × 7 widths (1920, 1440, 1280, 1024, 768, 390, 320) = **119 renders, 0 issues** |
| Interaction tests | **40/40 pass** (desktop, mobile, keyboard, reduced motion, no-JS) |
| Contact form (server) | CSRF, honeypot, time trap, validation, escaping and PRG all verified with curl |
| Lighthouse mobile (gzip server) | Performance **95–100**, Accessibility **100**, Best Practices **100**, SEO **100** on all 16 static pages |
| Lighthouse desktop | 100 / 100 / 100 / 100 (home, industry, services) |
| JS errors / CSP violations / failed requests | 0 |
| Payload | CSS 70.8 KB (13.3 KB gzip), JS 13.2 KB (3.7 KB gzip), fonts 90 KB (3 variable WOFF2), images AVIF-first with responsive `srcset` |

## 2. Automated layout checks (per page, per width)

Each of the 119 renders was checked for:

- horizontal overflow, including text elements clipped by an `overflow: clip` parent (this check was added after it caught an Industry-page bug, see §6)
- broken images
- console errors and uncaught exceptions
- HTTP responses ≥ 400
- exactly one `<h1>`
- heading-level skips
- `<img>` without `alt`
- links without an accessible name.

**Final run: all 119 OK.**

## 3. Interaction tests (`interact2` suite): 40/40 pass

- **Mega menus (1440px):**
  - ArrowDown opens the menu and focuses the first link; Arrow keys move within the panel.
  - Escape closes the panel and returns focus to the trigger.
  - Opening one menu closes the others; an outside click closes the menu.
- **Hero slider:**
  - Inactive slides are `inert`; tab clicks and ArrowRight work, with wrap-around.
  - Pause sets `aria-pressed="true"` and the label "Play slideshow"; the slide does not change for 7.6 s while paused.
  - The slider auto-advances when playing.
- **Service explorer:** only one panel is visible; ArrowDown and End select tabs correctly.
- **Carousel:** "previous" is disabled at the start; "next" scrolls.
- **Header and back-to-top:** the header stays sticky and gains a scrolled state; the back-to-top button appears after scrolling and returns to the top.
- **Industry scrollspy:** `#mining` activates the matching index link.
- **Contact form:**
  - No error banners show on load.
  - An empty submit shows 3 field errors and the summary, and moves focus to Name.
  - An invalid email is flagged with a message.
  - The map iframe is injected only on click.
- **Mobile (390px):**
  - The drawer is closed and `inert`; the toggle opens it, makes `main` inert and changes the label to "Close".
  - The Services accordion expands; Escape closes the drawer and restores focus.
- **Reduced motion:** the slider starts paused; no reveal hiding; the marquee is static.
- **No JavaScript:**
  - Mobile: the drawer becomes an in-flow menu (more than 20 links reachable).
  - Desktop: all 6 explorer panels are visible; all reveal content is visible.
- No uncaught exceptions or console errors in any test.

## 4. Contact form: server-side tests (curl against `dist/contact-us.php`)

| Test | Expected | Result |
|---|---|---|
| Honeypot `website` filled | Silent 303 → `?status=sent` | ✅ |
| Submitted under 3 s after render (`ts`) | Silent 303 → `?status=sent` | ✅ |
| Wrong CSRF token | 200, "Your session expired…" alert | ✅ |
| Invalid email + short message | 200, 2 field errors, `aria-invalid="true"` ×2, values re-filled | ✅ |
| `<script>` in the name field | Echoed escaped (`&lt;script&gt;…`) | ✅ |
| CR/LF + `Bcc:` in the name | Stripped by `itsg_clean_line`; the name appears only in a base64-encoded subject | ✅ |
| Valid submission | 303 PRG → `?status=sent` or `?status=error` | ✅ `error` locally: **XAMPP has no mail server**. Must be verified on the live host. |
| `?status=<script>` | Not reflected | ✅ |
| `php -l` | No syntax errors | ✅ |

## 5. Apache / `.htaccess` (XAMPP)

| Check | Result |
|---|---|
| `/contact.html`, `/contact-us.html`, `/about.html`, `/software-maintenance.html`, `/industries.html`, `/index.php` | 301 to the correct targets ✅ |
| `/teamitsg.html` → `/teamITSG.html` | Returns 200 on Windows, which normalises filename case before mod_rewrite. On Linux/cPanel the case-sensitive rule redirects as intended. ℹ️ |
| Unknown URL | 404, served by `404.html` with `<base>` so its links work from any depth ✅ |
| `/.htaccess` | 403 ✅ |
| Security headers (CSP, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy) | Present ✅; CSP produced no violations on any page |
| HTTPS redirect / HSTS | **Intentionally commented out** (invalid certificate on the live host) |
| Repository-root guard | `src/`, `docs/`, `backups/`, `build.mjs`, `README.md` → 403 ✅ |

## 6. Issues found and fixed during QA

| Issue | Fix |
|---|---|
| A decorative glow in the "Public sector" section overflowed the page | Sections clip overflow (`overflow: clip`, which keeps `position: sticky` working) |
| Images didn't fill their frames (the `<picture>` had no height) | `.media picture { position: absolute; inset: 0 }` |
| Section labels lost their coral colour inside `.head` (specificity) | `:not(.label)` on generic paragraph rules |
| On dark page heroes, the breadcrumb's current item was near-invisible and the coral label was below AA | Dark-context rules for `.page-hero--dark`, `.hero` and `.nf` |
| Careers photo showed a laptop brand logo | Replaced with a different CC0 photo with no branding |
| Industry page on mobile was wider than the screen (the scroll-strip index's min-content width stretched the grid) | `minmax(0, 1fr)` tracks plus `min-width: 0`. The QA script gained a "clipped text" check, which then found 3 similar cases (explorer panel, Careers CTA at 320px, OPD tiles at 320px), all fixed |
| Empty error-summary box visible on the contact page (`display: grid` overrode `[hidden]`) | Global `[hidden] { display: none !important }` |
| The JS error summary was never shown (looked up inside the form, but sits beside it) | Looked up in the form's container |
| Maintenance "console" titles were dark on dark | The console uses the dark context |
| Bento, partner and industry grids left orphan gaps or numbered markers | Spans adjusted; list markers removed |
| Footer showed "Ltd.." | Fixed |
| Lighthouse: 148 ms of forced reflow; the progress bar animated `width`; a large `blur()` filter | Initial reads deferred to `requestAnimationFrame`; progress uses `transform: scaleX`; the blur was removed (gradients are already soft). Home TBT on mobile went from 390 to 240 ms |
| Lighthouse contrast: the decorative "ITSG" footer watermark | Rendered as a CSS pseudo-element (purely decorative) |
| No navigation without JavaScript | No-JS fallbacks for the mega menus and the drawer |

## 7. Lighthouse (mobile, simulated slow 4G + 4× CPU; production-like gzip server)

| Page | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home | 95 | 100 | 100 | 100 | 2.0 s | 0 | 240 ms |
| About ITSG | 100 | 100 | 100 | 100 | 1.7 s | 0 | 60 ms |
| Team ITSG | 99 | 100 | 100 | 100 | 1.8 s | 0 | 110 ms |
| Careers | 99 | 100 | 100 | 100 | 1.8 s | 0 | 120 ms |
| Partners | 99 | 100 | 100 | 100 | 1.7 s | 0 | 130 ms |
| Services | 98 | 100 | 100 | 100 | 2.0 s | 0 | 130 ms |
| Custom Software | 98 | 100 | 100 | 100 | 2.0 s | 0 | 120 ms |
| Mobile Apps | 99 | 100 | 100 | 100 | 1.8 s | 0 | 120 ms |
| Outsourced Product Dev | 99 | 100 | 100 | 100 | 1.8 s | 0 | 120 ms |
| Software Maintenance | 98 | 100 | 100 | 100 | 2.1 s | 0 | 130 ms |
| Reengineering & Migration | 98 | 100 | 100 | 100 | 2.0 s | 0 | 140 ms |
| Software QA & Testing | 97 | 100 | 100 | 100 | 2.0 s | 0 | 150 ms |
| Industry | 98 | 100 | 100 | 100 | 2.2 s | 0 | 110 ms |
| Clients | 100 | 100 | 100 | 100 | 1.7 s | 0 | 40 ms |
| Credits | 96 | 100 | 100 | 100 | 2.3 s | 0 | 150 ms |
| Contact Us (PHP; via XAMPP, **uncompressed**) | 97 | 96* | 100 | 100 | 2.4 s | 0 | 120 ms |

\* Measured before the footer-watermark contrast fix. That was the only failing audit, so it is now resolved on every page.

Through XAMPP **without** compression, Home scored 84 and Industry 89, before the reflow fixes. **Enable `mod_deflate` and `mod_expires` on the production host** (the `.htaccess` already configures them) to get the scores above.

## 8. SEO checklist (all pages)

- Unique `<title>` and meta description; canonical URL; Open Graph and Twitter card with an image.
- JSON-LD `@graph`: Organization (address, phone, email, contact points), WebSite, WebPage (ContactPage on contact), BreadcrumbList, and Service on the six service pages.
- Visible breadcrumbs on every inner page.
- `sitemap.xml` (16 URLs; 404 excluded) and `robots.txt` pointing to it.
- `lang="en-IN"`; 404 is `noindex`; semantic headings; descriptive link text; image `alt` text from the manifest.

## 9. Accessibility (WCAG 2.2 AA) checklist

- **Structure:** skip link, landmarks, one H1, no heading skips.
- **Contrast:** verified (see `design-system.md`).
- **Focus:** visible on every surface; touch and click targets ≥ 44px.
- **Keyboard:** all menus, the slider, tabs and the carousel are operable.
- **Moving content:** the slider has pause, stops on hover and focus, and starts paused with reduced motion; the marquee pauses on hover and is static with reduced motion.
- **Forms:** labelled, errors linked with `aria-describedby`, alert summary, focus management, no CAPTCHA.
- **Third-party content:** the map loads only on request, and the iframe has a title.
- **Robustness:** works without JavaScript and with reduced motion.
- **Language:** `lang` set; new-tab links announce "(opens in a new tab)".

## 10. Known limitations

1. **Photo resolution.** The CC0 sources available without an account are about 960–1024px wide. Layouts frame photos at sizes these files cover (never full-bleed, never upscaled). On very large high-DPI screens, framed images can look slightly soft. `image-sources-and-licenses.md` links every source page so higher-resolution originals can be swapped in. Commissioned photography of ITSG's own team and office would be the best upgrade.
2. **Mail delivery** cannot be tested locally. Send a test from the live host after upload.
3. Cross-document View Transitions work in Chromium-based browsers; other browsers navigate normally.
4. Testing used Chrome only. The CSS uses widely supported features (grid, `clamp`, `aspect-ratio`, `:focus-visible`, `inert`) with graceful fallbacks; a manual check in Safari and Firefox is recommended before launch.
