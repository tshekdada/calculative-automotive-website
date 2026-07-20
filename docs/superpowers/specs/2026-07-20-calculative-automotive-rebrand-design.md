# Calculative Automotive rebrand — design spec

**Date:** 2026-07-20 · **Status:** Approved (design phase) · **Supersedes:** the JFXM Exports product identity built in this repository through commit `ec1ada8`

## Background

This repository was built end-to-end for a business identified as "JFXM Exports": a UK-based, trucks-only commercial vehicle exporter. Four approved specification documents (`docs/01-product-requirements.md` through `docs/04-content-confirmation-list.md`), four ADRs, a Sanity content model, an embedded Studio, and a working catalogue + vehicle-detail UI were all built against that identity.

On 2026-07-20 the product owner supplied real marketing copy for the actual client: **Calculative Automotive**, a UK-based importer/exporter selling both cars and commercial trucks to buyers in Botswana, Zimbabwe, Namibia, and South Africa. The product owner confirmed this **replaces** JFXM Exports as the identity of this project — it is not a separate engagement, and the existing repository, Sanity project, and engineering foundation continue, rebranded and rescoped.

This spec defines the scope and shape of that rebrand, to be followed by an implementation plan (`superpowers:writing-plans`). It does not itself change any code or content.

## Source material

The product owner supplied the following raw copy (verbatim, lightly reformatted) as the basis for the new homepage and business identity:

> Quality vehicles. Honest pricing. Reliable service.
>
> At Calculative Automotive, we source and supply quality cars and trucks from the UK to Botswana and across Southern Africa. Every vehicle is carefully selected to give you value, reliability, and peace of mind.
>
> **Why Choose Us?** Quality inspected vehicles · Competitive prices · Secure buying process · Shipping and export assistance · Friendly customer support
>
> **Hero:** "Find Your Perfect Car or Truck" / "Quality Vehicles • Trusted Service • Worldwide Shipping" — CTAs: View Vehicles / Contact Us
>
> **Featured Vehicles:** SUVs, Sedans, Pickup Trucks, Commercial Trucks, Luxury Vehicles
>
> **Testimonials** (two, unattributed): "Excellent service from start to finish..." / "Professional, honest, and reliable..."
>
> **Request a Vehicle:** "Can't find what you're looking for? Tell us the make, model, year, and your budget, and our team will source the right vehicle for you."
>
> **Contact:** Phone +267 XXX XXX XXX · Email info@calculativeautomotive.co.uk · Mon–Fri 8:00 AM–5:00 PM, Sat 9:00 AM–1:00 PM
>
> **We Ship To:** 🇧🇼 Botswana · 🇿🇼 Zimbabwe · 🇳🇦 Namibia · 🇿🇦 South Africa

This is draft marketing copy, not a verified specification — §6 below defines what must be confirmed before any of it ships.

## Decisions made during brainstorming

Each captured with the reasoning given at the time:

1. **Vehicle specs: cars reuse the existing shared fields only.** No car-specific schema fields (doors, seats, boot space, body style) added now. Truck-only fields (`axleConfig`, `cabType`, `wheelbaseMm`, `grossVehicleWeightTonnes`) remain optional and simply stay blank for cars. Revisit only if the client asks for car-specific specs.
2. **Pricing stays GBP-only.** Vehicles are priced and sold in the UK; no indicative multi-currency conversion (BWP/ZAR/NAD) is added. Avoids conversion-rate risk and matches how the business actually prices.
3. **Route naming: `/vehicles-for-sale`** (not `/our-stock`), matching the client's own copy ("View Vehicles," "Featured Vehicles") and preserving the "-for-sale" SEO-intent suffix pattern the original IA used.
4. **Keep both seller-facing forms.** `/sell-your-truck` is renamed and kept (business buying stock from private sellers) _and_ a new `/request-a-vehicle` is added (customer asking the business to source a specific vehicle). These are different journeys with different intents, not a replacement of one by the other.
5. **Rename the repo, package, and (future) Vercel project** to a Calculative Automotive-style name now, rather than leaving them named after JFXM. GitHub redirects the old URL automatically, so this is low-risk.
6. **Full re-spec (Approach A), not a targeted patch.** The four approved spec documents get rewritten via the same audit discipline used to build them originally, rather than find-and-replace patching. Reasoning: this project has run on documentation-before-code the entire session (ADRs, the content-confirmation-list process, spec-before-build); a patch risks leaving JFXM-specific assumptions (UK-only VAT framing, truck-only FAQ content, trust-signal claims) uncaught in a document that's supposed to be the source of truth for a real client engagement.
7. **Visual identity (palette, type) is explicitly out of scope for this spec.** Nothing in the supplied copy specifies a palette or brand mark. Redesigning the visual identity is treated as a separate, later piece of work run through the frontend-design skill on its own — not folded into this content/architecture rebrand, to avoid scope creep in an already-large spec.

