# 0005 — Sell Your Truck editorial copy lives on `siteSettings`

Date: 2026-07-20 · Status: Accepted

## Context

A review of CMS coverage against the approved sitemap
([02-sitemap-and-user-journeys.md](../02-sitemap-and-user-journeys.md)) found
that every route except one already has a schema home:

- Homepage, Contact details, Export information → `siteSettings` grouped tabs
  (decided in [0004](0004-content-model-completion.md#decisions), point 4).
- About Us, Privacy Policy, Cookie Policy, Terms and Conditions →
  `page` document type (title/slug/portable-text body).
- FAQs → `faqCategory` + `faq`.

`/sell-your-truck` has a form (fields stay in code, per the site's hybrid
CMS approach — structure and validation in code, editorial content in
Sanity) but its surrounding marketing copy has nowhere to live: the
headline ("We Buy Trucks – Sell Your Truck Now"), the proposition line
(buys trucks, trailers, pickups and plant; instant payment, fast
collection), and the seller confirmation message are all currently
hardcoded or unspecified. `page.ts`'s own scope is explicitly "About and
the legal pages" — extending it to a form page would blur that boundary.

Two page-adjacent ideas considered and rejected:

- **Export/Shipping page** and **Request a Vehicle page** — neither exists
  in the approved sitemap or product requirements. Adding schema for pages
  that aren't part of the approved product scope is a scope decision, not
  a modelling one, so it's out of scope here.
- **New `sellYourTruck` document type** — rejected for the same reason a
  fifth Studio menu entry was rejected in 0004: one more singleton
  fragments a small, mostly-static content set and adds another
  partial-publish surface for no owner-visible benefit.

## Decision

Add a `sellYourTruck` group to the existing `siteSettings` singleton,
matching the pattern already used for `homepage` and `export`:

- `sellHeading` (string, required) — page headline.
- `sellProposition` (portable text) — "what we buy" copy.
- `sellAcceptedTypes` (string array) — e.g. trucks, trailers, pickups,
  plant; rendered as a short list.
- `sellConfirmationMessage` (text) — shown/emailed to the seller after
  submission, mirroring `enquiryAutoReply`'s pattern.

Form fields, validation, photo-upload handling, and the Resend/Turnstile
submission flow stay in code — unchanged from
[01-product-requirements.md §7](../01-product-requirements.md).

## Consequences

- No new document type or Studio menu entry.
- `siteSettings` GROQ projections gain one more group of fields; no change
  to the adapter's shape-mapping approach.
- Content that is genuinely CLIENT TO CONFIRM (e.g. "instant payment"
  wording, if it can't be substantiated) is still gated by
  [04-content-confirmation-list.md](../04-content-confirmation-list.md) —
  this ADR only decides where the field lives, not what ships in it.
