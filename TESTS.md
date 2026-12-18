# Tests

Run `npm ci` then `npm test` (Vitest). Lint: `npm run lint`. Types: `npm run typecheck`. Build: `npm run build`.

## Automated test inventory — 25 tests

All 13 engine tests are in `src/lib/__tests__/engine.test.ts`:

| Test | Covers |
|---|---|
| baseline matches token multiplication | Known $1,760 spend |
| chooses a qualifying lowest list price | Quality-aware cheapest eligible recommendation |
| caching correctly uses selected model and disjoint batch traffic | No double-counting, exact waterfall reconciliation |
| frontier never routes | Strict quality constraint |
| committed capacity is 20% of remaining cost | Discount applied only to remaining spend |
| cheap small workloads remain low-savings | Honest low-spend results |
| no batch on unsupported selected model | Requires unsupported model and zero batch savings; no vacuous pass |
| all catalog models produce bounded savings for every quality | Non-negative cost and exact savings attribution |
| annual and multiline sums | Aggregation and annualization |
| withholds savings when no cheaper model satisfies requested tier | Quality-floor guard |
| uses verified batch pricing and cache threshold for Haiku | Provider-specific cache and batch |
| uses official Mistral cache and Groq batch rates | Catalog regression |
| keeps two directly priced DeepSeek models rather than duplicate aliases | No fictional model |

All 7 schema and sharing tests are in `src/lib/__tests__/schema.test.ts`:

| Test | Covers |
|---|---|
| accepts validated JSON | Schema-valid intake |
| rejects negative and invalid enums | Invalid numeric and task fields |
| rejects provider/model mismatch | Semantic validation |
| malformed output falls back | Invalid JSON parser failure |
| public token removes workload names | Privacy and malformed report rejection |
| rejects a missing required field | Incomplete LLM output |
| creates unique public links for identical sanitized workloads | Unique IDs and equivalent decoded workload |

All 5 security tests are in `src/lib/__tests__/security.test.ts`:

| Test | Covers |
|---|---|
| trusts one verified Vercel IP | Valid platform-provided address |
| ignores proxy headers outside Vercel | No client-controlled fallback |
| groups missing and malformed IPs instead of trusting spoofed fallback | Shared unknown bucket |
| rejects oversized JSON bodies | Bounded stream parsing |
| accepts bounded JSON bodies and rejects malformed JSON | Valid and invalid body behavior |

`scripts/smoke.mjs`: Playwright integration check for local or deployed URL, persistence, public report and OG image, fallback. Requires working Chromium. Run with `BASE_URL` and `CHROMIUM_PATH` set; see script. The screenshot/demo evidence is from the actual earlier production build. Automated CI also tests mobile Lighthouse on the deployed URL.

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

## Live AI and email integration — 2026-12-18
- Two genuine Gemini extraction requests returned HTTP 200, including structured inferred fields in the incomplete-input case. Neon recorded 10 nominal cents in conservative budget reservations; this is not an actual bill. User confirmed the Gemini project has no billing enabled.
- A real authorized registered-recipient report submission returned saved:true and emailed:true. Independent Neon inspection found the matching lead and inbox verification confirmed the matching report link, sent by the Resend onboarding sender. Public report HTTP 200. Recipient and link omitted for privacy.
- Resend onboarding permits only the registered address. General customer email delivery remains unverified until a verified sending domain is configured.
- Three-run public Lighthouse run 50227753924: performance 71/100/100, median 100; accessibility 100 and best practices 96 on every run. All reports retained.

## Pricing and quality regression review — 2026-12-18
- Added four tests for below-floor workload guard, Haiku cache/batch rates, Mistral and Groq discounts, and direct DeepSeek model count.
- All estimates remain independent of the intake LLM and rely on static provider pricing plus explicitly heuristic quality tiers.

- Final local checks: 18/18 tests passed, lint, typecheck and production build passed.

## Final audit — 2026-12-18
- Code change CI run [50234256590](https://github.com/AlokRanjan-Pingua/meterline-llm-cost-optimizer/actions/runs/50234256590) passed both jobs. Performance 75/100/100 (median 100), accessibility 100 on all, best practices 96 on all. Following documentation-only run 50234419047 also green.
- Strengthened the unsupported-batch assertion and added missing-required-field and unique-public-link tests. Local test run passed 20/20.

## Security review — 2026-12-18
- Lint, typecheck, 25/25 unit tests and production build passed.
- Tightened trusted IP selection, added recipient-scoped email quota and configured anti-framing, nosniff, no-referrer and permissions policy headers. No database migration required. This is a targeted hardening check, not a comprehensive penetration test.