## Scope

### 1. Identity & naming

- Business name "Calculative Automotive" replaces "JFXM Exports" in: page titles, `generateMetadata` calls, `siteSettings.businessName`, footer copy, JSON-LD structured data (`Product`/`Offer`, and any future `LocalBusiness`/`AutoDealer` data).
- GitHub repository renamed `jfxm-exports-website` → `calculative-automotive-website`. `package.json` `name` field updated to match. Vercel project (not yet linked) named to match at link time.
- Visual identity (navy/amber palette, Barlow/Inter font pairing, spacing/radius tokens) is **retained structurally** for this rebrand. No hex or font changes in this pass.

### 2. Vehicle taxonomy

- No new document types and no new schema fields on `vehicle`.
- Five new `bodyType` taxonomy documents: SUV, Sedan, Pickup Truck, Commercial Truck, Luxury Vehicle — created the same way existing truck body types (Tipper, Flatbed, Curtainsider, etc.) already are. `bodyType` was already a free-reference taxonomy, not a hardcoded enum, so this requires no schema migration.
- Studio field descriptions for `axleConfig`, `cabType`, `wheelbaseMm`, `grossVehicleWeightTonnes` updated to note "(commercial trucks only)" so editors don't feel obliged to fill them for a car.
- The `make` taxonomy is unaffected — car and truck manufacturers coexist in the same reference list as they already would.

### 3. Routes & sitemap

| Route                                                        | Change                                                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `/`                                                          | Content rewritten; structure changes per §4                                                 |
| `/vehicles-for-sale`                                         | Renamed from `/used-trucks-for-sale`; same catalogue mechanics                              |
| `/vehicles-for-sale/[slug]`                                  | Renamed from `/used-trucks-for-sale/[slug]`; same detail mechanics                          |
| `/sell-your-vehicle`                                         | Renamed from `/sell-your-truck`; same seller-intake concept, copy rewritten for cars+trucks |
| `/request-a-vehicle`                                         | **New.** Bespoke sourcing-request form: make, model, year, budget, contact details          |
| `/faqs`, `/about-us`, `/contact-us`                          | Unchanged in shape; content rewritten for the new business                                  |
| `/privacy-policy`, `/cookie-policy`, `/terms-and-conditions` | Unchanged; legal entity name pending confirmation (§6)                                      |
| `/studio`                                                    | Unchanged                                                                                   |

Redirects `/used-trucks-for-sale*` → `/vehicles-for-sale*` and `/sell-your-truck*` → `/sell-your-vehicle*` are added to `next.config.ts` as a precaution, though this repository has not been deployed publicly under the JFXM name.

### 4. New homepage sections

Not present in the original JFXM design spec; present in the new copy:

