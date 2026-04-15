# Encora

Encora is a privacy-first messaging platform with a web PWA, encrypted direct messaging, group chat, and self-host support.

## Current State

This repository now contains the first implementation slice:

- Next.js 14 frontend scaffold with a polished landing page
- Go 1.22 backend scaffold with a health endpoint
- shared TypeScript schema package for boundary validation
- Docker and environment setup for local development
- architecture decisions documented in `DECISIONS.md`

## Tech Stack

- Frontend: Next.js 14, React 18, TypeScript 5
- Backend: Go 1.22, Fiber v2
- Data: PostgreSQL 16, Redis 7
- Media: Cloudflare R2
- Testing: Vitest, Go test, Playwright

## Run Locally

1. Copy `.env.example` to `.env` and fill in secrets.
2. Install frontend dependencies in `frontend/`.
3. Start the backend API from `backend/`.
4. Run the frontend app from `frontend/`.

## Planned Next Steps

- auth endpoints and JWT refresh flow
- client-side key generation and secure storage
- conversation list and message send/receive
- group chat and file sharing
- export/delete flows and audit logging
# Encora