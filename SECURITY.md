# Security policy

## Reporting

Do not open a public issue for a suspected vulnerability. Contact the repository
owner privately with:

- the affected area and impact
- reproduction steps or a proof of concept
- any suggested mitigation

The owner should acknowledge a report within two business days and coordinate a
fix and disclosure timeline.

## Baseline

- Secrets are stored in local environment files or the deployment platform,
  never committed.
- Public environment variables are assumed visible to every browser.
- Inputs are schema-validated and output is encoded by the rendering framework.
- Authentication and authorization will be checked at every data/mutation
  boundary, not only in request proxying.
- Enquiry endpoints will require rate limiting, abuse controls, and minimal data
  retention before launch.
- Dependencies are scanned by Dependabot (version updates and vulnerability
  alerts).

See [docs/OPERATIONS.md](docs/OPERATIONS.md) for incident and release practices.
