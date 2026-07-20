# JFXM Exports — Design System & Page Specification

**Version:** 1.0 · **Date:** 2026-07-18
**Companion documents:** [Product requirements](01-product-requirements.md) · [Sitemap & user journeys](02-sitemap-and-user-journeys.md) · [Client content confirmation list](04-content-confirmation-list.md)

**Design direction:** established commercial vehicle business; professional and credible; strong vehicle photography; practical rather than flashy; clear prices and status labels; mobile-first; international export credibility; strong phone and WhatsApp access; no generic SaaS appearance, excessive gradients, unnecessary animation or clutter; high contrast; accessible forms; large touch targets.

---

## 1. Page-by-Page Structure

Order is top-to-bottom. Shared header (§5) and footer (§6) on every page.

### 1.1 Home (`/`)

1. Hero: H1 + subline + primary CTA "View Vehicles" + secondary CTA "Featured Vehicles" (scrolls to/links directly to the featured vehicles section, §8), background photo of real stock.
2. Trust/services strip: 3–4 concise items (export shipping, inspection, documentation, buy trucks). Icons + one line each. No unverifiable numbers.
3. Latest vehicles: 4–8 available vehicles (§8) + "View All Trucks" button.
4. Export explainer: short "How buying for export works" (3–4 steps: Enquire → Agree price & terms (FOB/CIF) → Payment & documentation → Shipped/collected). Wording CLIENT TO CONFIRM.
5. Sell Your Truck banner: one line + CTA.
6. About teaser: 2–3 sentences + photo + link to About.
7. Contact strip: phone, WhatsApp, email, hours, "viewing by appointment".

### 1.2 Used Trucks For Sale — §9–§11.

### 1.3 Vehicle detail — §12–§13.

### 1.4 Sell Your Truck (`/sell-your-truck`)

1. Page header: H1 + proposition copy.
2. Benefits row: payment, collection, all vehicle types (phrasing CLIENT TO CONFIRM).
3. Form (journey in [01-product-requirements.md §7](01-product-requirements.md)).
4. Alternative contact: "Prefer to talk? Call or WhatsApp" with buttons.
5. FAQ teaser (2–3 selling-related questions if the client supplies them; otherwise omit).

### 1.5 FAQs (`/faqs`)

1. H1 + one-line intro.
2. Grouped accordion (§14).
3. Closing CTA panel: "Can't find your answer?" → Contact / WhatsApp.

### 1.6 About Us (`/about-us`)

1. H1 + verified narrative (CLIENT TO CONFIRM).
2. Photo of premises/stock/director (CLIENT TO CONFIRM assets).
3. "What we do" summary (sales + export + buying).
4. Company facts block: VAT No, Company Reg No, location, hours.
5. CTA panel: View trucks / Contact.

### 1.7 Contact Us (`/contact-us`)

1. H1.
2. Two-column (stacks on mobile): contact details card (phone, WhatsApp, email, address, hours, appointment-only notice, VAT/Reg numbers) and general contact form.
3. Optional map — only if client wants location published (CLIENT TO CONFIRM).

### 1.8 Legal pages

Single-column prose from Sanity portable text; H1 + dated "last updated"; table of contents if long.

---

## 2. Desktop Behaviour (≥1024px)

- Max content width 1280px, centred, 24–32px gutters.
- Header: single row — logo left, nav centre/right, phone number + "View Trucks" button right. Sticky on scroll (reduced height).
- Catalogue: filter sidebar (280px) left, results grid 3 columns right; sort + result count above grid.
- Vehicle detail: two-column — gallery left (~60%), summary/enquiry panel right (~40%), specs and description full-width below.
- Forms: two-column field layout for short related fields (first/last name), single column otherwise.
- Hover states on cards (subtle lift/shadow + image zoom ≤1.03) and buttons; no other motion.
- Footer: 4 columns.

## 3. Tablet Behaviour (768–1023px)

- Header: logo + hamburger; phone icon-button remains visible.
- Catalogue: filters collapse into a "Filters" button opening a slide-over panel; results 2 columns.
- Vehicle detail: gallery full-width, summary panel below it, then specs; enquiry CTAs remain above the fold where possible.
- Footer: 2 columns.
- All hover-dependent affordances must also work by tap.

## 4. Mobile Behaviour (<768px)

Mobile-first: this is the design baseline.

