# Project charter

> The approved product specification set —
> [01-product-requirements.md](01-product-requirements.md),
> [02-sitemap-and-user-journeys.md](02-sitemap-and-user-journeys.md),
> [03-design-specification.md](03-design-specification.md), and
> [04-content-confirmation-list.md](04-content-confirmation-list.md) — governs
> detailed scope, behaviour, and content. This charter remains the authority on
> objectives, stakeholders, and governance.

## Purpose

Create a trusted, accessible commercial vehicle marketplace for JFXM Exports
that helps buyers discover suitable stock and submit qualified enquiries while
giving the business a maintainable content and sales workflow.

## Objectives

- Present current vehicle inventory accurately and professionally.
- Generate measurable, high-quality buyer enquiries.
- Accept structured sell-your-vehicle submissions.
- Give non-technical staff controlled ownership of inventory content.
- Establish a secure, observable, and maintainable production platform.
- Support organic discovery through fast, crawlable, structured content.

## Success measures

- Inventory and vehicle detail pages meet agreed performance and accessibility
  budgets.
- Enquiries can be attributed to a vehicle and delivered reliably.
- Content staff can publish, update, and withdraw vehicles without engineering
  support.
- Production releases are repeatable, monitored, and reversible.
- No critical or high-severity unresolved security findings at launch.

Product conversion targets, response-time targets, and traffic targets must be
agreed with the business before implementation begins.

## Scope

### In scope

- Public inventory catalogue and individual vehicle details
- Search, filtering, sorting, and pagination
- Vehicle enquiry and sell-your-vehicle workflows
- About, FAQ, contact, privacy, and other supporting content
- Sanity CMS content management
- Transactional email through Resend
- SEO, analytics, accessibility, security, and observability
- Preview and production deployment on Vercel

### Out of scope for the initial release

- Online vehicle checkout or payments
- Buyer or seller accounts
- Auction functionality
- Finance underwriting
- Logistics tracking
- Native mobile applications
- A bespoke CRM

## Stakeholders

| Role           | Responsibility                                              |
| -------------- | ----------------------------------------------------------- |
| Business owner | Vision, budget, policy, and final acceptance                |
| Product owner  | Priorities, requirements, and acceptance criteria           |
| Content owner  | Inventory accuracy and editorial governance                 |
| Engineering    | Architecture, delivery, security, and operations            |
| Design         | Brand, interaction, responsive behaviour, and accessibility |
| Sales team     | Enquiry handling and workflow validation                    |

Named owners and escalation contacts must be recorded before launch.

## Constraints and assumptions

- The application uses Next.js, React, TypeScript, Sanity, Resend, Cloudflare
  Turnstile, and Vercel.
- Inventory data is editorially managed rather than synchronized from a dealer
  management system in the first release.
- Prices may be absent or shown as price-on-application.
- The marketplace may serve buyers in multiple countries, but the initial
  language is British English.
- Personal data collection must be minimized and governed by an approved
  retention policy.

## Governance

Work is delivered in small vertical slices through reviewed pull requests.
Consequential technical decisions require an ADR. Scope or policy changes that
affect cost, launch date, privacy, or architecture require product-owner
approval.

## Definition of done

A capability is done when its acceptance criteria, automated tests,
accessibility, security, analytics, documentation, observability, and
operational handling are complete—not merely when the interface renders.
