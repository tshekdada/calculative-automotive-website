# Handover

## Purpose

This document defines the information and access required to operate and evolve
the marketplace safely after delivery.

## Repository

- Default branch: `master`
- Runtime: Node.js 22 LTS
- Package manager: npm
- Primary commands:

```bash
npm ci
npm run dev
npm run check
npm run test:coverage
npm run build
npm start
```

The repository README, contribution guide, security policy, numbered project
documentation, and ADRs are the source of truth. Documentation changes follow
the same review process as code.

## Architecture summary

The system is a Next.js modular monolith. Routes compose domain feature modules;
vendor-specific Sanity and Resend implementations sit behind internal ports.
Server Components are the default, public content uses static generation or ISR,
and first-party form mutations use Server Actions.

Read [04-architecture.md](04-architecture.md) and the ADRs before changing
module boundaries or rendering strategy.

## Access register

Named owners must transfer and verify access to:

- GitHub repository and security settings
- Vercel team, project, domains, deployments, logs, and environment variables
- Sanity organization, project, datasets, roles, tokens, and webhook
- Resend account, domain, DNS, API keys, and delivery logs
- DNS and domain registrar
- Analytics, consent, error tracking, alerting, and status tools
- Operational and enquiry mailboxes

Do not place credentials in this document. Store them in the approved password
manager or deployment secret store.

## Environment register

For local, preview, and production, document:

- deployment identifier and URL
- CMS dataset
- email delivery mode and destination
- configuration owner
- secret rotation owner and date
- data retention and backup policy

`.env.example` lists variable names but never values.

## Routine operations

### Content

- Create, review, preview, and publish inventory.
- Update vehicle status promptly.
- Review broken links, missing media, and stale content.
- Verify webhook-driven revalidation after publication.

### Engineering

- Review Dependabot and security alerts.
- Keep Node.js, Next.js, React, and GitHub Actions supported and patched.
- Review performance, availability, delivery, and error dashboards.
- Test restore and rollback procedures on the agreed schedule.

### Sales

- Monitor enquiry destinations.
- Follow the response-time policy.
- Escalate missing, duplicate, or malformed enquiries without sharing personal
  data in public issues.

## Deployment and rollback

Production deploys from the protected default branch after required checks and
reviews. Verify critical journeys after deployment. Roll back to the previous
healthy Vercel deployment when application impact is active; separately assess
CMS or data changes before rollback.

See [OPERATIONS.md](OPERATIONS.md) for release and incident procedures.

## Incident handover

Provide:

- incident and escalation contacts
- dashboard and alert links
- known failure modes and safe mitigations
- vendor support routes
- recovery objectives
- most recent restore and rollback exercise results

Credentials, full form payloads, and personal data must not appear in incident
notes.

## Known decisions and open work

Review [01-project-charter.md](01-project-charter.md),
[01-product-requirements.md](01-product-requirements.md),
[04-content-confirmation-list.md](04-content-confirmation-list.md), and
[09-launch-checklist.md](09-launch-checklist.md). Outstanding policy decisions
must have named owners and target dates before implementation depends on them.

## Acceptance

Handover is complete when the receiving team can independently:

- install, test, build, and deploy the application
- publish and withdraw inventory
- trace a synthetic enquiry without viewing production personal data
- interpret dashboards and alerts
- rotate a credential
- roll back a deployment
- restore CMS content
- locate architecture, policy, and operational decisions

| Role              | Name | Date | Accepted |
| ----------------- | ---- | ---- | -------- |
| Delivering owner  |      |      |          |
| Engineering owner |      |      |          |
| Content owner     |      |      |          |
| Operations owner  |      |      |          |
