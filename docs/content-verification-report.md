# Content verification report (v2 redesign)

All v2 copy was rewritten for a new information architecture. Every **fact** still comes from the live site (audited 11 Dec 2026; the v1 extraction is kept in `content-inventory.md`). The redesign changes wording, order and emphasis, never the facts. This report lists:

1. what needs a business decision before launch
2. which claims were removed or softened
3. what was deliberately not published
4. page by page, where each block of copy comes from.

Legend: ✅ fact preserved · ✏️ rewritten, same meaning · ➕ new structural/UI text (headings, labels, CTAs, descriptions of a process) · ⚠️ needs confirmation · ⛔ removed / not published

## 1. Decisions needed from IT Serve Global ⚠️

| # | Item | Where | Status in v2 | Action needed |
|---|---|---|---|---|
| 1 | **"ISO 27001:2013 Certified Company"** | Live: footer, homepage, "Why" | **Hidden** (`CLAIMS.isoCertification = false`). ISO/IEC 27001:2013 was withdrawn; certificates had to transition to 27001:2022 by 31 Oct 2025. | Provide the current certificate (body, number, scope, expiry). Then set the flag to `true`, adjust `isoLabel` and rebuild. |
| 2 | **Contact-form recipient** | `src/contact-prelude.php` | `info@itserveglobal.com`, sending from `no-reply@itserveglobal.com` | Confirm both mailboxes and SPF for the sender. Send a live test after upload. |
| 3 | **HTTPS / canonical host** | `SITE.url` | `https://www.itserveglobal.com/`; redirect commented out | Install a valid certificate, or switch `SITE.url` to `http://` before launch (see README). |
| 4 | "Over a decade of experience" | Home hero meta, statement, About facts, "Why" | Kept (it is on the live site) | Confirm it is still accurate. Is a founding year available? It would allow a precise figure. |
| 5 | Client list and links | Clients, Home spotlight | 5 clients exactly as live | `http://164.100.132.157/` is a bare IP; `esevaonline.ap.gov.in` may be retired. Confirm the clients and current URLs. |
| 6 | Partner list | Partners | 6 partners exactly as live; monogram tiles instead of logos | Confirm the relationships are current. "Nokia Siemens Networks" has been Nokia Networks since 2013. |
| 7 | "Mission-critical software applications for … government and public-sector organisations in India" | Maintenance | Softened from the live "some of India's most successful governments and organisations" | Confirm the softened wording. |
| 8 | eGovernance focus wording ("eGovernance focus", "eGovernance at our core") | Home | Derived from the live "one of the core competences of our company" | None, unless you prefer other wording. |
| 9 | Hidden credentials in the live HTML comments (MeeSeva O&M partner; client list incl. APTS, ITE&C Dept., ESD; A2Z Procure eProcurement; lead partner for AP & Telangana eProcurement; SAS/ASP model) | Live `about-us.html` and `services.html` source comments | **Not published.** The brief forbids publishing hidden content as credentials. | If these are true and current, confirm them in writing and we will add them. They are strong public-sector credentials. |
| 10 | Social media | — | None shown (all live icons linked to `#`) | Provide real profile URLs to add. |
| 11 | Testimonials | — | None (the live "Smith, Business Man" quote is template placeholder content) | Provide a real, attributable testimonial with the client's permission. |

## 2. Claims removed or softened ⛔/✏️

| Live wording | Page | v2 |
|---|---|---|
| "our award-winning innovations" | Mobile | ⛔ Removed. No award is named anywhere. |
| "With award-winning integrated applications" | Industry › Automobiles | ⛔ Removed |
| "clients … from SME's to Fortune 500 companies" | Team ITSG | ✏️ "from small and medium enterprises to new-generation technology companies" (Fortune 500 removed: no such client is listed) |
| "ITSG is a leading enterprise mobile application development platform" | Mobile, Services | ✏️ "An experienced, skilled team for designing, building and deploying cross-platform enterprise mobile apps". ITSG is a services company, not a platform; the superlative is unsupported. |
| "we are the best choice" | Industry › Infrastructure | ⛔ Removed ("our team can help") |
| "Our clients are highly satisfied" | Mobile | ⛔ Removed (unverifiable) |
| "We have earned a trustworthy name in the OPD arena, both domestically and internationally" | OPD | ⛔ Removed. Kept the verifiable process statements (accelerators, validated techniques, best practices, aimed at cost and time-to-market benefits). |
| "we will reach an elite position among companies in India as well as abroad" | OPD | ✏️ "is how we aim to earn a leading position in India and abroad" (an aspiration, phrased as one) |
| "healthy global presence", "expansive product range", "global professional services organisation" | About | ⛔ "healthy global presence" and "expansive product range" removed; ✏️ "a professional services organisation" |
| "IT Serve Global is a leader in providing software solutions" | Home | ✏️ Not used as a claim; the hero describes what ITSG does instead. |
| "for some of India's most successful governments" | Maintenance | ✏️ See ⚠️7 |

