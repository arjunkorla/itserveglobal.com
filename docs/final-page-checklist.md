# Final page checklist (v2 redesign)

Checked 11 Dec 2026 against the production build in `dist/`. Results in detail: `qa-report.md`.

Legend: ✅ pass · — not applicable

Every page also passes the following checks:

- exactly one H1 and no heading skips
- unique `<title>` and meta description
- canonical URL, Open Graph and Twitter tags
- JSON-LD `@graph` (Organization, WebSite, WebPage, plus BreadcrumbList on inner pages)
- no overflow at 1920 / 1440 / 1280 / 1024 / 768 / 390 / 320 px
- alt text on all images; no console or CSP errors
- skip link, keyboard navigation and visible focus
- works without JS and with reduced motion.

| # | Page (URL) | Distinctive layout | Breadcrumbs | Extra schema | Lighthouse mobile (Perf / A11y / BP / SEO) |
|---|---|---|---|---|---|
| 1 | Home (`index.html`) | Hero slider, marquee, statement, service explorer, lifecycle, industries carousel, public-sector spotlight | — | — | 95 / 100 / 100 / 100 |
| 2 | About ITSG (`about-us.html`) | Split hero, facts strip, pull quote, two-column story | ✅ | — | 100 / 100 / 100 / 100 |
| 3 | Team ITSG (`teamITSG.html`) | Typographic hero, "at a glance" cards | ✅ | — | 99 / 100 / 100 / 100 |
| 4 | Careers (`careers.html`) | Split hero, value cards, CTA band | ✅ | — | 99 / 100 / 100 / 100 |
| 5 | Partners (`partners.html`) | Monogram partner grid with focus labels | ✅ | — | 99 / 100 / 100 / 100 |
| 6 | Services (`services.html`) | Dark hero, numbered service index, phases | ✅ | — | 98 / 100 / 100 / 100 |
| 7 | Custom Software Development | Symptoms list + advantages bento | ✅ | Service | 98 / 100 / 100 / 100 |
| 8 | Mobile Application Development | Platform trio + duo feature layout | ✅ | Service | 99 / 100 / 100 / 100 |
| 9 | Outsourced Product Development | ISV spectrum + methodologies | ✅ | Service | 99 / 100 / 100 / 100 |
| 10 | Software Maintenance Services | Service-desk "console" | ✅ | Service | 98 / 100 / 100 / 100 |
| 11 | Reengineering and Migration | Migration diagram (legacy → cloud/mobile/web) | ✅ | Service | 98 / 100 / 100 / 100 |
| 12 | Software QA and Testing | Four-stage pipeline | ✅ | Service | 97 / 100 / 100 / 100 |
| 13 | Industry (`industry.html`) | Sticky index + scrollspy, six toned sections | ✅ | — | 98 / 100 / 100 / 100 |
| 14 | Clients (`clients.html`) | Typographic client register | ✅ | — | 100 / 100 / 100 / 100 |
| 15 | Contact Us (`contact-us.php`) | Form card, contact details, click-to-load map | ✅ | ContactPage | 97 / 100* / 100 / 100 |
| 16 | Credits (`credits.html`, new) | Image licence table | ✅ | — | 96 / 100 / 100 / 100 |
| 17 | 404 (`404.html`) | Dark "not found" with links to key pages | — | `noindex` | — |

\* 96 when measured before the footer-watermark contrast fix, which was the only failing audit; see `qa-report.md` §7.

## Site-wide

- [x] Header with three mega menus (Services, Industries, Company) and the Clients link; "Contact us" CTA
- [x] Mobile drawer with accordions
- [x] Footer: company description, contact details, all page links, credits link, © line
- [x] All legacy URLs preserved or 301-redirected (`url-mapping.md`)
- [x] `sitemap.xml` (16 URLs), `robots.txt`
- [x] Security headers and CSP; HTTPS redirect left commented out (no valid certificate)
- [x] Content: no fabricated facts; open items are listed in `content-verification-report.md` §1
- [x] Images: all CC0/public domain, local, AVIF/WebP/JPEG, recorded in `image-sources-and-licenses.md`
