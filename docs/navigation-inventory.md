> **Historical record (v1 audit, 11 Dec 2026).** This document describes the live site and the v1 rebuild. The v2 redesign changed the layout and wording but not the facts; see `README.md`, `url-mapping.md`, `content-verification-report.md` and `qa-report.md` for the current state.

# Navigation Inventory

The main menu markup is **identical on all 14 live pages** (verified by comparing the `<ul class="navigation">` block on every page).

## Main menu (exact labels, order and destinations)

| Order | Label | Type | Destination |
|---|---|---|---|
| 1 | Home | link | `index.html` |
| 2 | About Us | dropdown parent (link is `#`) | — |
| 2.1 | About ITSG | link | `about-us.html` |
| 2.2 | Team ITSG | link | `teamITSG.html` |
| 2.3 | Careers | link | `careers.html` |
| 2.4 | Partners | link | `partners.html` |
| 3 | Services | dropdown parent (link is `#`) | — |
| 3.1 | Custom Software Development | link | `custom-software-development.html` |
| 3.2 | Mobile Application Development | link | `mobile-application-development.html` |
| 3.3 | Outsourced Product Development | link | `outsourced-product-development.html` |
| 3.4 | Software Maintenance Services | link | `software-maintenance-services.html` |
| 3.5 | Reengineering and Migration | link | `reengineering-migration.html` |
| 3.6 | Software QA and Testing | link | `software-qa-testing.html` |
| 4 | Industry | link | `industry.html` |
| 5 | Clients | link | `clients.html` |
| 6 | Contact Us | link | `contact-us.php` |

**In the redesign:** the labels, order, hierarchy and destinations are unchanged. "About Us" and "Services" stay dropdown parents with no destination of their own, as on the live site. They are built as `<button>` elements that open their submenu, which is the accessible equivalent of `href="#"`. "Contact Us" is styled as the header call-to-action button, without adding a separate item.

## Header top bar

| Item | Live behaviour | Redesign |
|---|---|---|
| +91 40-39999700 | `href="#"` | `tel:+914039999700` |
| info@itserveglobal.com | `mailto:` | `mailto:` (unchanged) |
| Facebook / Twitter / Google+ | `href="#"` | Removed (no destination) |
| Search box | Non-functional | Removed |

## Footer

| Column | Items |
|---|---|
| About Us | Company summary text · "Read more" → `about-us.html` · social icons (all `#`, removed) |
| Other Links | Home → `index.html` · About Us → `about-us.html` · Services → `services.html` · Industry → `industry.html` · Clients → `clients.html` · Contact Us → `contact-us.php` |
| Our Services | The six service links, in the same order as the menu |
| Contact Us | Address · info@itserveglobal.com · +91 40-39999700 · "ISO 27001:2013 Certified Company" |
| Bottom bar | © IT Serve Global \| All rights reserved. |

All footer columns, labels and destinations are preserved.

## Page sidebar (all inner pages except Clients and Contact)

The "Services" box lists the six service links. It is preserved on the inner pages, which also gain a contact card.

## Breadcrumbs

Live: `Home › <Page>`, with the second item linking to `#`. Service pages show `Home › Services`.
Redesign: `Home › <Section> › <Page>`. Service pages use `Home › Services › <Service>`, where Services → `services.html`. Breadcrumbs also carry BreadcrumbList structured data.