- Header: 56–64px bar — logo left (links home); call icon + hamburger right.
- Homepage hero CTAs: stacked vertically, full-width, "View Vehicles" (primary) above "Featured Vehicles" (secondary); both remain visible without horizontal scroll. "View Vehicles" stays visually dominant (primary button styling per §20) at every width.
- Catalogue: 1-column cards; sticky "Filters & Sort" bar under the header opening a full-screen sheet; result count always visible.
- Vehicle detail: swipeable gallery at top; price + status directly beneath; **sticky bottom action bar** with Call · WhatsApp · Enquire (three equal buttons, ≥48px tall).
- Forms: single column, correct `inputmode`/`autocomplete`, 16px+ input font (prevents iOS zoom), submit button full-width.
- Tap targets ≥44×44px; primary CTAs ≥48px.
- Phone numbers rendered as `tel:` links; WhatsApp as `https://wa.me/447827342388` (number CLIENT TO CONFIRM) with pre-filled text.
- No horizontal scroll anywhere except intentional carousels (gallery thumbnails, related vehicles).

## 5. Header & Mobile Navigation

**Desktop header**

- Left: logo (links home). The logo is the only way to reach `/` from the header/nav — there is no separate "Home" nav item.
- Nav: Sell Your Truck · FAQs · About Us · Contact Us. "Home" and the vehicle-catalogue link are deliberately not nav items — the catalogue is reached via the header's primary button and the homepage hero CTAs instead. Active page underlined/bold with `aria-current="page"`.
- Right: phone number (tel link, with icon) + primary button "View Trucks" → `/used-trucks-for-sale`.
- Optional slim top bar: opening hours + email (desktop only).

**Mobile navigation**

- Hamburger (labelled "Menu", `aria-expanded`) opens a full-height sheet from the right.
- Sheet contents: the four nav links (large, 48px rows), divider, then contact block: Call button, WhatsApp button, email, hours.
- Close on: X button, Esc, backdrop tap, route change. Focus is trapped while open and returned to the trigger on close.
- Body scroll locked while open.

## 6. Footer Structure

Four columns desktop / stacked mobile:

1. **JFXM Exports** — one-line description, "Viewing strictly by appointment only", social icons (Facebook, LinkedIn).
2. **Explore** — the same four nav links as the header (§5): Sell Your Truck, FAQs, About Us, Contact Us. Matches the header nav exactly — no "Home" item (the logo/masthead link covers that) and no separate vehicle-catalogue item (reached via the header button and homepage hero CTAs).
3. **Contact** — phone (tel:), mobile/WhatsApp (wa.me), email (mailto:), Ashby De La Zouch, Leicestershire, England; Mon–Sat 9.00–17.00, Sunday closed.
4. **Legal & company** — Privacy Policy, Cookie Policy, Terms & Conditions; VAT No 980 6442 04; Company Reg No 7053726.

Bottom bar: `© {year} JFXM Exports. All rights reserved.` (Legal entity name CLIENT TO CONFIRM.)
All footer contact data comes from the Sanity Site Settings singleton.

## 7. Homepage Layout Rules

- H1 communicates used commercial vehicles + export in plain words; no slogan-only hero.
- Hero photo must be a real JFXM vehicle (CLIENT TO CONFIRM asset); dark scrim overlay to guarantee text contrast (≥4.5:1).
- Exactly two hero CTAs: **View Vehicles** (primary, routes to the catalogue) and **Featured Vehicles** (secondary, scrolls to/links directly to the featured vehicles section, §8). Desktop: side by side, "View Vehicles" first. Mobile (<768px): stacked vertically per §4. At every width "View Vehicles" uses primary button styling (§20) and remains the visually dominant of the two.
- No stats/counters unless client supplies verified figures.
- The homepage must never render the full catalogue; the latest-vehicles query is capped at 8 server-side.
- One general enquiry entry point only (contact strip linking to `/contact-us` + phone/WhatsApp); no embedded duplicate contact form on the homepage.

## 8. Latest-Added Vehicle Section

This section is the target of the hero's "Featured Vehicles" CTA (§7) — it carries an anchor (e.g. `id="featured-vehicles"`) so the CTA can scroll to it on the homepage or link to it directly (`/#featured-vehicles`) from elsewhere. No separate, additional "featured vehicles" section is introduced; the featured-first ordering below already surfaces them here.

