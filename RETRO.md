# Retrospective — candidate review draft

These are factual, AI-assisted working notes from today's implementation. The candidate approved the self-ratings below; the technical reflection remains a draft for personal review. No customer interviews or later development days are represented as completed.

## 1. Hardest bug and how it was found
The first production build failed despite TypeScript checking successfully. The compiler was treating the initial npm-generated package as CommonJS even though the application used ES module imports. This was a useful reminder that type correctness is not equivalent to deployability: the bundler, runtime and dependency setup can reject something that a standalone type checker accepts. The actual framework build output, rather than the visual appearance of the source, identified the mismatch. Changing the package type to module resolved the build failure.

A related environment issue emerged during browser verification. Playwright initially could not find a Chromium executable and the browser download was rejected. A packaged Chromium binary installed in an isolated temporary workspace provided an executable without modifying the application's dependencies. Next's local server then failed while enumerating network interfaces; explicitly binding to 127.0.0.1 worked. Running the complete smoke test against the compiled server confirmed the solution. The main lesson is to make independent build and browser checks first-class acceptance gates, and to distinguish a tooling failure from a product defect.

## 2. A reversed decision
The original architecture proposed Supabase, a managed Redis service and separate frontend component libraries. The account had already reached the two-active-project free limit. Rather than upgrade or disturb unrelated production projects, we moved the workload to an isolated Neon database. Conditional SQL upserts provide atomic rate-limiting and budget reservations, so the assignment does not need an extra Redis account. The database role can only insert leads and has explicitly limited permission for counters, with no delete privilege.

We also rejected automatic cache-plus-batch stacking. Applying both discounts across the same original traffic can overstate the savings if a provider doesn't support the combination. The engine partitions cache and batch traffic, recomputes after model selection and evaluates routing on the remaining optimized costs. The trade-off is that this may understate some providers' real combined savings, but a conservative explainable estimate is more useful than a striking unsupported number. The recommendation is a hypothesis and needs representative user evaluation; it is not a guarantee that a cheaper model works.

## 3. Intake prompt evolution
The initial structured output design specified provider and model separately, task and quality enums, bounded numbers and inferred-field markers. A weakness in that contract was that a syntactically valid provider/model pair could be semantically inconsistent. The validation regression test demonstrates this with a model identifier belonging to a different provider. A plain enum check on just the provider would not catch the mismatch, and the cost engine could otherwise apply the wrong tariff or fail during lookup. The fix was to serialize the catalog's permitted pairs into the system instructions and independently enforce pair consistency in the Zod schema.

Malformed JSON and negative values are tested independently, and neither can reach cost calculations. The prompt also limits workloads to ten and instructs the model to mark unspecified values rather than presenting assumptions as facts. Google Gemini JSON output is now requested with temperature zero and a maximum output length. Two real production requests on 2026-12-18 returned valid extracted workloads, including inferred fields when details were omitted. The mismatched pair remains a synthetic regression case, not a claimed observation from a real provider response. No further live prompt correction was required for those two requests.

## 4. Use of AI coding tools
ChatGPT was used to read the assignment, research official pricing and provider documentation, generate implementation and tests, automate setup, and review the deployed product. It produced an initial package configuration that conflicted with the Next.js build, which was exposed using the actual production build rather than relying on the generated suggestion. The deterministic cost engine is separate from the intake model, so pricing is computed from the catalog and explicit formulas. The output is tested against known arithmetic, consistency, edge cases, and waterfall bounds instead of trusting an LLM to do arithmetic.

AI assistance did not produce evidence that had not occurred. The real database was checked independently after synthetic API requests, and the actual screenshot and video captures were generated through browser interaction. The working source and test results were published; no secrets were placed in the source. The local Lighthouse numbers are specifically not claimed as deployed URL scores. Customer interviews and multi-day history must come from real activities; the candidate confirmed two hours of personal work and approved the five self-ratings. Coordinate future entries with actual work. This is particularly important because the assignment evaluates entrepreneurial thinking and discipline, not just whether code can be generated.

## 5. Self-rating

I reviewed and approved these personal ratings after discussing the evidence with ChatGPT:

- **Discipline: 7/10.** I prioritized getting the product deployed quickly, but still need to demonstrate consistent work across the required calendar days and finish the customer interviews.
- **Code quality: 8/10.** The structured TypeScript code, deterministic cost calculations, validation and 20 passing automated tests provide a strong foundation, although model quality assumptions need representative evaluation.
- **Design sense: 8/10.** The responsive, accessible and product-focused interface provides a clear path from workload input to results, with actual browser screenshots and a demo, but real users have not yet validated it.
- **Problem-solving: 8/10.** With AI assistance, I worked through the free database quota constraint, deployment issues, credential setup, AI extraction and registered-recipient email integration.
- **Product thinking: 7/10.** The calculator targets avoidable LLM API expenditure, makes pricing assumptions transparent and provides relevant follow-up actions, but the product and distribution hypotheses still need real customer feedback.

Average: 7.6/10. These ratings were suggested with AI assistance and expressly approved by me as my own assessment. They are not independent reviewer scores.
