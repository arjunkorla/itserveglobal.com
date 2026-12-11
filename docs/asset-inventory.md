> **Historical record (v1 audit, 11 Dec 2026).** This document describes the live site and the v1 rebuild. The v2 redesign changed the layout and wording but not the facts; see `README.md`, `url-mapping.md`, `content-verification-report.md` and `qa-report.md` for the current state.

# Asset Inventory

All images were downloaded from the live site. Each one was re-saved as an optimised JPEG (q82, progressive) or PNG, plus a WebP (q78). The originals' pixel dimensions are kept; no image was upscaled or altered.

| Original path | Size (px) | Used on (live) | New path (`assets/images/…`) | Used on (redesign) |
|---|---|---|---|---|
| images/logo.png | 340×60 | Header (all) | brand/itserve-global-logo.png (unchanged bytes) | Header, footer, OG image |
| favicon.png | 16×16 | All | `/favicon.png` (unchanged) | All |
| images/main-slider/1.jpg | 1200×470 | Home slider | hero/hero-globe | Home hero |
| images/main-slider/7.jpg | 1200×470 | Home slider | slides/mobile-application-development | Mobile page feature image |
| images/main-slider/3.jpg | 1200×410 | Home slider | slides/outsourced-product-development | OPD page feature image |
| images/main-slider/5.jpg | 1200×470 | Home slider | slides/software-maintenance-services | Maintenance page feature image |
| images/main-slider/6.jpg | 1200×470 | Home slider | slides/reengineering-migration | Reengineering page feature image |
| images/main-slider/11.jpg | 1200×470 | Home slider | slides/software-qa-testing | QA page feature image |
| images/resource/image-1.png | 510×400 | Home "Welcome" | about/team-meeting | Home intro, About Us |
| images/practise-area/1.jpg | 360×180 | Home card | services/custom-software-development | Service cards |
| images/practise-area/2.jpg | 360×180 | Home card | services/mobile-application-development | Service cards |
| images/practise-area/8.jpg | 360×180 | Home card | services/outsourced-product-development | Service cards |
| images/practise-area/5.jpg | 360×180 | Home card | services/software-maintenance-services | Service cards |
| images/practise-area/6.jpg | 360×180 | Home card | services/reengineering-migration | Service cards |
| images/practise-area/10.jpg | 360×180 | Home card | services/software-qa-testing | Service cards |
| images/parallax/*.jpg (13 files) | 1200×250 | Inner page banners | banners/<page>.jpg/.webp | Inner page heroes |
| images/ceragon.jpg | 175×60 | Partners | partners/ceragon-networks | Partners |
| images/cte.jpg | 175×60 | Partners | partners/cambridge-technology-enterprises | Partners |
| images/ecentric.jpg | 175×60 | Partners | partners/ecentric-solutions | Partners |
| images/vupadhi.png | 175×60 | Partners | partners/vupadhi-techno-services (.png) | Partners |
| images/nsn.jpg | 175×60 | Partners | partners/nokia-siemens-networks | Partners |
| images/raminfo.jpg | 175×60 | Partners | partners/raminfo | Partners |
| images/clients/apts.jpg | 175×59 | Home, Clients | clients/apts | Home, Clients |
| images/clients/eSeva.jpg | 175×59 | Home, Clients | clients/eseva | Home, Clients |
| images/clients/MeeSeva-AndhraPradesh.jpg | 175×59 | Home, Clients | clients/meeseva-andhra-pradesh | Home, Clients |
| images/clients/MeeSeva-Telangana.jpg | 175×59 | Home, Clients | clients/meeseva-telangana | Home, Clients |
| images/clients/nisg.jpg | 175×59 | Home, Clients | clients/nisg | Home, Clients |
| images/resource/author-thumb-3.jpg | 90×90 | Testimonial avatar | **Not used** (placeholder testimonial) | — |

## Brand

| Token | Source | Value |
|---|---|---|
| Logo navy | Sampled from logo.png | ≈ `#12406F` |
| Logo red ("IT") | Sampled from logo.png | ≈ `#E3061A` |
| Site primary blue | Most-used colour in live `css/style.css` (92 uses) | `#05588A` |
| Live fonts | style.css | Roboto, Roboto Condensed, Open Sans, Montserrat |

## Third-party resources (redesign)

- **Google Fonts:** Manrope (headings) and Inter (body), loaded with `display=swap` and `preconnect`.
- **Icons:** inline SVG written for this project. There is no icon font or icon library.
- **Google Maps:** the original place embed on the Contact page. It loads only when the visitor clicks, to protect performance and privacy.
- No JavaScript libraries.

## Downloadable documents

None were found on the live site.

## Notes

- The logo is only available as a 340×60 raster. A vector (SVG) version would render sharper on high-density screens. **Please request it from the brand owner.**
- The banners are only 1200px wide. On large screens they appear under a dark overlay, so the upscaling does not show.
