# Retrospective — working notes, not final submission
Complete these in your own words from actual development across the six days (150–400 words per answer).

## 1. Hardest bug
Observed initial production build failure: the npm initializer set package type to CommonJS, which conflicted with ES module imports. Typecheck passed while framework build failed. Changing package type to module resolved the compiler failure. Add your own debugging observations and final evidence.

## 2. Reversed decision
Initial idea was to stack caching and batch discounts on remaining spend; instead the engine separates eligible traffic to avoid assuming unverified discount combination. Record what customer or test evidence changes this further.

## 3. Prompt evolution
Initial schema permits numeric fields and enums. The implementation checks model ID/provider consistency, restricts field names and input size; malformed JSON fails safely. Test real intake examples before describing an actual prompt failure; do not make one up.

## 4. AI coding tools
ChatGPT was used to analyze the PDF, research official prices, generate initial code, write tests and audit the build. It initially generated a package with a CommonJS module type, which broke the Next production build. The build output caught this. Review every price, task tier, cap assumption and generated line; don't trust AI-generated interviews or test claims.

## 5. Self-rating
Candidate to score discipline, code quality, design sense, problem-solving and product thinking from 1–10, explain each with evidence once complete.
