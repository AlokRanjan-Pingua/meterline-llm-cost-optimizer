# Meterline — LLM Cost Optimizer
Meterline helps engineers and founders estimate the savings hidden in their text-model API workloads. It compares task-appropriate models and pricing levers without using an LLM for arithmetic; no account required.

## Quick start
Node 24 and npm required.
```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```
Open http://localhost:3000. For local API integrations copy .env.example to .env.local. Apply schema.sql to a dedicated Postgres database, then configure DATABASE_URL (server-only), IP_HASH_SECRET (random 32+ bytes), GEMINI_API_KEY (dedicated unbilled free-tier project only), RESEND_API_KEY, EMAIL_FROM (verified sender), and PUBLIC_URL. Without these, manual calculation and public reports still run; AI and lead saving fail safely. Deploy to Vercel using Next.js preset and set the same secrets using the private environment settings.

## Decisions
1. Next.js App Router rather than separate SPA/API: same-origin APIs and dynamic social images; more framework complexity.
2. Deterministic TypeScript engine and fixed catalog rather than LLM recommendations: auditability over automatic freshness.
3. Native semantic HTML/CSS rather than a dashboard template or chart library: smaller bundle, keyboard support; more deliberate design work.
4. Separate cache and batch traffic: conservative estimate rather than unsupported discount stacking.
5. Public self-contained sanitized URLs: no database required to share; longer links, no revocation, and pricing changes can update old estimates. Production scale should use immutable stored snapshots and opaque IDs.
6. Atomic pessimistic budget reservations rather than after-the-fact usage: no concurrency race, but unused allowance is not reclaimed.

## Screenshots & demo
Captured from an earlier local production build using the automated browser smoke test (not mocked designs); catalog prices and some numeric results may differ from the current release.
- [Desktop landing page](screenshots/01-landing.png)
- [Desktop savings results](screenshots/02-results.png)
- [Mobile public report](screenshots/03-mobile-report.png)
- [Dynamic social preview](screenshots/og-preview.png)
- [29-second walkthrough video](https://github.com/AlokRanjan-Pingua/meterline-llm-cost-optimizer/blob/main/demo/meterline-walkthrough.mp4), captured from actual scripted browser interactions in the local production build.

![Desktop landing](screenshots/01-landing.png)
![Results](screenshots/02-results.png)
![Mobile public report](screenshots/03-mobile-report.png)

## Limitations
Tier judgments need actual benchmark and user evaluation. DeepSeek publishes two current direct models; no fictional third model. Catalog is text-only, conservative short-context and peak-rate estimates. No real interviews or multi-day history have been fabricated.

## Live deployment
https://meterline-llm-cost-optimizer-ten.vercel.app — production deployment READY, homepage and public report returned HTTP 200; OG PNG returned 200; manual calculator verified through live browser. AI-off fallback verified. Real lead storage is verified, including rate limiting. Production Gemini extraction passed two genuine requests, including inferred fields. The user confirmed Gemini billing is disabled. Resend accepted one real report email and independent inbox verification confirmed receipt by the registered test recipient. The Resend onboarding sender is restricted to this account; a verified sending domain is still needed for unrestricted customer delivery. Local Lighthouse mobile: 100 performance, 100 accessibility, 100 best practices; deployed mobile audit passed: Performance 89, Accessibility 100, Best Practices 96 (see [green CI and Lighthouse artifact](https://github.com/AlokRanjan-Pingua/meterline-llm-cost-optimizer/actions/runs/50227395757)).

Backend provisioning: Supabase free project creation was rejected because the current account already has two active projects. No existing project was paused, deleted or upgraded. Neon Free was provisioned independently, with a PostgreSQL 17 database in US East and a dedicated limited application role. The production DATABASE_URL uses a pooled TLS connection and sensitive Vercel variables. Apply schema-app-role.sql after securely creating the restricted role. The deployed lead route returned HTTP 200 with saved:true, emailed:false; independent database inspection confirmed three synthetic QA leads in total and a rate-limit count of three (fourth attempt HTTP 429). No actual email was sent during that synthetic test; the later registered-recipient test succeeded.

Lighthouse single-run results vary on shared runner CPU; an identical-code repeat measured 72/100/96. See TESTS.md; CI now publishes all three runs and enforces median thresholds. Run [50227753924](https://github.com/AlokRanjan-Pingua/meterline-llm-cost-optimizer/actions/runs/50227753924) recorded performance 71/100/100 (median 100), accessibility 100 and best practices 96 throughout.