- Title: "Latest Trucks In Stock". Subline optional.
- Query: newest first by `publishedAt`, `status == "available"` only (never sold; reserved excluded here), limit 8, minimum 4 shown — if fewer than 4 available vehicles exist, show however many exist with no layout breakage.
- Featured override: vehicles flagged `featured` sort to the front of this section.
- Grid: 1 col mobile / 2 tablet / 4 desktop (2×2 rows if 8).
- Cards identical to catalogue cards (§11) — no special variant.
- Section footer: centred "View All Trucks →" button to `/used-trucks-for-sale`.

## 9. Full Vehicle Catalogue Design

`/used-trucks-for-sale`

1. Page header: H1 "Used Trucks For Sale", one-line intro (export + UK), phone/WhatsApp quick links.
2. Toolbar: search input, result count ("Showing 12 of 43 trucks"), sort select. Mobile: sticky "Filters & Sort (n)" button showing active-filter count.
3. Desktop filter sidebar / mobile filter sheet (§10).
4. Results grid: 1/2/3 columns (mobile/tablet/desktop), cards per §11.
5. Numbered pagination (§10.4).
6. Sold section rule: available and reserved vehicles list first by default; sold vehicles are excluded from the default view and appear only under an explicit "Recently sold" filter/toggle (retention window CLIENT TO CONFIRM — recommend 60–90 days).
7. URL state: search, filters, sort and page serialise to query params; rendered server-side for SEO.

## 10. Vehicle Filters & Sorting

### 10.1 Search

Free-text, matches make, model, title, body type, stock number. Debounced 300ms; server-queried; "No trucks match your search" empty state with a Clear button.

### 10.2 Filters (derived from Sanity data, never hard-coded lists)

- **Make** — checkbox list with counts (Scania, Volvo, DAF…).
- **Body type** — checkbox list (Tipper, Midlift, Flatbed, Curtainsider…). Values from a controlled Sanity taxonomy so filters stay clean.
- **Transmission** — Automatic / Manual.
- **Year** — min/max selects.
- **Price** — min/max inputs or banded select ("Under £10k", "£10–20k", "£20k+"); POA vehicles appear in all price views, labelled POA.
- **Status** — default Available + Reserved; "Include recently sold" toggle.
- **Axle configuration** (8x4, 6x2, 4x2) — recommended addition; CLIENT TO CONFIRM they can supply this per vehicle.

Behaviour: multiple selections within a facet OR together; facets AND together. Active filters render as removable chips above the grid plus "Clear all". Filter counts show how many results each option yields.

### 10.3 Sorting

- Newest first (default)
- Price: low → high
- Price: high → low (POA items sort last in both price orders)
- Year: newest first
- Year: oldest first

### 10.4 Pagination

Numbered pagination (not infinite scroll — better for SEO, sharing and footer reachability). 12 per page. `rel="prev/next"` semantics via links, scroll to top of results on page change, page number in URL.

## 11. Vehicle-Card Anatomy

Fixed structure, top to bottom:

1. **Image** — 4:3, primary photo, `object-cover`, lazy-loaded (`next/image` with `sizes`), grey placeholder with truck glyph if missing.
2. **Status badge** — top-left overlay (§22); omitted when Available (badges only for Reserved / Sold to reduce noise) — _decision:_ show "Available" too if client prefers explicit labelling (CLIENT TO CONFIRM).
3. **"New in" badge** — top-right, auto-applied for vehicles published within the last 14 days.
4. **Title** — `{Year} {Make} {Model}` e.g. "2016 Scania P410" (H3, max 2 lines, ellipsis).
5. **Subtitle** — body type + axle config: "8x4 Alloy Body Tipper".
6. **Spec chips row** — up to 4: year/plate, transmission, mileage (if known), colour.
7. **Price row** — price large + bold ("£17,950") with qualifier microcopy beneath ("VAT-free for export" / "+ VAT in UK" — exact wording CLIENT TO CONFIRM); or "POA — contact us".
8. **Stock number** — small, muted: "Stock #2458".
9. Entire card is one link to the detail page (single `<a>` wrapping, with a visible "View details →" text affordance at the bottom). No mailto links anywhere.

Sold cards: image at 60% opacity + Sold badge; still clickable (detail page shows sold state).

## 12. Individual Vehicle-Detail Page

`/used-trucks-for-sale/[slug]` — top to bottom:

