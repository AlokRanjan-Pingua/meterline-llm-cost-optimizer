# Tests
Run npm test (Vitest).
- src/lib/__tests__/engine.test.ts: baseline; cheapest qualifying model; cache/batch non-overlap; frontier routing guard; capacity applies only on remainder; low spend honesty; unsupported batch; all catalog models bounded; annual/multiline totals.
- src/lib/__tests__/schema.test.ts: valid JSON; invalid negative/enum; provider mismatch; malformed fallback; public token strips names.
- npm run lint; npm run typecheck; npm run build.
- scripts/smoke.mjs: Playwright integration plan for local or deployed URL, persistence, public report, OG image, fallback. Requires a working Chromium installation. Browser execution, screenshots and Lighthouse remain pending if unavailable.

## Day 1 actual results
- 14/14 automated tests passed.
- Lint, typecheck, Next.js build passed after changing package type to ES module and using Next Link.
- Production homepage HTTP 200.
- Public report HTTP 200, sanitized name, OG and Twitter tags present; dynamic Open Graph endpoint HTTP 200 image/png (1200×630).
- POST intake with missing key returned HTTP 200 with clear manual fallback.
- Live browser calculation shows current $1,760/mo, optimized estimate $18/mo, annual estimate $20,901.
- Vercel runtime log query returned no error/fatal records in last 30 minutes.
- Browser screenshot automation local Chromium unavailable, download rejected. Lighthouse mobile and real API/lead/email verification pending.

## Production database integration — 2026-12-18
- Neon: all three tables present with RLS enabled; runtime role privileges verified independently.
- Live synthetic lead POST: status 200, saved true, emailed false. Independent SQL check: one matching synthetic lead and one rate-limit row. No real customer contact or email.
- Daily AI budget table initialized; actual reservation enforcement through a paid LLM request remains untested.
