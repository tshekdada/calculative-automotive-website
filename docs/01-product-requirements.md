# JFXM Exports — Product Requirements

**Version:** 1.0 · **Date:** 2026-07-18
**Companion documents:** [Sitemap & user journeys](02-sitemap-and-user-journeys.md) · [Design specification](03-design-specification.md) · [Client content confirmation list](04-content-confirmation-list.md)
**Stack:** Next.js App Router · TypeScript · Tailwind CSS · Sanity CMS · Resend · Cloudflare Turnstile · Vercel

This is a multi-page website. Nothing in this document may be collapsed into a single scrolling page.

Anything marked **CLIENT TO CONFIRM** must not ship until the client has verified it (full list in [04-content-confirmation-list.md](04-content-confirmation-list.md)). Do not invent statistics, guarantees, destinations or customer numbers anywhere in the build.

---

## 1. Current-Site Audit

Audited 2026-07-18 against the live site.

### 1.1 Homepage (`/`)

- Hero: "Global Suppliers of Used Commercial vehicles" with copy claiming "over 15 years experience in the motor trade."
- CTAs: "View Our Trucks" and "Trucks In Stock" — both effectively lead to the same place; redundant.
- Three-column strip: Trucks In Stock / Sell Your Trucks / Why Choose Us?
- "What We Do" services section: worldwide shipping, RoRo, containerised, CKD, inspections, Jevic/Intertek options, finance checks, registration certificates.
- A "Request a Call Back" form (Name, Email, Message, new-stock opt-in checkbox).
- Shows 3 latest vehicles with full spec lists and "Enquire Now" **mailto:** links.
- Footer: phone, email, VAT number, company registration number, newsletter signup, Facebook link, agency credit.

### 1.2 Used Trucks For Sale (`/used-trucks-for-sale/`)

- Approximately 40+ listings rendered on a single page with no pagination.
- **No search, no filters, no sorting, no result count.**
- **No individual vehicle pages.** Each card holds 10–20+ thumbnails inline and an "Enquire Now" mailto link with the model and stock number pre-filled in the subject.
- Sold vehicles remain listed with a "Sold" overlay; no Reserved state observed.
- Prices in GBP; some listed as "£POA".
- Card data: model, price, year/plate, body type, transmission, colour, registration, stock number.

### 1.3 Sell Your Truck (`/sell-your-truck/`)

- Headings: "We Buy Trucks – Sell Your Truck Now" and "Get A Price For Your Truck Now."
- Copy: buying "all commercial trucks, trailers, and pickups"; instant payment, fast collection, competitive pricing.
- Form: Name, Company, Address, Post Code, Email, Telephone, Make/Model/Year, Axles, Body Type, Gearbox Type, Kms, Price — none marked required — plus a maths CAPTCHA ("15 + 12 =").
- No file upload; users are told to email or WhatsApp photos separately.

### 1.4 FAQs (`/faqs/`)

- Eight Q&As in a flat list (no accordion, no grouping, no anchor links).
- Topics: vehicle condition/inspection, shipping (RoRo / containerisation / air freight for cars only), shipment insurance, VAT treatment (VAT-free for export with documentation; VAT added for UK buyers), what the price includes (documentation + transport to UK port; documents via TNT/DHL), third-party inspections, shipping timescales, FOB vs CIF definitions.
- Copy contains typos/grammar issues (e.g. "inspection,. We can arrange").

### 1.5 About Us (`/about-us/`)

- Presents John Gillespie, company director, "exporting around the world for the last 15 years"; emphasis on personal relationships and a loyal international customer base.
- Mission line: "The company exists to make your vehicle buying experience a happy one…"
- Images fail to load (empty SVG placeholders) — badly undermines credibility.

### 1.6 Contact Us (`/contact-us/`)

- Contact details: landline +44 (0) 1530 589 033; mobile +44 (0) 7827 342 388; info@jfxmexports.com; Ashby De La Zouch, Leicestershire, England; Mon–Sat 9.00–17.00, Sunday closed; VAT No 980 6442 04; Company Reg No 7053726.
- "VIEWING STRICTLY BY APPOINTMENT ONLY" notice, under-emphasised.
- Form: First Name, Last Name, Email, Phone, Message, new-stock opt-in; no required indicators.
- Facebook and LinkedIn links. No map. Broken images here too.