1. **Breadcrumbs**: Home / Used Trucks For Sale / {Vehicle title} (with `BreadcrumbList` schema).
2. **Title block**: H1 "{Year} {Make} {Model} {Body type}", status badge inline, stock number, registration (CLIENT TO CONFIRM whether plates should be displayed publicly or masked).
3. **Gallery** (§13).
4. **Price panel** (right column desktop / below gallery mobile):
   - Price (largest text on page) + VAT/price qualifier line.
   - Status line ("In stock — available for export", "Reserved", "Sold").
   - CTA stack: **Enquire About This Vehicle** (primary, scrolls/routes to enquiry form with vehicle attached), **WhatsApp** (pre-filled message: "Hi, I'm interested in the {title}, stock #{stockNumber} — {url}"), **Call +44 (0) 1530 589 033**.
   - Microcopy: opening hours; "Viewing strictly by appointment only."
5. **Key specifications** — definition-list grid: Year/Plate · Make · Model · Body type · Axle config · Transmission · Mileage (km) · Colour · Registration · Stock No. Empty fields are omitted, never shown blank.
6. **Description** — portable text from Sanity.
7. **Features** — bulleted checklist (from a string-array field), two columns on desktop.
8. **Export information** — reusable CMS block: VAT-free export terms, delivery to UK port included, RoRo/container options, FOB/CIF note, documents couriered — with link to FAQs. Content CLIENT TO CONFIRM (single source of truth in Site Settings, not per-vehicle).
9. **Enquiry form** — inline on the page, vehicle pre-attached (journey in [01-product-requirements.md §6](01-product-requirements.md)).
10. **Related vehicles** — up to 4 available vehicles, same make or body type, excluding current; horizontal scroll on mobile, grid on desktop; hidden if no matches.

Sold/reserved variants per [01-product-requirements.md §9](01-product-requirements.md). Unpublished/unknown slug → custom 404: "This truck is no longer listed" + link to catalogue + phone/WhatsApp.

## 13. Vehicle Image-Gallery Behaviour

- **Data**: ordered image array from Sanity; first image = primary/card image; alt text per image (default to vehicle title + view descriptor).
- **Layout desktop**: large stage image (4:3) + thumbnail strip below; click thumbnail to swap; arrows + keyboard ←/→; counter "3 / 18".
- **Layout mobile**: edge-to-edge swipeable carousel (scroll-snap), counter overlay, thumbnails as a horizontal strip.
- **Lightbox**: tapping stage opens full-screen viewer — pinch-zoom on touch, arrows/Esc on desktop, focus-trapped, close button ≥44px. Implemented as an accessible dialog.
- **Performance**: `next/image` with Sanity's image CDN (`?w=&auto=format` — AVIF/WebP), stage image `priority`, rest lazy; thumbnails ~120px; stage ~1200px max; blur-up placeholders via Sanity LQIP metadata.
- No autoplay, no forced animation beyond swipe/fade ≤200ms.

## 14. FAQ Experience

- Grouped accordion, groups (from current content): **Buying & Vehicle Condition**, **Shipping & Delivery**, **Pricing, VAT & Payment**, **Documents & Terms (FOB/CIF)**. Groups and Q&As are fully CMS-managed (order controllable).
- Accordion items: disclosure pattern with proper button semantics (`aria-expanded`, `aria-controls`); one-tap open; multiple can be open; chevron rotation ≤200ms.
- Each answer supports portable text (links, bold) — e.g. FOB/CIF answer links to contact.
- Anchor links per question (`/faqs#vat`) for sharing and internal linking from vehicle pages.
- Existing eight answers migrated with grammar corrected, meaning unchanged (final copy CLIENT TO CONFIRM).
- `FAQPage` structured data.
- Closing CTA: "Can't find your answer? Call, WhatsApp or send us a message."

---

## 15. Colour Palette (hex)

Practical, high-contrast, industrial. No gradients as decoration.

