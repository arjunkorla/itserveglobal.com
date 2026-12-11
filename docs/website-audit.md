> **Historical record (v1 audit, 11 Dec 2026).** This document describes the live site and the v1 rebuild. The v2 redesign changed the layout and wording but not the facts; see `README.md`, `url-mapping.md`, `content-verification-report.md` and `qa-report.md` for the current state.

# IT Serve Global – Live Website Audit

**Audited site:** http://www.itserveglobal.com/
**Audit date:** 11 December 2026
**Method:** Every page was downloaded over HTTP. All `href`/`src` references on every page were extracted and followed until no new internal URL was found. Navigation markup was compared across all pages. The site's assets were downloaded and inspected.

## 1. Summary

| Item | Finding |
|---|---|
| Internal pages discovered | **14** (13 `.html` + 1 `.php`); all return HTTP 200 |
| Inaccessible internal pages | None discovered |
| Navigation variants | **1**: identical main menu on every page |
| Distinct footer variants | 1 |
| Industry sub-pages | None: all six industries are sections of `industry.html` |
| `robots.txt` | **Missing** (404) |
| `sitemap.xml` | **Missing** (404) |
| HTTPS | **Broken.** The certificate is self-signed (`CN=itserveglobal.com`, issuer = itself) and **expired on 22 Dec 2018**, so browsers show a security warning. HTTP works. |
| Technology | Static HTML from a Dreamweaver template, Bootstrap 3, jQuery, Revolution Slider, Owl Carousel, WOW.js. The contact page is PHP. |
| Character encoding | Mixed. The page declares both `utf-8` and `iso-8859-1`, so text shows mojibake (`worldâ€™s`, `clientï¿½s`, `Vendorâ€™s`). |
| Viewport | `user-scalable=0, maximum-scale=1.0` blocks pinch-zoom (an accessibility failure) |

## 2. Page-level findings

| Page | Title tag | Meta description | Notes |
|---|---|---|---|
| index.html | eGovernance / Custom App Dev / O&M | Generic ("tech-startup…") | Slider captions and "read more" links are mismatched (see §4) |
| about-us.html | "IT Serve Global Pvt. Ltd." | none | 4 paragraphs hidden in an HTML comment (not published) |
| teamITSG.html | generic | none | 2 paragraphs, no people profiles |
| careers.html | generic | none | 1 paragraph, no openings or application route |
| partners.html | generic | none | Layout uses a table; images have no alt text |
| services.html | generic | none | Not in the main menu; linked from the footer only |
| 6 × service pages | Duplicate of homepage title | Duplicate of homepage | Breadcrumb links to `#` |
| industry.html | generic | none | 6 industry sections |
| clients.html | generic | none | Logo strip only, no text |
| contact-us.php | generic | none | Form POSTs to itself. The server-side handler was not visible. Google Maps embed present. |

All pages share one `<h1>`, the page title in the banner. Only the homepage uses an `<h1>`, for "What We Do".

## 3. Global header/footer findings

- **Top bar:** phone `+91 40-39999700` (wrapped in `href="#"`, not clickable) and `info@itserveglobal.com` (a `mailto:` link).
- **Social icons:** Facebook, Twitter and Google+ in the header, plus Facebook, LinkedIn, Twitter and Google+ in the footer. **All link to `#`**; no real profile URLs exist. Google+ no longer exists.
- **Search box:** the form posts to `index.html`. **It is not functional.**
- **Footer:** About Us text, "Other Links", "Our Services", Contact block, "ISO 27001:2013 Certified Company", and "© IT Serve Global | All rights reserved."
- **Footer email/phone** link to `#`.

## 4. Content quality issues found on the live site

1. **Homepage slider:** the captions repeat "Turning tough problems into brilliant software" for 4 of 6 services. The Outsourced Product Development caption reads "Guiding you maintain the software of your dreams". "read more" links point to the wrong services, for example the Mobile slide links to Software Maintenance.
2. **Homepage service cards:** the excerpts are cut off mid-sentence. The Reengineering and Migration card shows Software Maintenance text.
3. **"What We Do" accordion:** the "e-Governence Implementation" panel (misspelled) contains the Custom Software Development text word for word.
4. **Testimonial:** one testimonial attributed to "Smith, Business Man" with a stock avatar. It looks like **leftover template placeholder content**.
5. **Hidden content:** `about-us.html` and `services.html` contain commented-out paragraphs about MeeSeva O&M, A2Z Procure, eProcurement and vision statements. These are not visible to visitors.
6. **Unverifiable claims on live pages:** "award-winning innovations" (Mobile), "award-winning integrated applications" (Industry/Automobiles), "fortune 500" clients (Team ITSG), "ISO 27001:2013 Certified Company" (footer). These are listed in `content-verification-report.md` for business review.
7. Contact emails differ: **info@** in the header and footer, **support@** on the Contact page. Both are preserved.

## 5. Decisions taken in the redesign (all reversible)

| Issue | Decision |
|---|---|
| Legacy URLs | **Kept exactly** (flat root URLs, including `contact-us.php` and `teamITSG.html`), so no redirects are needed for live pages |
| Social links to `#` | Removed: no destination exists. Re-add when real profile URLs are supplied. |
| Non-functional search | Removed |
| Placeholder testimonial | **Not published**; flagged for review |
| Hidden (commented-out) content | Not published, as it was not live; listed for review |
| Mismatched slider captions/links | The hero uses the original headline and intro text. Each service links to its correct page. |
| Truncated homepage excerpts | Replaced with each service's own summary from `services.html` (original text) |
| Unverified claims | Preserved where they are on live pages; flagged for verification |
| HTTPS | Canonical URLs use `https://`. The HTTPS redirect in `.htaccess` is **commented out until a valid certificate is installed**. |

## 6. Inaccessible / unavailable items

- `robots.txt` and `sitemap.xml`: 404 on the live site (new ones created).
- The contact form's server-side processing code cannot be seen over HTTP. A new handler was written (see `contact-us.php`). **The recipient address must be confirmed.**
- External client links: `http://164.100.132.157/` (MeeSeva Telangana) is a bare IP address and `http://esevaonline.ap.gov.in/` may be retired. They are preserved and flagged.
