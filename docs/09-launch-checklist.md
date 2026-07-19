# Launch checklist

## Product and content

- [ ] Scope and acceptance criteria are approved.
- [ ] Inventory content is accurate, complete, and owned.
- [ ] Contact details, opening hours, and company information are verified.
- [ ] FAQs and supporting content are reviewed.
- [ ] Available, reserved, and sold vehicle policies, including the
      sold-retention window, are approved.
- [ ] Every item in [04-content-confirmation-list.md](04-content-confirmation-list.md)
      is confirmed or removed from the build.
- [ ] Empty, error, loading, and unavailable states are reviewed.

## Legal and privacy

- [ ] Privacy, cookie, and terms content is approved.
- [ ] Lawful basis, consent wording, and retention periods are documented.
- [ ] Data processors and processing agreements are recorded.
- [ ] Cookie behaviour matches the approved consent model.
- [ ] Subject access and deletion procedures have named owners.
- [ ] No personal data is sent to logs or analytics.

## Accessibility and quality

- [ ] WCAG 2.2 AA review is complete.
- [ ] Keyboard and screen-reader critical journeys pass.
- [ ] Supported browser/device matrix passes.
- [ ] Automated test suite and production build pass.
- [ ] No critical or high-severity defects remain.
- [ ] Forms work without client-side JavaScript where required.

## SEO and performance

- [ ] Canonical URLs, metadata, and structured data are verified.
- [ ] `robots.txt` and XML sitemap reflect the production indexing policy.
- [ ] Redirects and unavailable-vehicle behaviour are tested.
- [ ] Social preview images and metadata are verified.
- [ ] Core Web Vitals and route budgets pass.
- [ ] Images are optimized with explicit dimensions and useful alt text.

## Security

- [ ] Dependency audit passes and Dependabot alerts are clear.
- [ ] Secrets are environment-scoped, least-privileged, and rotated if exposed.
- [ ] CMS webhooks and preview endpoints authenticate correctly.
- [ ] Rate limiting, bot protection, CSRF, and idempotency controls are tested.
- [ ] Security headers and production error responses are verified.
- [ ] Vulnerability reporting and incident contacts are active.

## Infrastructure and operations

- [ ] Production Vercel project, domain, DNS, and TLS are configured.
- [ ] Production CMS dataset, roles, webhook, and backup policy are configured.
- [ ] Production email domain, DNS records, sender, and delivery monitoring pass.
- [ ] Environment variables are validated in preview and production.
- [ ] Error tracking, structured logging, Web Vitals, dashboards, and alerts work.
- [ ] Enquiry delivery failure and retry handling are tested.
- [ ] Rollback and CMS restore procedures have been exercised.
- [ ] On-call and escalation ownership is documented.

## Deployment

- [ ] Release pull request is approved and CI is green.
- [ ] Data/schema changes are backward compatible.
- [ ] Launch window and stakeholder communication are agreed.
- [ ] A known-good deployment is available for rollback.
- [ ] Production smoke-test owner is assigned.

## Post-launch verification

- [ ] Home and inventory routes return expected production responses.
- [ ] Representative vehicle detail renders correctly.
- [ ] Enquiry and seller submissions complete end to end.
- [ ] Email reaches the intended monitored mailbox.
- [ ] Analytics contains expected non-personal events.
- [ ] Error rate, latency, and Core Web Vitals are healthy.
- [ ] Sitemap and robots files are publicly accessible.
- [ ] CMS publish-to-site invalidation works.

## Sign-off

| Area                 | Owner | Date | Status |
| -------------------- | ----- | ---- | ------ |
| Product              |       |      |        |
| Content              |       |      |        |
| Engineering          |       |      |        |
| Design/accessibility |       |      |        |
| Privacy/legal        |       |      |        |
| Operations           |       |      |        |