### 1.7 Cross-site technical findings

- No WhatsApp click-to-chat anywhere, despite the mobile number being used for WhatsApp on the Sell page copy.
- Enquiries depend on the visitor's device having a configured mail client (mailto:) — a hard failure on most phones.
- Broken/placeholder images on multiple pages.
- No visible legal pages (privacy, cookies, terms) in navigation.
- No structured data, weak heading hierarchy, inconsistent labels ("E-mail Display Name").
- Two competing newsletter/callback forms with unclear purpose.

---

## 2. Current Page Purpose

| Page                 | Current purpose                                             | Verdict                                                          |
| -------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------- |
| Home                 | Introduce business, surface latest stock, capture callbacks | Keep purpose; rebuild structure                                  |
| Used Trucks For Sale | Entire catalogue on one page                                | Keep purpose; add search/filter/sort/pagination and detail pages |
| Sell Your Truck      | Vehicle-purchase lead form                                  | Keep purpose; modernise form, add photo upload                   |
| FAQs                 | Answer export/shipping/VAT questions                        | Keep purpose; restructure as grouped accordion                   |
| About Us             | Establish trust via the director's story                    | Keep purpose; needs verified content and real photography        |
| Contact Us           | Contact details + general form                              | Keep purpose; add WhatsApp, map decision, appointment notice     |

---

## 3. Content That Should Be Retained

- Business identity: "JFXM Exports", "Global Suppliers of Used Commercial Vehicles" positioning.
- Contact data: landline, mobile, email, town/county, opening hours, VAT number, company registration number.
- "Viewing strictly by appointment only" policy.
- The full vehicle data model already in use: make/model, year + plate, body type, transmission, colour, registration, stock number, price (incl. POA).
- All eight FAQ answers (rewritten for grammar, meaning preserved) — VAT treatment, FOB/CIF, shipping methods, insurance, inspections, timescales, what's included.
- Sell Your Truck proposition: buys trucks, trailers, pickups & plant; the existing field list is a sound basis.
- Export services list: RoRo, containerised, CKD, delivery to UK port included, documents couriered, optional Jevic/Intertek inspections.
- Facebook and LinkedIn links.
- New-stock opt-in concept (as a single, clearly-worded consent checkbox — not a separate newsletter widget).

---

## 4. Current Usability Problems

1. **mailto: enquiries** — fails silently for users without a configured mail app (most mobile users); no confirmation, no tracking, no spam protection.
2. **No vehicle detail pages** — can't link to, share, bookmark or index a specific truck; galleries cram 20 thumbnails into a card.
3. **No search/filter/sort/pagination** on a 40+ item catalogue — finding a specific truck means scrolling everything.
4. **Broken images** on About and Contact — direct trust damage for an export business where buyers can't visit.
5. **No WhatsApp entry point**, despite international buyers being the core audience.
6. **Maths CAPTCHA** — poor UX and weak protection; replaced by Turnstile.
7. **No required-field indication or validation** on any form.
8. **Redundant/competing CTAs** ("View Our Trucks" vs "Trucks In Stock") and duplicate forms (callback + contact + newsletter).
9. **Flat FAQ list** — hard to scan, no anchors, no CTA after answers.
10. **No legal pages**, no cookie consent — compliance gap.
11. **Accessibility**: missing alt text, unlabeled inputs, low-contrast text on imagery, small touch targets.
12. **No status vocabulary beyond Sold** — no way to signal Reserved, so buyers enquire about unavailable stock.
13. **Sold items mixed into current stock** with no separation, inflating perceived-but-unavailable inventory.

---

## 5. Core Capabilities

### Owner (via Sanity Studio)

- Add vehicles with multiple images; reorder images (first = primary).
- Add/edit vehicle specifications.
- Set and change prices, including POA.
- Set status: Available / Reserved / Sold.
- Feature vehicles.
- Edit FAQs, FAQ categories, About/legal pages, and site settings (contact data, export-info block).
- All without developer involvement.

### Customer

- Browse all available vehicles; search, filter, sort, paginate.
- Open an individual vehicle page with full specifications and gallery.
- Click "Enquire About This Vehicle" with the vehicle automatically attached to the enquiry.
- Contact by phone or WhatsApp from any page.
- Submit a Sell Your Truck form with photos.

---

## 6. Vehicle Enquiry Journey (functional)

