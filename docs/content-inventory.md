> **Historical record (v1 audit, 11 Dec 2026).** This document describes the live site and the v1 rebuild. The v2 redesign changed the layout and wording but not the facts; see `README.md`, `url-mapping.md`, `content-verification-report.md` and `qa-report.md` for the current state.

# Content Inventory

This lists the content blocks on each live page (audited 11 Dec 2026). Wording in the redesign is the original text with grammar, spelling and encoding fixes only; see `content-verification-report.md`.

## Company facts (single source of truth)

| Fact | Value | Where it appears on the live site |
|---|---|---|
| Legal name | IT Serve Global Pvt. Ltd. (also "ITSG") | Contact, About, title tags |
| Address | 1st Floor, Ramky Grandiose, Sy. No: 136/2&4, Gachibowli, Hyderabad – 500032 | Footer, Contact |
| Phone | +91 40-39999700 | Header, footer, Contact |
| Email (general) | info@itserveglobal.com | Header, footer |
| Email (contact page) | support@itserveglobal.com | Contact |
| Website | http://www.itserveglobal.com | Contact |
| Certification | ISO 27001:2013 Certified Company | Footer |
| Tagline | Global Solutions Provider | Home |
| Experience | "over a decade of experience in various industry verticals like eGovernance, eProcurement, Human Resources, Financial Services" | Home, footer |
| Map | Google Maps place "IT Serve Global Pvt. Ltd." (embed on Contact) | Contact |

## Home (`index.html`)

1. **Slider (6 slides):** service names, captions "Turning tough problems into brilliant software", "Empowering Businesses to go Mobile" and "Guiding you maintain the software of your dreams", plus "read more" buttons.
2. **Service cards (6):** title, truncated excerpt, "Read more".
3. **Welcome To IT Serve Global / Global Solutions Provider:** 2 paragraphs, "read more" → About.
4. **What We Do › Our Services:** an accordion with *e-Governence Implementation*, *Consulting Services* and *Technical Support & Helpdesk*.
5. **Testimonials:** 1 item ("Smith, Business Man"). Placeholder, not migrated.
6. **Client logos:** APTS, eSeva, MeeSeva Andhra Pradesh, MeeSeva Telangana, NISG (external links).

## About Us (`about-us.html`)

- 3 visible paragraphs: what IT Serve Global is (industries from healthcare to mining; lifecycle applications; interoperability), its assurance to clients (service and support, training, seminars), and its product range and global presence.
- 4 hidden paragraphs inside an HTML comment (MeeSeva O&M partner, client list, A2Z Procure eProcurement). **Not live, not migrated, flagged.**
- Services sidebar.

## Team ITSG (`teamITSG.html`)

- 2 paragraphs: competence in niche areas, a closely knit core team, and clients ranging "from SME's to fortune 500 and also new generation technology companies".
- No individual team members are listed. **None were created.**

## Careers (`careers.html`)

- 1 paragraph: life at IT Serve Global, competitive packages, an invitation to reach out.

## Partners (`partners.html`)

| Partner (logo) | Description (original, lightly edited) |
|---|---|
| Ceragon Networks | Global player in the design and manufacture of high-capacity communication systems for wireless backhaul (FibeAir and Evolution brands) |
| Cambridge Technology Enterprises (CTE) | Front runner in design, development and management of cloud-based solutions for ISVs |
| eCentric Solutions Pvt Ltd | Grew from a software development specialist into an end-to-end IT solutions provider for the Government of India |
| Vupadhi Techno Services | Tech start-up building products in eProcurement and eGovernance |
| Nokia Siemens Networks (logo; text does not name it) | Finnish telecom major focused on mobile broadband equipment and infrastructure |
| Raminfo | Technology partner behind the design and maintenance of the centralised architecture of the eSeva services |

## Services (`services.html`)

- Intro: "Committed to delivering quality innovation ITSG collaborates with its clients…"
- 6 service summaries: Custom (1 paragraph), Mobile (2 paragraphs: iOS, Android, Windows), OPD (1), Maintenance (1, truncated "…after..." on the live site), Reengineering (1), QA (1).
- 3 hidden paragraphs in a comment (vision, e-infrastructure, SAS/ASP model). Not migrated.

## Service detail pages

| Page | Blocks |
|---|---|
| Custom Software Development | Intro · "A business would consider a tailor-made application when…" (7 bullets) · "existing software does not answer critical questions…" · 7 advantages with headings (Increase employee efficiency, Integrate business methodologies, Lessen overheads, Enhance Customer Experience, Access & Improve analytical data, Win over your competitors, Forget renewals or yearly license costs) |
| Mobile Application Development | 4 paragraphs (mobile in all facets of life · satisfied clients / award-winning innovations · 24x7 workforce · customer engagement) |
| Outsourced Product Development | 3 paragraphs (definition of OPD · ISVs of all sizes, solution accelerators · methodologies Agile, SCRUM, RUP, Extreme Programming, Waterfall, Co-development) |
| Software Maintenance Services | Intro · "Few of our key application management services are": Software Application Performance, Guidance for an accurate Product, Delivering and Support · closing line on mission-critical applications for governments and organisations in India |
| Reengineering and Migration | Intro (cloud, mobile and web; verticals) · 7 advantage bullets |
| Software QA and Testing | Intro · Cases Management & Strategy · Design & Approach · Models & Planning · Team & Communication |

## Industry (`industry.html`)

eGovernance · Automobiles (ERP, CRM, SCM) · Healthcare (practice management, computerised health records, imaging, order entry) · Infrastructure (technology infrastructure management) · Mining (planning and engineering, laser scanning, UAVs, reality modelling) · Power Generation & Transmission (lifecycle, multi-discipline engineering). Each has 1 paragraph.

## Clients (`clients.html`)

Logo grid only: APTS → apts.gov.in · eSeva → esevaonline.ap.gov.in · MeeSeva Andhra Pradesh → eseva.ap.gov.in · MeeSeva Telangana → 164.100.132.157 · NISG → nisg.org.

## Contact Us (`contact-us.php`)

- Form: Name, Email, Message, "Send Message" (POST to self).
- "Reach Us": IT Serve Global Pvt. Ltd., address, support@itserveglobal.com, +91 40-39999700, website.
- Google Maps embed.

## Footer (all pages)

About Us text (same as the first homepage paragraph) · Other Links · Our Services · Contact Us · ISO 27001:2013 Certified Company · © IT Serve Global | All rights reserved.
