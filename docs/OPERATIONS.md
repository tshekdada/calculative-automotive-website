# Operations

## Environments

| Environment | Source                   | Purpose                             |
| ----------- | ------------------------ | ----------------------------------- |
| Local       | Developer machine        | Development and tests               |
| Preview     | Pull request             | Review and integration verification |
| Production  | Protected default branch | Customer traffic                    |

Use separate CMS datasets and credentials where changes could affect production.
Grant credentials the least privilege needed and rotate them after personnel or
provider changes.

## Configuration

`.env.example` documents names, never real values. Vercel owns preview and
production secrets. `NEXT_PUBLIC_` values are public and must contain no secret
or personal information.

## Release

1. CI is green and required reviews are complete.
2. Database/CMS changes are backward compatible.
3. Monitoring and rollback expectations are documented in the PR.
4. Merge using squash merge.
5. Verify the production deployment and a representative critical journey.

Vercel's previous healthy deployment is the initial rollback mechanism. Data or
schema changes require a separate rollback plan.

## Incident response

1. Assess customer, data, and revenue impact.
2. Contain via rollback, feature disablement, or credential rotation.
3. Preserve relevant redacted logs and deployment identifiers.
4. Communicate status through the agreed internal channel.
5. Resolve, verify, and document follow-up actions.

Never paste credentials or personal data into issues, chat, or incident notes.

## Backups and recovery

Before launch, document Sanity export frequency, retention, restore ownership,
and a tested recovery objective. Email is a delivery channel, not the system of
record for enquiries.

## Launch gate

- Privacy notice, cookie behaviour, retention, and consent are approved
- Domain, DNS, TLS, redirects, sitemap, robots, and canonical URLs are verified
- Accessibility and performance budgets pass on representative devices
- Rate limits, abuse detection, error tracking, and alerts are live
- Restore and rollback procedures have been exercised