1. Buyer clicks **Enquire About This Vehicle** (price panel or sticky mobile bar) → smooth-scrolls to the inline enquiry form (same page — no context loss).
2. Form header shows an **attached-vehicle summary card**: thumbnail, title, stock number, price. Populated automatically from the page — read-only, so the buyer sees exactly what will be sent.
3. Fields: Full name*, Email*, Phone (with country-code hint — international audience), Country (select — optional but encouraged), Message (pre-seeded: "I'm interested in this vehicle. Please send more information."), consent line for privacy policy, optional "Tell me about new stock" checkbox.
4. Cloudflare Turnstile (invisible/managed widget) before submit.
5. Submission → Next.js server action / route handler → validate (zod) → verify Turnstile token server-side → send via **Resend**:
   - To owner: subject `Vehicle enquiry — {title} (Stock #{stockNumber})`, structured body with all fields + link to the vehicle + link to its Sanity document.
   - Auto-reply to buyer confirming receipt, echoing the vehicle, with phone/WhatsApp contacts and hours. (Auto-reply copy CLIENT TO CONFIRM.)
6. Success state: inline confirmation replacing the form — "Thanks {name}, your enquiry about the {title} has been sent. We'll reply within one working day." (Response-time promise CLIENT TO CONFIRM.) Include WhatsApp/call buttons as a faster path.
7. Failure state: inline error, form values preserved, phone/WhatsApp fallback shown.
8. Reserved vehicles: form stays enabled with adjusted heading ("This truck is reserved — register your interest in case it becomes available"). Sold vehicles: form replaced by "This truck has sold" + link to similar vehicles + general contact.

## 7. Sell Your Truck Form Journey (functional)

1. Entry: nav, homepage banner, footer.
2. Page explains what happens next: review → response with an offer or questions (timing CLIENT TO CONFIRM).
3. Form — grouped into three visible sections:
   - **Your details**: Full name*, Email*, Phone\*, Company (optional), Location/Postcode.
   - **Vehicle details**: Make*, Model*, Year\*, Mileage (km), Body type, Axle configuration, Gearbox, Condition notes / Message, Asking price (optional, "leave blank for our offer").
   - **Photos**: drag-and-drop / tap upload, up to 8 images, JPEG/PNG/HEIC, 10MB each, client-side compression before upload; thumbnails with remove buttons. Uploads attach to the Resend email (or upload to storage and link — implementation detail, but the user must never be told to email photos separately again).
4. Turnstile → server validation → Resend email to owner: subject `Sell Your Truck — {Make} {Model} {Year}`, structured body + photos. Auto-reply to seller.
5. Success: "Thanks — we've received your truck details" + what happens next + phone/WhatsApp for a faster deal.
6. Required fields marked with \* and enforced; inline per-field validation on blur; errors announced to screen readers.

## 8. General Contact Journey (functional)

1. `/contact-us`: details card (call, WhatsApp, email, address, hours, appointment-only, company numbers) beside a short form: Full name*, Email*, Phone, Subject (select: General / Buying a truck / Selling a truck / Shipping & export / Other), Message\*, consent line, Turnstile.
2. Same server pipeline as §6 (Resend to owner, auto-reply, success/failure states).
3. Buying/selling subjects get a gentle inline hint linking to the catalogue or sell form ("Enquiring about a specific truck? It's faster from the truck's own page.").
4. Phone/WhatsApp/email links are also in the header, footer and sticky mobile bars — contact must never be more than one tap away.

---

## 9. Vehicle Status Lifecycle

Single `status` field in Sanity:
`comingSoon | available | reserved | sold | archived`
(five-value set approved 2026-07-19, superseding the earlier three-value set —
see [decisions/0004-content-model-completion.md](decisions/0004-content-model-completion.md)).

