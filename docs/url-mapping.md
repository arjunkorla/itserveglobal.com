# URL mapping (v2)

**No live URL changed in the redesign.** Every page of the live site keeps its exact address and file name, so no indexed URL is lost and no page-to-page redirect is required. The new navigation (mega menus, the industries index) points to the same files and to anchors inside them.

| Live URL | v2 URL | Status |
|---|---|---|
| `/` and `/index.html` | same | Unchanged (canonical `/`) |
| `/about-us.html` | same | Unchanged |
| `/teamITSG.html` | same | Unchanged (mixed case kept: Linux hosting is case-sensitive) |
| `/careers.html` | same | Unchanged |
| `/partners.html` | same | Unchanged |
| `/services.html` | same | Unchanged |
| `/custom-software-development.html` | same | Unchanged |
| `/mobile-application-development.html` | same | Unchanged |
| `/outsourced-product-development.html` | same | Unchanged |
| `/software-maintenance-services.html` | same | Unchanged |
| `/reengineering-migration.html` | same | Unchanged |
| `/software-qa-testing.html` | same | Unchanged |
| `/industry.html` | same, plus anchors `#egovernance` `#automobiles` `#healthcare` `#infrastructure` `#mining` `#power-generation-transmission` | Unchanged |
| `/clients.html` | same | Unchanged |
| `/contact-us.php` | same | Unchanged (PHP form handler kept) |
| `/favicon.png` | same | Unchanged |
| — | `/credits.html` | **New**: image and font credits |
| — | `/404.html` | Error page (served by `ErrorDocument`, `noindex`) |

## Why no folders like `/services/…` or `/industries/…`

A nested URL scheme would look tidier but would move six indexed pages behind redirects without any benefit to visitors. Industries remain sections of one page, as on the live site: no industry sub-pages were invented. If separate industry pages are wanted later, use `/industry.html#<id>` → `/industries/<id>.html` 301s. The anchors are already stable.

## Defensive 301 redirects (`src/htaccess.tpl`)

These catch common mistyped or older variants. None is a live URL.

| From | To |
|---|---|
| `/teamitsg.html` (lower case, case-sensitive rule) | `/teamITSG.html` |
| `/contact-us.html`, `/contact.html` | `/contact-us.php` |
| `/about.html` | `/about-us.html` |
| `/software-maintenance.html` | `/software-maintenance-services.html` |
| `/industries.html` | `/industry.html` (new in v2) |
| `/index.php` | `/` |

## Asset paths

v2 assets live under `/assets/` (`img/`, `fonts/`, `brand/`, `css/site.<hash>.css`, `js/site.<hash>.js`). The live site's `/images/…`, `/css/…` and `/js/…` paths are not used by any v2 page. Leave the old `images/` folder on the server if anything external hot-links it (for example an email signature using the old logo URL). It does no harm.

## Host canonicalisation (commented out until HTTPS works)

- `http://` → `https://`: enable **only** after a valid SSL certificate is installed and verified.
- `itserveglobal.com` → `www.itserveglobal.com`.
- HSTS is left disabled for the same reason.

Canonical tags, Open Graph URLs, JSON-LD and `sitemap.xml` already use `https://www.itserveglobal.com/`, matching the live site's own canonical host.