| Token        | Hex                                        | Use                                                        |
| ------------ | ------------------------------------------ | ---------------------------------------------------------- |
| `navy-900`   | `#0F2438`                                  | Headings, footer background, primary text on light         |
| `navy-800`   | `#16324C`                                  | Header background (if dark header chosen), hero scrim base |
| `navy-700`   | `#1F4160`                                  | Primary button background                                  |
| `navy-600`   | `#2A567E`                                  | Primary button hover, links                                |
| `slate-600`  | `#4A5A6A`                                  | Secondary text                                             |
| `slate-400`  | `#8494A3`                                  | Muted text, placeholders (large text only)                 |
| `slate-200`  | `#D5DCE2`                                  | Borders, dividers                                          |
| `slate-100`  | `#E9EDF1`                                  | Card borders, input borders                                |
| `grey-50`    | `#F5F7F9`                                  | Section alternate background                               |
| `white`      | `#FFFFFF`                                  | Base background, card surfaces                             |
| `amber-500`  | `#E8930C`                                  | Accent: highlights, "New in" badge, focus on dark          |
| `amber-600`  | `#C67A05`                                  | Accent hover / text-on-white accent (≥4.5:1)               |
| `green-700`  | `#1E7A46`                                  | Available status                                           |
| `green-50`   | `#E8F5EE`                                  | Available badge background                                 |
| `orange-700` | `#B45309`                                  | Reserved status                                            |
| `orange-50`  | `#FDF1E3`                                  | Reserved badge background                                  |
| `red-700`    | `#B42318`                                  | Sold status, error text                                    |
| `red-50`     | `#FBEAE8`                                  | Sold badge background, error background                    |
| `focus`      | `#1F4160` (light bg) / `#F5B942` (dark bg) | 2px focus rings                                            |

Rules: body text `navy-900` on white (≈14.9:1). All text/background pairs ≥4.5:1 (large text ≥3:1). Amber is never used for body text or as a text-on-white colour below `amber-600`. Status colours never rely on colour alone (badges always carry a text label).

## 16. Font Families

- **Headings & display: Barlow** (weights 500/600/700, incl. Semi Condensed option for large display if tighter fitting is needed). Industrial without being themed; free (Google Fonts) and self-hostable via `next/font`.
- **Body & UI: Inter** (400/500/600). Highly legible at small sizes, excellent numerals for prices/specs; enable `font-feature-settings: "tnum"` on price and spec-table contexts.
- **Fallback stack**: `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`.
- Load via `next/font/google` (self-hosted, `display: swap`, subsets `latin`). Two families, five weight files max.

## 17. Type Scale

Base 16px, ratio ≈1.25 with pragmatic rounding. Sizes in rem (px):

| Token      | Size                                | Use                                    |
| ---------- | ----------------------------------- | -------------------------------------- |
| `display`  | 3rem (48) / mobile 2.25rem (36)     | Homepage hero H1                       |
| `h1`       | 2.25rem (36) / mobile 1.75rem (28)  | Page titles                            |
| `h2`       | 1.75rem (28) / mobile 1.5rem (24)   | Section titles                         |
| `h3`       | 1.375rem (22) / mobile 1.25rem (20) | Card titles, subsection heads          |
| `h4`       | 1.125rem (18)                       | Minor heads, form section titles       |
| `body-lg`  | 1.125rem (18)                       | Intro paragraphs, lead copy            |
| `body`     | 1rem (16)                           | Default body, inputs, buttons          |
| `body-sm`  | 0.875rem (14)                       | Spec chips, meta, captions             |
| `caption`  | 0.75rem (12)                        | Stock numbers, legal microcopy, badges |
| `price-lg` | 1.75rem (28)                        | Detail-page price                      |
| `price`    | 1.25rem (20)                        | Card price                             |

## 18. Line Heights & Font Weights

| Context                 | Line height | Weight                                       |
| ----------------------- | ----------- | -------------------------------------------- |
| display / h1            | 1.1         | Barlow 700                                   |
| h2 / h3                 | 1.2         | Barlow 600                                   |
| h4                      | 1.3         | Barlow 600                                   |
| Body copy               | 1.6         | Inter 400                                    |
| body-lg intro           | 1.55        | Inter 400                                    |
| UI labels, nav, buttons | 1.2–1.3     | Inter 500–600                                |
| Prices                  | 1.1         | Inter 600 (tnum)                             |
| Badges / caption        | 1.2         | Inter 600, badges uppercase +0.04em tracking |

Headings: no letter-spacing; never justify text; paragraph max-width ~68ch.

## 19. Spacing System

4px base scale (Tailwind default): 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96.

