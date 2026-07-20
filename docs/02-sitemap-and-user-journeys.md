# JFXM Exports — Sitemap & User Journeys

**Version:** 1.0 · **Date:** 2026-07-18
**Companion documents:** [Product requirements](01-product-requirements.md) · [Design specification](03-design-specification.md) · [Client content confirmation list](04-content-confirmation-list.md)

This is a multi-page website. Do not merge routes into one scrolling page.

---

## 1. Recommended Sitemap

```
/                               Home
/used-trucks-for-sale           Vehicle catalogue (search, filter, sort, paginate)
/used-trucks-for-sale/[slug]    Vehicle detail (e.g. /used-trucks-for-sale/scania-p410-8x4-tipper-2458)
/sell-your-truck                Sell/valuation form
/faqs                           FAQs
/about-us                       About
/contact-us                     Contact
/privacy-policy                 Legal
/cookie-policy                  Legal
/terms-and-conditions           Legal
```

- Nav menu vs. routes: every route above is reachable, but the primary nav (design spec §5) intentionally omits "Home" (the logo alone links to `/`) and the vehicle-catalogue route (reached instead via the header button and the homepage hero CTAs). This is a navigation-presentation decision, not a change to the route list.
- Slug convention: `make-model-bodytype-stocknumber` (stock number guarantees uniqueness; slug is immutable after publish — 301 redirect if ever renamed).
- Legal pages appear in footer only.
- 404 page and a vehicle-specific fallback ("This truck is no longer listed") are part of the sitemap deliverable.
- `sitemap.xml` and `robots.txt` generated from Sanity content; sitemap includes only canonical, public, indexable URLs.

### System routes (not navigation destinations)

- `/studio` — embedded Sanity Studio (noindex, excluded from sitemap.xml and robots-allowed crawling).
- `robots.txt`, `sitemap.xml`, revalidation webhook, form-submission route handlers.

### Redirects from the old site

Map legacy WordPress URLs (including trailing-slash variants) to the new routes in `next.config.ts`. The six known pages map 1:1 (`/used-trucks-for-sale/`, `/sell-your-truck/`, `/faqs/`, `/about-us/`, `/contact-us/`, `/`). Crawl the old site pre-launch for the full list.

### URL state on the catalogue

Search, filters, sort and page serialise to query params (`?make=volvo&body=tipper&sort=price-asc&page=2`) so results are shareable and back-button-safe; rendered server-side. Canonical of filtered catalogue views points to the base catalogue URL; paginated pages are self-canonical.

---

## 2. User Journeys

### J1 — International buyer finds a specific truck (primary)

Search/paid link or homepage → catalogue → filters (make, body type, price) → vehicle detail → gallery + specs + export info → "Enquire About This Vehicle" (vehicle pre-attached) or WhatsApp → confirmation → owner replies by email/WhatsApp.

### J2 — Browser on mobile, low intent

Homepage → latest vehicles strip → taps a card → detail page → taps sticky WhatsApp button → conversation continues off-site.

### J3 — UK seller with a truck to sell

Homepage "Sell Your Truck" CTA or nav → sell page → form incl. photo upload → Turnstile → confirmation ("we respond within one working day" — CLIENT TO CONFIRM response time) → owner receives structured email via Resend.

### J4 — Buyer with shipping/VAT questions

Any page → FAQs → grouped accordion answers → inline CTA "Still have a question? Contact us / WhatsApp us" → contact.

### J5 — Returning buyer checking stock

Direct to `/used-trucks-for-sale` → sort "Newest first" → recognises new stock via "New in" badges and status labels.

### J6 — Owner (admin) journey

Sanity Studio (`/studio`) → create vehicle (specs, images, price, status, featured flag) → publish → appears on catalogue and homepage automatically; marking Sold/Reserved updates badges everywhere; editing FAQs/site settings updates content pages.

---

## 3. Vehicle Lifecycle & Indexing

| State       | Public behaviour                                                                                                                                                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Draft       | Preview only; excluded from listings, search and sitemap                                                                                                                                                                             |
| Coming soon | Visible in catalogue with "Coming soon" badge; register-interest enquiry; excluded from homepage latest and related-vehicles                                                                                                         |
| Available   | Listed, indexable, enquiry-enabled; eligible for homepage latest section                                                                                                                                                             |
| Reserved    | Visible in catalogue with explicit badge; enquiry reworded to register interest; excluded from homepage and related-vehicles                                                                                                         |
| Sold        | Excluded from default catalogue view; behind "recently sold" toggle for the retention window (recommend 60–90 days — CLIENT TO CONFIRM); detail URL stays live with clear sold state and links onward; schema availability `SoldOut` |
| Archived    | Past the retention window; excluded from all listings including the toggle; detail URL stays live with a "no longer available" state                                                                                                 |

Full state matrix in [01-product-requirements.md §9](01-product-requirements.md);
five-value status set approved 2026-07-19
([decisions/0004-content-model-completion.md](decisions/0004-content-model-completion.md)).
