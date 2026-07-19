# 0004 — Content model completion decisions

Date: 2026-07-19 · Status: Accepted

## Context

The Stage 2 brief listed requirements that differed from the previously
approved specification in several places. Each difference was resolved
deliberately with the product owner; this record documents the outcomes and
reasons.

## Decisions

1. **Vehicle status vocabulary is five values** —
   `comingSoon | available | reserved | sold | archived` (product-owner
   decision, 2026-07-19, superseding the earlier three-value set).
   `comingSoon` lets the owner tease incoming stock; `archived` models
   "past the sold-retention window: removed from all listings, detail page
   stays live with a 'no longer available' notice". The specification
   documents have been updated to match.
2. **No `navigation` document type.** The approved architecture keeps
   navigation order and structure in code (stability and accessibility);
   the owner edits content, not site structure. Product-owner decision,
   2026-07-19.
3. **Testimonial type exists, content is gated.** The schema requires a
   `permissionConfirmed` tick and carries do-not-invent guidance; no
   testimonial ships until the client provides evidenced quotes
   (see docs/04-content-confirmation-list.md).
4. **Single `siteSettings` singleton with grouped tabs** (Business details /
   Contact details / Homepage / Export information / SEO / Operations)
   instead of five separate Studio menu entries — one document keeps
   settings atomic and avoids partial-publish states.
5. **`images[]` with first-image-primary** instead of separate
   `mainImage` + `gallery` fields — one upload flow for the owner, ordering
   by drag, per the approved content model.
6. **Single `priceQualifier` field** (`exportVatFree | plusVat | none`)
   rather than both `vatStatus` and `priceQualifier` — they describe the
   same fact; two fields would drift.
7. **Type names stay `make` and `bodyType`** (not `vehicleMake` /
   `vehicleCategory`) — they match the approved model and live content;
   renaming would force a data migration with no owner-visible benefit.
8. **Currency is locked to GBP** — the field exists with a single `GBP`
   option and the adapter rejects other values; indicative EUR/USD display
   remains a pending client decision.
9. **Private production dataset.** Documents are private (assets remain
   public per Sanity's model). Consequence: production reads require
   `SANITY_API_READ_TOKEN` server-side; the local `development` dataset
   stays public so tokenless local work keeps functioning.

## Consequences

- The five-status lifecycle appears in the spec's state matrices; catalogue
  and detail behaviour per status is defined there.
- Production cannot render published content until the read token is
  configured in Vercel.
