# API specification

> The approved functional journeys for these contracts are
> [01-product-requirements.md §6–§8](01-product-requirements.md); where this
> document differs, that document governs. The bot-verification provider is
> Cloudflare Turnstile and the delivery provider is Resend.

## Status

This document defines the intended internal HTTP and mutation contracts. Exact
paths and schemas must be finalized with their first vertical slice. No public
general-purpose marketplace API is committed for the initial release.

## Conventions

- JSON uses UTF-8 and `application/json`.
- Timestamps use UTC ISO 8601.
- Money uses integer minor units and ISO 4217 currency codes.
- Identifiers are opaque strings.
- All input is schema-validated.
- Expected failures return stable machine codes and safe human messages.
- Correlation IDs are accepted or generated and returned in
  `X-Request-Id`.
- Responses containing personal data use `Cache-Control: no-store`.

## Error envelope

```json
{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Some submitted details need attention.",
    "fields": {
      "email": ["Enter a valid email address."]
    },
    "requestId": "opaque-request-id"
  }
}
```

Internal exception messages and vendor responses are never returned.

## First-party mutations

First-party forms should use Server Actions with progressive enhancement. Their
logical contracts are documented here so validation and tests remain transport
independent.

### Submit vehicle enquiry

Input:

```json
{
  "vehicleId": "optional-opaque-id",
  "name": "string",
  "email": "string",
  "phone": "optional-string",
  "country": "optional-string",
  "message": "string",
  "consent": true,
  "newStockOptIn": false,
  "idempotencyKey": "opaque-string",
  "botToken": "turnstile-token"
}
```

Enquiries against reserved vehicles are accepted with register-interest
semantics; enquiries against sold vehicles return `VEHICLE_UNAVAILABLE`.

Result codes:

- `ENQUIRY_ACCEPTED`
- `VALIDATION_FAILED`
- `RATE_LIMITED`
- `BOT_CHECK_FAILED`
- `VEHICLE_UNAVAILABLE`
- `DELIVERY_TEMPORARILY_UNAVAILABLE`

### Submit seller vehicle

Input includes contact details (name, email, phone required; company and
location optional), consent, a structured vehicle summary (make, model, and
year required; mileage, body type, axle configuration, gearbox, condition
notes, and asking price optional), and up to 8 photos (JPEG/PNG/HEIC, 10 MB
each, client-side compression before upload). Photo handling must enforce
count, size, and content-type limits server-side; storage, scanning, and
retention rules are finalized with the slice that implements uploads. Sellers
must never be told to email photos separately.

### Submit general contact message

Input includes name and email (required), phone (optional), a subject from a
fixed vocabulary (`general | buying | selling | shipping-export | other`),
message (required), consent, an idempotency key, and a Turnstile token. Result
codes match the enquiry contract minus `VEHICLE_UNAVAILABLE`.

## Route handlers

### `POST /api/webhooks/sanity`

Purpose: invalidate affected content after CMS publication.

Requirements:

- Verify the raw request body against the configured webhook secret.
- Reject stale or replayed requests where supported.
- Allow-list document types and identifiers.
- Invalidate the narrowest relevant cache tags.
- Return quickly and log only safe event metadata.

Responses:

- `202` accepted
- `400` malformed event
- `401` invalid signature
- `429` rate limited
- `500` unexpected processing failure

### Preview endpoints

Preview enable/disable handlers require an authenticated, time-limited secret
and an allow-listed destination. Open redirects are prohibited.

## Read access

Inventory reads are performed server-side through application services rather
than exposed as a public HTTP API. If an external API is later required, it
needs explicit versioning, authentication, quotas, cache rules, and a separate
compatibility commitment.

## Protection

- Rate limits are keyed using privacy-conscious, abuse-resistant signals.
- CSRF protection applies to cookie-authenticated mutations.
- CORS is deny-by-default; same-origin first-party calls need no broad policy.
- Request body and upload limits are explicit.
- Idempotency records expire according to a documented policy.
- Personal data is redacted from error tracking, logs, and traces.