| Surface            | Coming soon                              | Available              | Reserved                                                       | Sold                                                                                                                   | Archived                                    |
| ------------------ | ---------------------------------------- | ---------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Homepage latest    | Hidden                                   | Shown                  | Hidden                                                         | Hidden                                                                                                                 | Hidden                                      |
| Catalogue default  | Shown ("Coming soon" badge)              | Shown                  | Shown (badge)                                                  | Hidden (behind "recently sold" toggle)                                                                                 | Hidden everywhere                           |
| Card image         | Normal + Coming soon badge               | Normal                 | Normal + Reserved badge                                        | 60% opacity + Sold badge                                                                                               | —                                           |
| Detail price panel | Price or POA + register-interest enquiry | Price + full CTA stack | Price + "Reserved" line; enquiry reworded to register interest | Price hidden or struck (CLIENT TO CONFIRM); "This truck has sold"; enquiry form replaced by similar-vehicles + contact | "No longer available" + links onward        |
| Related vehicles   | Excluded                                 | Eligible               | Excluded                                                       | Excluded                                                                                                               | Excluded                                    |
| Sitemap/index      | Indexed                                  | Indexed                | Indexed                                                        | Indexed while published; recommend keeping indexed for long-tail with clear sold state                                 | Page stays live; keep indexed for long-tail |

Sold retention: sold vehicles excluded from the default catalogue view, visible behind an explicit "recently sold" toggle for a retention window (CLIENT TO CONFIRM — recommend 60–90 days), after which the owner moves them to `archived`: removed from all listings, detail URL stays live with a "no longer available" state. Status changes are instant on publish (ISR revalidation via Sanity webhook).

## 10. Loading, Empty & Error States