- Section vertical padding: 64px desktop / 48px mobile (96px for hero).
- Card internal padding: 16px; grid gaps: 16px mobile, 24px desktop.
- Form field vertical rhythm: 20px between fields, 32px between field groups.
- Container: `max-w-7xl` (1280px), px-4 mobile / px-6 tablet / px-8 desktop.
- Radii: 8px cards & inputs, 6px buttons & badges, 12px sheets/modals. Consistent — no mixed pill/square styling.
- Shadows: cards `0 1px 3px rgb(15 36 56 / 0.08)`; hover `0 4px 12px rgb(15 36 56 / 0.12)`; nothing heavier.

## 20. Button Styles

All: Inter 600, 6px radius, min-height 48px (44px for compact contexts), px-6, focus-visible ring 2px offset 2px, transition ≤150ms (color/shadow only), `disabled` = 50% opacity + no pointer events, loading = spinner replaces label with `aria-busy`.

| Variant               | Default                                                          | Hover        | Use                                                  |
| --------------------- | ---------------------------------------------------------------- | ------------ | ---------------------------------------------------- |
| **Primary**           | `navy-700` bg, white text                                        | `navy-600`   | Enquire, View All Trucks, Submit                     |
| **WhatsApp**          | `#1DAA61` bg (WhatsApp brand green), white text + WhatsApp glyph | darken 8%    | WhatsApp CTAs only — never used for anything else    |
| **Secondary**         | white bg, `navy-700` text, 1.5px `navy-700` border               | `grey-50` bg | Sell Your Truck (paired with primary), Clear filters |
| **Ghost**             | transparent, `navy-600` text                                     | underline    | Tertiary links-as-buttons ("View details →")         |
| **Destructive-quiet** | `red-700` text ghost                                             | red-50 bg    | Remove photo upload only                             |

Icon buttons (call icon in header): 44×44 min, `aria-label` required. Full-width buttons on mobile forms and sticky bars.

## 21. Input & Form Styles

- Field: white bg, `slate-100` border 1.5px, 8px radius, 12px 14px padding, 16px text, min-height 48px.
- Label: always visible above the field (never placeholder-only), Inter 500, `navy-900`; required marker `*` with `aria-required` — and a "\* required" legend at form top.
- Placeholder: `slate-400`, example-style ("e.g. Volvo FH4"), never instructions.
- Focus: border `navy-600` + 2px ring.
- Error: border `red-700`, message below in `red-700` 14px with warning icon, `aria-describedby` wiring; validate on blur + on submit, re-validate on change once errored.
- Success (post-submit): green confirmation panel with next-step copy.
- Selects: native elements styled to match (mobile-friendly); custom chevron.
- Textarea: min 4 rows, resizable vertically.
- Checkboxes: 20px, radius 2px, label clickable, 44px row hit area.
- Autocomplete/inputmode: `name`, `email`, `tel` + `inputmode="tel"`, `postal-code` etc.
- File upload: bordered dashed drop zone, tap-to-browse on mobile, thumbnail previews with remove.
- Turnstile widget placed above submit; on failure show human-readable retry message.

## 22. Badges

Uppercase 12px Inter 600, 6px radius, 4px 10px padding, always text + colour (never colour alone):

| Badge         | Style                            | Where                                                                                                                             |
| ------------- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Available** | `green-700` on `green-50`        | Detail page status line; cards (optional per §11.2)                                                                               |
| **Reserved**  | `orange-700` on `orange-50`      | Card overlay + detail                                                                                                             |
| **Sold**      | white on `red-700`               | Card overlay + detail                                                                                                             |
| **New in**    | `navy-900` on `amber-500`        | Cards ≤14 days from publish                                                                                                       |
| **Featured**  | `navy-700` on `slate-100`        | Optional, homepage/catalogue if client wants it visible (CLIENT TO CONFIRM — featuring may be a purely internal ordering control) |
| **POA**       | `navy-900` on `grey-50` bordered | Price position when no numeric price                                                                                              |

Card overlay badges sit top-left with 8px inset and a subtle shadow for legibility over photos.

## 23. Cards

- **Vehicle card** (§11): white surface, `slate-100` 1px border, 8px radius, image bleeds to card edges (top radius clipped), content p-4. Whole card is a link; hover lift per §2; focus-visible ring on the card.
- **Info/service card** (homepage strip): icon (24px, `navy-700`), h4, one line of body-sm; `grey-50` surface, no border.
- **Contact details card**: white, bordered, rows of icon + label + value (each value a working link).
- **Attached-vehicle summary card** (enquiry form): horizontal — 96px thumbnail, title, stock no, price; `grey-50` bg; read-only.
- **Related-vehicle card**: identical to vehicle card, smaller title.
- All cards equal-height in their grid rows (flex column, price row pinned to bottom).

