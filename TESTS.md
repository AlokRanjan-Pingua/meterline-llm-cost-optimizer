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

## Final local browser and performance checks — 2026-12-18
- Playwright smoke test against the compiled production server: PASS. Desktop input, reload persistence, deterministic results, independent mobile context, private-name sanitization, OG PNG, manual fallback; no page errors.
- Three PNG screenshots and 29-second video captured from actual local browser interactions.
- Lighthouse mobile against http://127.0.0.1:3101: Performance 100, Accessibility 100, Best Practices 100. This is **local production build** evidence, not the required deployed URL audit.
- Initial Lighthouse against public Vercel URL returned ERR_EMPTY_RESPONSE in Chromium; no valid scores for that attempt.
- Fourth synthetic lead request from the same IP returned HTTP 429; independent Neon count confirmed three saved synthetic leads and counter 3. No emails were sent.
- Gemini free-tier implementation and email timeout handling: lint, typecheck, 14/14 unit tests, production build all passed. Live provider credentials and email delivery have not been verified.

- First successful public URL Lighthouse run (GitHub Actions 50227142799): performance 78 (below 85), accessibility 100, best practices 96. Deferred Zod validation and separated public report encoding to remove validator from initial client bundle; repeated local smoke test PASS. Public rerun passed: 89 performance, 100 accessibility, 96 best practices. [CI run and audit artifact](https://github.com/AlokRanjan-Pingua/meterline-llm-cost-optimizer/actions/runs/50227395757). First contentful paint and largest contentful paint 1.1 s; speed index 1.5 s; total blocking time 430 ms; CLS 0. Both CI jobs completed successfully.

- An identical-code documentation-only push (run 50227574626) measured performance 72, accessibility 100, best practices 96; TBT varied to 1990 ms while LCP remained 1.0 s. The public workflow now uses three mobile runs, publishes every report and gates on the median to reduce runner variance. No scores are suppressed.
