# 0003 — Embed Sanity Studio in the Next.js application

Date: 2026-07-19 · Status: Accepted

## Context

The approved specification places the editorial Studio at `/studio` on the
same domain as the website. The Studio is a large client-side application,
while the site is Server Components by default. Sanity's dependency tree
cannot be evaluated inside the React Server Component graph.

## Decision

- The Studio is embedded at `/studio` via `next-sanity`'s `NextStudio`,
  isolated behind a dedicated `'use client'` boundary
  (`src/app/studio/[[...tool]]/studio.tsx`); the server page contributes only
  metadata (noindex) and viewport.
- All Studio configuration — schemas, desk structure, config — lives in
  `src/sanity/`. Root-level `sanity.config.ts` and `sanity.cli.ts` re-export
  it for the Sanity CLI.
- Site chrome lives in a `(site)` route group layout so the Studio renders
  full-viewport without the public header and footer.
- `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` are
  browser-visible by design (Sanity project ids and dataset names are public);
  tokens and webhook secrets remain server-only.
- The Vision (GROQ playground) tool is enabled in development only.
- The `siteSettings` singleton is protected: excluded from new-document
  templates and stripped of delete/duplicate actions.
- Studio origins must be registered as CORS origins on the Sanity project
  (`http://localhost:3000` is registered; the production and preview origins
  are added at deploy time).

## Consequences

- One deployment ships both site and Studio; no separate studio hosting.
- The Studio inherits the site's security headers; if a header ever breaks
  Studio behaviour, `/studio` needs a scoped exception rather than a global
  relaxation.
- The Sanity toolchain adds transitive npm audit findings (CLI-time paths:
  `adm-zip`, `js-yaml`, `uuid`, `smol-toml`). Accepted and monitored via
  Dependabot rather than forced overrides that risk breaking the Studio.