- **Catalogue loading**: skeleton cards (image block + 3 text bars), same grid dimensions — no layout shift. Filter changes show skeletons only in the grid; toolbar stays interactive.
- **Detail loading**: streamed server render; gallery placeholder with blur-up.
- **Empty catalogue (no matches)**: "No trucks match your filters." + Clear filters button + "Tell us what you're looking for" → contact. Never a blank grid.
- **Empty catalogue (no stock at all)**: "New stock arriving — contact us for what's coming in" + phone/WhatsApp (copy CLIENT TO CONFIRM).
- **Homepage with <4 available vehicles**: render what exists; section never errors.
- **Form submit**: button shows spinner + "Sending…", disabled during flight; network failure → preserved values + retry + phone fallback.
- **Image missing**: neutral placeholder with truck glyph; never broken-image icons (the current site's core trust failure).
- **404**: branded, links to home/catalogue/contact. **Vehicle 404**: "This truck is no longer listed" variant.
- **500/error boundary**: apology + phone/WhatsApp (the business must remain contactable even when the site errors).

---

## 11. CMS-Controlled Content (Sanity)

### Documents

- **vehicle**: title, slug, make (ref → make), model, year, plateCode ("66 Reg"), bodyType (ref → bodyType), axleConfig, transmission (enum), mileageKm, colour, registration, stockNumber (unique), price (number, GBP), priceOnApplication (bool), priceQualifier (enum: exportVatFree | plusVat | none), status (comingSoon | available | reserved | sold | archived), soldAt (date, auto), featured (bool), images[] (with alt), description (portable text), features[] (strings), publishedAt.
- **make** (taxonomy): name, logo optional.
- **bodyType** (taxonomy): name.
- **faqCategory**: title, order.
- **faq**: question, answer (portable text), category ref, order, anchor slug.
- **page** content for About (portable text + images) and the three legal pages.
- **siteSettings** (singleton): phone, mobile/WhatsApp number, email, addressLines, openingHours, appointmentNotice, VAT no, company reg no, social links, hero heading/subline/image, homepage services items, export-information block (shared on all vehicle pages), export steps, enquiry auto-reply copy, sold-retention days, org legal name.

### Studio customisations

Preview per vehicle, initial value templates, validation (required title/slug/stockNumber/status/≥1 image), desk structure grouping Vehicles by status.

### Not CMS-controlled

Layout, nav order, design tokens, form field definitions, filter logic (filters derive from taxonomies automatically).

---

## 12. Accessibility Requirements

Target: WCAG 2.2 AA.

1. Semantic landmarks: `header`, `nav` (labelled), `main`, `footer`; one H1 per page; logical heading order.
2. Skip-to-content link, first focusable element.
3. All contrast pairs per the palette in [03-design-specification.md](03-design-specification.md); verified programmatically in CI where possible.
4. Full keyboard support: nav sheet, filter sheet, accordion, gallery, lightbox (focus trap + Esc + return focus).
5. Visible focus indicators everywhere; no `outline: none` without replacement.
6. Touch targets ≥44×44 (48 primary); spacing between adjacent targets ≥8px.
7. Forms: programmatic labels, `aria-describedby` errors, error summary focus management on failed submit, `aria-live="polite"` for async results (submission success, filter result counts).
8. Images: meaningful alt on all vehicle photos (default "{title} — photo {n}"); decorative icons `aria-hidden`.
9. Status badges readable by SR (text, not colour); result count announced when filters change.
10. Reduced motion: respect `prefers-reduced-motion` (disable card lifts, carousel smooth-scroll, accordion animation).
11. Language: `lang="en-GB"`; plain-English copy (international, ESL audience — short sentences, no idioms in key flows).
12. Zoom to 200% and 320px width without loss of content or horizontal scroll.
13. Gallery carousels: no autoplay; buttons not swipe-only (visible prev/next controls).
14. Turnstile: managed mode (invisible where possible) so no CAPTCHA puzzle blocks assistive tech.

## 13. SEO Considerations

1. **Rendering**: catalogue and detail pages server-rendered (ISR + Sanity webhook revalidation); filter states rendered from URL params.
2. **Metadata** per page via `generateMetadata`: unique titles ("Used {Make} {Model} for Sale & Export | JFXM Exports"), descriptions from vehicle data, canonical URLs (canonical of filtered catalogue → base catalogue URL; paginated pages self-canonical).
3. **Structured data**: `Vehicle` + `Product`/`Offer` (price, availability mapped from status, currency GBP) on detail pages; `BreadcrumbList`; `FAQPage` on /faqs; `AutoDealer`/`LocalBusiness` (name, phone, address locality, hours, sameAs Facebook/LinkedIn) sitewide.
4. **URLs**: descriptive slugs (see [02-sitemap-and-user-journeys.md](02-sitemap-and-user-journeys.md)); slugs immutable after publish; 301s if renamed.
5. **Redirects from the old site**: map legacy WordPress URLs (trailing-slash variants) to new routes in `next.config.ts`; crawl the old site pre-launch for the full list.
6. **Sold pages** stay live (long-tail "{model} for sale" equity) with clear sold state and links onward; availability in schema switches to `SoldOut`.
7. **Images**: descriptive filenames/alt from vehicle titles; OG image per vehicle (primary photo) for WhatsApp link-preview sharing — critical because buyers will share truck links in WhatsApp.
8. **sitemap.xml** (auto from Sanity, includes vehicles) + **robots.txt**; exclude Studio route.
9. Core Web Vitals: image discipline, no layout shift (skeletons sized), fonts self-hosted.
10. `hreflang` not needed (single English site) — keep copy internationally plain instead.

---

## 14. Page Acceptance Criteria

**Global**: header/footer per design spec; nav has no "Home" item and no vehicle-catalogue item — the logo alone routes to `/`, and the catalogue is reached via the header button and homepage hero CTAs; mobile nav fully keyboard/SR operable; all contact links functional (`tel:`, `wa.me`, `mailto:`); Lighthouse a11y ≥ 95; no CLS from images; legal pages linked in footer; 404 branded.

**Home**: renders 4–8 available vehicles only, newest/featured first; both hero CTAs work correctly ("View Vehicles" routes to the catalogue; "Featured Vehicles" scrolls to/links directly to the on-page featured vehicles section) with "View Vehicles" visually dominant at every viewport width; no full catalogue, no duplicate contact forms; export messaging present; page usable with zero vehicles published.

**Catalogue**: search, ≥5 filter facets, 5 sort options, result count, numbered pagination all function and serialise to URL; default view excludes sold; every card links to a detail page; empty state per §10; state survives back/forward.

**Vehicle detail**: all elements of the design spec present when data exists, absent fields omitted cleanly; gallery keyboard + swipe + lightbox; enquiry form auto-attaches correct vehicle and sends via Resend with Turnstile verification; status variants per §9 render correctly; related vehicles exclude reserved/sold; structured data validates.

**Sell Your Truck**: grouped form with required enforcement, ≤8 photo uploads with previews, Turnstile, owner email contains all data + photos, seller auto-reply, success/failure states.

**FAQs**: CMS-driven grouped accordion, anchors work, FAQPage schema validates, closing CTA present.

**About/Contact**: CMS content renders; contact form pipeline works; appointment-only notice prominent; company numbers displayed.

**CMS**: owner can perform every action in §11 without code; status change reflects on site ≤60s (webhook revalidation).

**Forms security**: server-side Turnstile verification, zod validation, rate limiting on submit routes, no PII logged.
