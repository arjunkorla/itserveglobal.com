> **Historical record (v1 audit, 11 Dec 2026).** This document describes the live site and the v1 rebuild. The v2 redesign changed the layout and wording but not the facts; see `README.md`, `url-mapping.md`, `content-verification-report.md` and `qa-report.md` for the current state.

# Page Inventory

Every internal page found on http://www.itserveglobal.com/ (audited 11 Dec 2026). All returned HTTP 200.

| # | Legacy URL | Page H1 | Section | Banner image | Redesigned file |
|---|---|---|---|---|---|
| 1 | `/` and `/index.html` | (slider) / "What We Do" | Home | main-slider/1–11.jpg | `index.html` |
| 2 | `/about-us.html` | About Us | About Us › About ITSG | parallax/about-us.jpg | `about-us.html` |
| 3 | `/teamITSG.html` | Team ITSG | About Us › Team ITSG | parallax/team.jpg | `teamITSG.html` |
| 4 | `/careers.html` | Careers | About Us › Careers | parallax/career.jpg | `careers.html` |
| 5 | `/partners.html` | Partners | About Us › Partners | parallax/partners.jpg | `partners.html` |
| 6 | `/services.html` | Services | Services (footer link) | parallax/services.jpg | `services.html` |
| 7 | `/custom-software-development.html` | Custom Software Development | Services | parallax/custom-software-development.jpg | same |
| 8 | `/mobile-application-development.html` | Mobile Application Development | Services | parallax/MobileApplicationDevelopment.jpg | same |
| 9 | `/outsourced-product-development.html` | Outsourced Product Development | Services | parallax/OutsourcedProductDevelopment.jpg | same |
| 10 | `/software-maintenance-services.html` | Software Maintenance Services | Services | parallax/software-maintenance-services.jpg | same |
| 11 | `/reengineering-migration.html` | Reengineering and Migration | Services | parallax/services.jpg | same |
| 12 | `/software-qa-testing.html` | Software QA and Testing | Services | parallax/software-qa-testing.jpg | same |
| 13 | `/industry.html` | Industry | Industry | parallax/industry.jpg | `industry.html` |
| 14 | `/clients.html` | Clients | Clients | parallax/clients.jpg | `clients.html` |
| 15 | `/contact-us.php` | Contact Us | Contact Us | parallax/image-8.jpg | `contact-us.php` |

`/` and `/index.html` serve the same document, so they count as one page.

## Industry sections (within `industry.html`; no separate pages exist)

eGovernance · Automobiles · Healthcare · Infrastructure · Mining · Power Generation & Transmission

In the redesign each section gets an anchor: `industry.html#egovernance`, `#automobiles`, `#healthcare`, `#infrastructure`, `#mining`, `#power-generation-transmission`.

## New files (not on the live site)

| File | Purpose |
|---|---|
| `404.html` | Branded not-found page (wired in `.htaccess`) |
| `robots.txt` | Crawler rules and sitemap location |
| `sitemap.xml` | XML sitemap of all 15 pages |
| `.htaccess` | Error page, caching, compression, security headers, optional HTTPS/www redirects |

## Not found

No other internal pages were linked from any page: no blog, news, privacy policy, downloads or PDFs.