- **Testimonials block on the homepage.** The `testimonial` schema already exists from Stage 2 with a `permissionConfirmed` boolean gate — this is a query/placement change (surface permission-confirmed testimonials on `/`), not a schema change. No testimonial ships until real, attributed, permissioned quotes replace the two unattributed ones in the source copy.
- **"We Ship To" flag/destination strip.** New `siteSettings.shippingDestinations` field: an array of `{ country: string, flag?: string }`. Renders as a strip near the footer or hero.
- **"Why Choose Us" bullets.** Maps directly onto the existing `siteSettings.homepageServices` array (already built in Stage 2) — re-authored copy, no structural change.

### 5. `/request-a-vehicle` and `/sell-your-vehicle`, at a routing level only

This spec places both routes in the IA and confirms they are distinct, kept journeys. Their field-level form design (validation, required fields, submission pipeline) is **not** designed here — it follows the same design pass JFXM's enquiry/sell forms would have, at the point that implementation slice is planned.

### 6. Content-confirmation-list carried forward

Same governance pattern as `docs/04-content-confirmation-list.md`. Nothing below ships without confirmation:

- Phone number is a literal placeholder (`+267 XXX XXX XXX`) — not usable as-is.
- `.co.uk` email domain for a Botswana-facing business is plausible (UK-registered exporter) but unverified — confirm this is the real, monitored inbox.
- The two supplied testimonials have no attributed name, company, or documented permission — cannot publish under the existing `permissionConfirmed` gate until resolved (real source, real permission, or drop them).
- No legal entity name, company registration number, or VAT-equivalent has been supplied — needed for footer/terms and for the existing `siteSettings.organisationLegalName` / `vatNumber` / `companyRegNumber` fields.
- Business hours given (Mon–Fri 8–5, Sat 9–1) have no stated Sunday closure or holiday policy — confirm explicitly, matching the rigor applied to JFXM's opening hours.
- Export/VAT wording: UK VAT zero-rating for exports outside the UK plausibly still applies (Botswana/Zimbabwe/Namibia/South Africa are all outside the UK), so the existing `priceQualifier` enum (`exportVatFree` / `plusVat` / `none`) is carried forward as structurally valid — but the actual wording buyers see must be confirmed, not assumed from the old UK-centric FAQ copy.
- Shipping/logistics claims ("shipping and export assistance," delivery timelines, methods) need the same evidence-based treatment JFXM's export-info block required — no invented claims.

### 7. Data & documentation migration

- Rewrite `docs/01-product-requirements.md`, `02-sitemap-and-user-journeys.md`, `03-design-specification.md`, `04-content-confirmation-list.md` for Calculative Automotive, following the same audit discipline used to write them originally.
- Update the foundation docs that currently defer to those four (`01-project-charter.md`, `06-cms-model.md`, `04-architecture.md`, etc.) with the same reconciliation-note pattern already used once in this project.
- Add a new ADR recording the rebrand decision, the reasoning captured in this spec, and a pointer back to this design document.
- Delete the 6 JFXM-branded sample vehicles seeded in the `development` Sanity dataset during the earlier UI review; reseed with car+truck sample data once the taxonomy changes (§2) land.
- Rewrite the `siteSettings` singleton content for Calculative Automotive's real fields once confirmed (§6).

### Explicitly out of scope

- Visual/palette redesign (deferred to a separate frontend-design pass).
- Implementation itself — this document defines _what_, not _how_; a `superpowers:writing-plans` plan follows.
- Detailed field-level design of `/request-a-vehicle` and `/sell-your-vehicle` beyond their existence and routing (§5).

## Open questions for the client (not blocking implementation start)

These do not block building the _structure_ described above, but block actually publishing content into it:

1. Real phone number and confirmation that the given email is monitored.
2. Legal entity name, company registration number, VAT-equivalent (if any) for footer/terms.
3. Real, permissioned, attributed testimonials (or explicit approval to launch without any).
4. Confirmed business-hours policy including Sunday/holiday closures.
5. Confirmed export/VAT wording applicable to UK→Botswana/Zimbabwe/Namibia/South Africa sales.
6. Confirmed shipping/logistics claims (methods, included services, timelines) with evidence.