## 3. Not published ⛔

- The placeholder testimonial ("Smith, Business Man", stock avatar).
- All HTML-commented content from the live site (see ⚠️9).
- The live search box (non-functional) and social icons linking to `#`.
- Third-party logos (clients and partners). v2 uses typographic treatment instead, which avoids using marks without permission. The live site showed logos; restore them if ITSG holds permission.
- Photographs of ITSG premises or people: none exist in the brief's materials, and **no stock photo is presented as ITSG's office, staff, clients or projects**. The credits page states this explicitly.

## 4. Page-by-page sources

| Page | Copy and sources |
|---|---|
| **Home** | Hero H1 "We build, run and modernise business-critical software" ➕ (summarises the six live services). The lede lists live services plus "24x7 application tracking" (Maintenance) ✅. Hero meta ✅ (decade / eGovernance / 24x7). Slides: Build / Run / Modernise ✏️ from the six service pages. Statement ✏️ from the live welcome text and About ¶1. Explorer: the six service summaries ✏️; each bullet maps to a sentence on that service's page ✅. Lifecycle: the 7 steps are the live process list ✅; one-line step descriptions ➕ (generic descriptions of each step, no capability claims). Industries carousel ✅. Public-sector spotlight ✏️ (Industry eGovernance + live client list). "Why": live points ✅ (ISO hidden ⚠️1). "What we do" (3) ✅ ✏️. Team and careers ✏️. |
| **About ITSG** | Hero lede ✅ (About ¶1). "What we build" ✅ ✏️ (About ¶2, incl. the list of professionals). Facts strip: "Over a decade" ✅⚠️4; "Six service lines" / "Six industries" are **counts of items on the site**, not statistics; "24x7" ✅. Industries ✅. Commitment ✏️ (About ¶3). "More than a software company" ✏️ plus the services list ✅. |
| **Team ITSG** | Both live paragraphs ✏️. Four "at a glance" cards restate them ✅. No people, names, headcounts or roles invented. |
| **Careers** | Live paragraph ✏️ split into the hero and 4 cards. CTA "Want to be one of our next employees?" ✅ (live) with the existing info@ address ✅. No job openings, benefits or perks invented. |
| **Partners** | 6 partners with descriptions ✏️ (lightly edited); focus labels ➕ derived from each description. |
| **Services** | Live intro ✏️; 6 service rows ✏️ from the live services page; "What we do" (3) ✅; methodologies ✅ (OPD). |
| **Custom Software** | H1 "Turning tough problems into brilliant software" ✅ (live slider/lead). 7 signs ✅ ✏️. Critical-questions callout ✅. 7 advantages ✅ ✏️. Process ✅. |
| **Mobile Apps** | "Empowering businesses to go mobile" ✅. Context, productivity and engagement paragraphs ✏️. Platforms iOS/Android/Windows ✅; the one-line platform captions are ➕ and neutral. Claims removed (§2). |
| **Outsourced Product Development** | OPD definition ✅. ISVs of every size ✅ (start-up / mid-size / established); the one-line spectrum captions ➕ are illustrative. Safeguards = the live "concurrent risk management, quality inspection and product composition" ✅. Methodologies ✅. |
| **Software Maintenance** | Intro ✅. Universal delivery model ✅. 3 key services ✅ with tags taken from their own text. Closing line ⚠️7. The "service desk · 24x7" console is a visual device; it shows no fabricated metrics or statuses. |
| **Reengineering & Migration** | Intro ✅. Platforms cloud/mobile/web ✅. Verticals ✅. Work-for-hire ✅. 7 advantages ✅ ✏️. The migration diagram's "Module A/B/C" is a generic illustration. |
| **Software QA & Testing** | Intro and QA programme ✅. Context paragraph ✏️. 4 stages ✅ ✏️ (case management & strategy, design & approach, models & planning, team & communication). |
| **Industry** | Six sections ✅ ✏️ (claims removed per §2). "Applications / Focus areas" chips are terms taken from each section's own text. Per-industry colour accents are a design device. |
| **Clients** | 5 clients and URLs ✅; sector labels ➕ (descriptive: "State technology services", "Citizen services", "e-Government"). |
| **Contact Us** | Address, phones, both emails, website ✅; map = the live Google embed (click to load) ✅; form fields as live ✅ with labels and error messages ➕. |
| **Credits** (new) | Generated from `src/images.json`. |
| **Footer** | Company description ✏️ from the live welcome text; contact details ✅. |

## 5. Confirmation: nothing fabricated

No clients, logos, testimonials, awards, certifications, statistics, revenue, employee numbers, partnerships, case studies, achievements, office locations, years of experience or capabilities were added. Every number on the site is either live content ("over a decade", "24x7"), a count of items already listed (six services, six industries), or a list index (01, 02…).

## 6. Encoding and language

All pages are UTF-8 with `lang="en-IN"`. British/Indian English spelling is used throughout (modernise, organisation, programme). The live site's mojibake (`worldâ€™s` and so on) is gone.
