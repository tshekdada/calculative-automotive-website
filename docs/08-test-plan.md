# Test plan

## Objectives

Demonstrate that the marketplace is correct, accessible, secure, performant,
observable, and operable across supported environments.

## Test levels

### Static quality

- Prettier formatting
- ESLint with zero warnings
- Strict TypeScript
- Dependency audit, dependency review, and CodeQL
- Architecture and import-boundary checks when modules are implemented

### Unit tests

Cover domain rules and pure behaviour:

- vehicle lifecycle and price presentation
- filter parsing and canonicalization
- enquiry and seller validation
- CMS-to-domain mapping
- typed error mapping and redaction

### Integration tests

Exercise real boundaries with controlled test systems:

- Sanity queries, projections, mapping, and invalid data
- Resend request construction and failure mapping
- webhook signature verification and cache invalidation
- rate limiter and bot-verification adapters
- Server Actions and Route Handlers

### End-to-end tests

Critical journeys:

1. Browse, filter, clear filters, and paginate inventory.
2. Open a vehicle, inspect media/specifications, and submit an enquiry.
3. Recover from invalid, duplicate, rate-limited, and delivery-failure states.
4. Submit a sell-your-truck form, including photo uploads.
5. Navigate and complete journeys with keyboard only.
6. Confirm reserved and sold vehicle behaviour, including the recently-sold
   toggle and the sold detail-page state.
7. Confirm preview content is isolated from public traffic.

## Cross-functional testing

### Accessibility

- Automated checks on representative routes
- Keyboard and focus-order review
- Screen-reader checks for navigation, filters, galleries, forms, errors, and
  status updates
- 200% zoom, reflow, contrast, reduced motion, and touch target review

Automated accessibility checks do not replace manual testing.

### Performance

- Lighthouse CI or equivalent budgets on preview deployments
- Core Web Vitals collection in production
- Image sizing and format verification
- Route bundle and client-component review
- Slow network and external-service degradation tests

### Security and privacy

- Input fuzzing and boundary validation
- CSRF, rate-limit, bot, replay, and idempotency tests
- Webhook signature and open-redirect tests
- Authorization tests at every protected boundary
- Personal-data redaction checks for logs, errors, analytics, and traces
- Dependency and source scanning

### Compatibility

Define the supported browser and device matrix before UI implementation. At
minimum, test current stable versions of major evergreen browsers and
representative iOS and Android devices.

## Environments and data

Tests use synthetic data only. Preview uses a non-production CMS dataset and
non-production delivery configuration. No production personal data is copied
into development or CI.

## CI gates

Every pull request must pass:

- formatting
- lint
- type checking
- unit/integration tests and coverage
- production build
- dependency review
- CodeQL

The configured coverage floor is 80% for lines, statements, functions, and
branches. Coverage is a guardrail, not a substitute for meaningful assertions.

## Defect severity

| Severity | Meaning                                              | Launch effect                |
| -------- | ---------------------------------------------------- | ---------------------------- |
| Critical | Exploitation, data loss, or core journey unavailable | Blocks release               |
| High     | Major journey, accessibility, or reliability failure | Blocks release               |
| Medium   | Material issue with a safe workaround                | Requires explicit acceptance |
| Low      | Minor issue with limited impact                      | May be scheduled             |

## Exit criteria

- All CI gates pass.
- No unresolved critical or high defects.
- Critical journeys pass in the supported matrix.
- Accessibility and performance targets are met.
- Monitoring, alerting, rollback, and recovery checks pass.
- Product owner accepts documented residual risks.
