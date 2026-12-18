# Architecture
```mermaid
flowchart TD
 U[Visitor] --> F[React form / localStorage]
 F --> I[POST api/intake]
 I --> R[Zod + IP quota + daily reservation]
 R --> A[Gemini JSON extraction]
 A --> V[Zod validated fields or fallback]
 V --> F
 F --> E[Pure TypeScript cost engine]
 E --> O[Results]
 O --> S[Sanitized public report URL]
 S --> P[SSR report + dynamic OG PNG]
 O --> L[POST api/lead]
 L --> R2[Validation + IP quota]
 R2 --> DB[(Postgres)]
 L --> M[Resend email]
 R --> DB
```
The browser never sees credentials. Manual input and optional AI extraction converge on the same strict schema. AI output is editable and inferred fields are indicated; the calculation only runs on explicit user action. Token price catalog and quality mapping produce a ranked list and a sequential waterfall. Public report data contains only sanitized numbered workload names, model IDs and volume parameters. Leads are private rows; no read API exists.
## Security and cost
Only Gemini 3.5 Flash-Lite is called with a dedicated, unbilled Google AI Studio project. Never link a billing account; free-tier quota exhaustion must fail rather than trigger payment. Input max 1,500 characters, bounded request body, fixed system instructions, no tools or retries, max 4,000 output tokens, eight-second abort. The existing atomic guard reserves five nominal cents per attempt (90 attempts per UTC day, $4.50 conservative ceiling), even when free-tier requests actually cost zero. Failed and timed-out calls retain their reservation. Free tier terms and availability: https://ai.google.dev/gemini-api/docs/pricing and https://ai.google.dev/gemini-api/docs/billing. The free-tier privacy notice warns users not to enter confidential data. If database, quota, key or validation fails, return manual fallback. Database unique keys and conditional updates prevent parallel race overspend. IP HMAC hashes use only Vercel-overwritten X-Forwarded-For in Vercel runtime; missing, invalid or non-Vercel IPs share a single bucket. Leads max three/hour, intake max five/hour; outbound email also limited to two attempts per normalized recipient/hour, HMAC-hashed in the existing rate table. A blocked email still leaves the saved report link available. Browser headers prevent framing, block object embedding, prevent MIME sniffing and suppress referrer URLs; the partial CSP deliberately does not claim full script-level XSS protection. RLS denies data API users; server-only DB URL. Add retention, email suppression, CAPTCHA and global outbound-email budgets before wider release.
## 10,000 reports/day
Serve the manual calculator from CDN; separate API function pools; persist immutable report snapshots and random IDs; queue emails with deduplication and retries; add managed distributed rate limits, privacy-safe analytics, model catalog versioning, load tests and monitoring. Keep hard AI cap and manual fallback. Raise only through explicit budget approval.