---

## 24. Suggested Headings & CTA Copy

All copy below is draft for client sign-off; anything asserting a fact is CLIENT TO CONFIRM.

- **Home hero H1**: "Used Trucks for Sale in the UK & Worldwide Export"
- Hero subline: "Quality used commercial vehicles, inspected and prepared for export or UK use." _(inspection claim per current site — CONFIRM)_
- Hero CTAs: "View Vehicles" (primary) / "Featured Vehicles" (secondary)
- Latest section: "Latest Trucks In Stock"
- Export section: "How Export Buying Works"
- Sell banner: "We Buy Trucks, Trailers & Plant" → "Get a Price for Your Truck"
- Catalogue H1: "Used Trucks For Sale"
- Detail CTA stack: "Enquire About This Vehicle" / "WhatsApp Us" / "Call +44 (0) 1530 589 033"
- Enquiry success: "Thanks — your enquiry has been sent."
- Sell page H1: "Sell Your Truck" · sub: "We buy commercial trucks, trailers and pickups. Tell us what you have."
- Sell submit: "Send My Truck Details"
- FAQs H1: "Frequently Asked Questions" · closing CTA: "Can't find your answer? Talk to us."
- About H1: "About JFXM Exports"
- Contact H1: "Contact Us" · form submit: "Send Message"
- Empty catalogue: "No trucks match your filters." / button "Clear filters"
- Sold detail: "This truck has sold — see similar trucks below."

Tone: direct, concrete, first person plural, no exclamation marks, no marketing superlatives ("best", "leading") unless evidenced.

## 25. Trust Signals

Use only verifiable signals:

- **Verifiable now**: VAT number, Companies House registration number (link it to the Companies House record), physical location (town/county), landline + named opening hours, appointment-only viewing policy (signals a real yard), director's name (CONFIRM), established Facebook/LinkedIn presence (link), stock numbers on every vehicle, clear VAT/export pricing statements, honest Sold/Reserved labelling, dated "new in" stock.
- **Strongest implicit signal**: abundant, high-quality, current photographs of real stock — invest here over any copywriting.
- **CLIENT TO CONFIRM before use**: years trading, export destinations served, testimonials (need named, permissioned sources), shipment/loading photos, association memberships, Google Business Profile reviews.
- **Prohibited**: invented counters ("500+ trucks sold"), stock badges ("Trusted by…"), fake urgency, fabricated reviews.

## 26. Component Inventory

Layout: `SiteHeader`, `MobileNavSheet`, `SiteFooter`, `Container`, `Section`, `Breadcrumbs`, `SkipLink`, `StickyMobileActionBar`.
Vehicle: `VehicleCard`, `VehicleGrid`, `LatestVehicles`, `RelatedVehicles`, `StatusBadge`, `NewInBadge`, `PriceDisplay`, `SpecChip`, `SpecTable`, `FeatureList`, `ExportInfoBlock`, `VehicleGallery`, `GalleryLightbox`, `AttachedVehicleSummary`.
Catalogue: `CatalogueToolbar`, `SearchInput`, `FilterSidebar`, `FilterSheet`, `FilterGroup` (checkbox/range), `ActiveFilterChips`, `SortSelect`, `ResultCount`, `Pagination`, `EmptyResults`.
Forms: `TextField`, `SelectField`, `TextareaField`, `CheckboxField`, `PhoneField`, `FileUpload`, `TurnstileWidget`, `FormSection`, `FormErrorSummary`, `SubmitButton`, `SuccessPanel`, `EnquiryForm`, `SellTruckForm`, `ContactForm`.
Content: `Hero`, `ServiceCards`, `ExportSteps`, `SellBanner`, `AboutTeaser`, `ContactStrip`, `FaqAccordion`, `FaqCategoryNav`, `PortableTextRenderer`, `CtaPanel`.
Utility: `Button` (variants §20), `IconButton`, `Badge`, `Card`, `SkeletonCard`, `WhatsAppLink`, `TelLink`, `Analytics` events (enquiry submit, call click, WhatsApp click, sell submit).
