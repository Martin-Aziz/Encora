# Technical Debt

## Next.js 14 Security Advisory

The spec explicitly anchors the frontend on Next.js 14. The current scaffold therefore uses a 14.x release even though `npm audit` reports a runtime advisory against the package line.

### Rationale

- The product specification is stronger than the generic dependency upgrade suggestion.
- The current implementation does not yet use the vulnerable surfaces highlighted by the advisory, but the dependency still carries risk.

### Mitigation

- Keep the landing page and initial app shell free of image optimization and unsupported server component patterns.
- Re-evaluate the frontend major version once the stack constraint is relaxed or a compatible patched 14.x release is available.
- Track the upgrade explicitly before shipping anything beyond the initial MVP slice.

## Backend Scope

The backend still only exposes the health endpoint, but the application boundary now includes typed config, request IDs, structured logging, and a global error handler.

### Next Step

- add authentication, conversation, and media routes
- wire Redis and PostgreSQL once the data model lands
- add persistence repositories and service-layer abstractions when the first domain entities are introduced
