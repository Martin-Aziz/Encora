# Decisions

## Assumptions

1. The initial implementation should start with a vertical slice rather than the full messaging surface. This gives a working foundation faster and keeps the first verification loop small.
2. The spec's named stack is authoritative for implementation direction: Next.js 14 + React + TypeScript on the frontend, Go 1.22 + Fiber on the backend, PostgreSQL and Redis for persistence and real-time support, and Cloudflare R2 for media.
3. Federation, native mobile apps, voice/video, and payments remain post-MVP because the spec marks them as out of scope for the advanced MVP.
4. The first slice should prove repository structure, frontend landing page quality, backend health checks, and containerized local startup before crypto and messaging depth expand.

## Alternatives Considered

| Decision | Alternatives | Rationale |
| --- | --- | --- |
| Monorepo | Separate repos | Shared contracts, docs, and CI are simpler while the product is still being shaped. |
| Next.js app router | Vite SPA | The spec calls for SEO-friendly landing pages and a PWA shell. |
| Fiber backend | Express / FastAPI | The spec explicitly names Go 1.22 + Fiber for the core API. |

## Scope Boundary

The implementation starts with:

- landing page
- auth and app shell scaffolding
- backend health endpoint
- shared schema and configuration surface
- dockerized local runtime

The implementation explicitly defers:

- federation
- native mobile apps
- voice and video calls
- payment integration
- advanced AI agents
