# Build log
## Day 1 — 2026-12-18
**Hours worked:** Not tracked; record actual personal time before submission.
**Shipped today:** Initial AI-assisted implementation, pricing review, deterministic engine, UI, public report and API scaffolding, tests and CI definition.
**Learned:** Current DeepSeek has two directly priced models; cache and batch cannot blindly stack. Production build initially failed because npm initialized CommonJS; ESM fixed it.
**Stuck on:** Live backend credentials, provider test, browser screenshots, interviews, public repo and deployment verification.
**Tomorrow:** Run end-to-end smoke test, configure database and secrets, interview first user, refine model evidence.

Future entries must be written on their actual dates; do not backdate commits. If the assignment release differs, adjust the day number to the actual schedule.

Day 1 continuation: Vercel production deployed and live manual flow verified. Report and image HTTP 200; AI-off fallback checked. 14 tests passed, lint/typecheck/build passed. No runtime error/fatal logs in the checked 30-minute window. Chromium download blocked locally; live browser calculation passed, automated screenshot and Lighthouse evidence remain pending.

Day 1 backend continuation: isolated Neon Free project provisioned; schema applied, restricted runtime role verified (insert-only for leads; select/insert/update for budget/rate counters; no deletes). Sensitive production environment variables configured in Vercel and production redeployed. A synthetic lead API request returned HTTP 200 and was independently confirmed in Neon with a rate-limit row. Email and actual AI extraction remain pending.

Day 1 final test continuation: Public GitHub repository created and initial source published. Switched optional intake from OpenAI to Gemini 3.5 Flash-Lite using a dedicated, unbilled free-tier project (key not yet configured); kept atomic daily reservation and added privacy notice. Fixed lead email timeout handling to accurately report saved contact data. Found a Chromium binary through the npm package; ran desktop/mobile smoke checks successfully and captured three screenshots plus a scripted 29-second browser walkthrough. Local production Lighthouse mobile scores: 100/100/100. Public deployed Lighthouse remains to verify. All changes made on 2026-12-18; distinct calendar-day history and genuine interviews remain required.

Day 1 live Lighthouse continuation: GitHub Actions successfully audited the deployed URL (performance 78, accessibility 100, best practices 96). The grade exposed a gap hidden by local scores. Deferred client validation on initial load while preserving strict Zod validation at every calculation, extraction and public decode. Rebuilt and repeated the browser smoke test successfully. Public rerun passed all thresholds: 89/100/96. Both verify and deployed-Lighthouse jobs green ([CI run](https://github.com/AlokRanjan-Pingua/meterline-llm-cost-optimizer/actions/runs/50227395757)).

Day 1 live integration continuation: User configured private production Gemini and Resend credentials and confirmed Gemini billing disabled. Genuine Gemini extraction twice passed and demonstrated inferred fields. One authorized real registered-recipient email delivered, independently checked in inbox and Neon. The onboarding sender remains restricted. Three-run Lighthouse CI 50227753924 passed median gates (performance 100, accessibility 100, best practices 96); all individual scores retained.

Day 1 pricing review: Rechecked the six providers against official model cards and price tables; added Fable 5.2 and Gemini 3.5 Flash-Lite, corrected Anthropic context/cache/batch and Mistral/Groq discounts, and documented the expiring Gemini promotional price. Added quality-floor guard (withhold all savings if no qualifying cheaper model is available) and four regression tests. Distinct commit dates, customer interviews and actual personal hours still require genuine user work.
