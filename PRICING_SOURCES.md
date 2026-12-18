# Pricing sources
USD per 1M text tokens, short-context standard global rates; checked 2026-12-18. Conservative peak DeepSeek rates. Google implicit cache only; no storage fees. Caching minimums use documented Claude 5.5/Fable 5.2 512-token threshold ([Claude caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)); other thresholds are conservative planning assumptions where not independently confirmed. Batch discount only when explicitly supported by catalog. OpenAI short rates and 50% batch tier; Anthropic 5-minute writes; Mistral 50% batching ([docs](https://docs.mistral.ai/inference/batch-processing)).

## Openai
- GPT-6.3 Astra (gpt-6.3-astra): input $8 / output $40 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
  - Prompt cache read $.4 / miss or write $10 per 1M tokens (modeled) — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).
- GPT-6.2 Sol (gpt-6.2-sol): input $2 / output $10 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
  - Prompt cache read $.1 / miss or write $2.5 per 1M tokens (modeled) — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).
- GPT-6 Luna (gpt-6-luna): input $.1 / output $.5 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
  - Prompt cache read $.01 / miss or write $.125 per 1M tokens (modeled) — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).

## Anthropic
- Claude Fable 5.2 (claude-fable-5-2): input $8 / output $40 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
  - Prompt cache read $0.20 / 5-minute write $10 per 1M tokens — same official pricing page.
  - Batch discount: 50%.
- Claude Opus 5.5 (claude-opus-5-5): input $4 / output $20 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
  - Prompt cache read $.2 / miss or write $5 per 1M tokens (modeled) — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).
- Claude Sonnet 5.5 (claude-sonnet-5-5): input $2 / output $10 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
  - Prompt cache read $.1 / miss or write $2.5 per 1M tokens (modeled) — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).
- Claude Haiku 5.5 (claude-haiku-5-5): input $.1 / output $.5 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
  - Prompt cache read $.01 / miss or write $.125 per 1M tokens (modeled) — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
  - Batch discount: 50%; Haiku short-input tier applies through 100,000 input tokens (the form maximum).

## Google
Gemini 3.8 Flash rates below are promotional through 2026-12-31; from 2027-01-01, input $1.50, output $7.50, cache read $0.15. Annual savings are a 12-month projection using today’s prices, not a fixed-rate quote.
- Gemini 3.1 Pro (preview) (gemini-3.1-pro-preview): input $2 / output $12 per 1M tokens — https://aistudio.google.com/docs/pricing — checked 2026-12-18
  - Prompt cache read $.2 / miss or write $2 per 1M tokens (modeled) — https://aistudio.google.com/docs/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).
- Gemini 3.8 Flash (gemini-3.8-flash): input $.75 / output $3.75 per 1M tokens — https://aistudio.google.com/docs/pricing — checked 2026-12-18
  - Prompt cache read $.075 / miss or write $.75 per 1M tokens (modeled) — https://aistudio.google.com/docs/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).
- Gemini 3.5 Flash-Lite (gemini-3.5-flash-lite): input $0.30 / output $2.50 per 1M tokens — https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite — checked 2026-12-18
  - Prompt cache read $0.03 / miss $0.30; implicit only, paid usage. Explicit storage is $1/M token-hour and excluded from estimates.
  - Batch discount: 50%.
- Gemini 3.1 Flash-Lite (gemini-3.1-flash-lite): input $.25 / output $1.5 per 1M tokens — https://aistudio.google.com/docs/pricing — checked 2026-12-18
  - Prompt cache read $.025 / miss or write $.25 per 1M tokens (modeled) — https://aistudio.google.com/docs/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).

## Mistral
- Mistral Large 4 (mistral-large-4): input $.7 / output $2.1 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-18
  - Prompt cache read $.07 / miss or write $.7 per 1M tokens (modeled) — https://docs.mistral.ai/inference/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).
- Mistral Small 4 (mistral-small-4): input $.15 / output $.6 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-18
  - Cache read $0.015 / miss $0.15 per 1M tokens — same official pricing page; cache key behavior: https://docs.mistral.ai/inference/conversations/advanced/prompt-caching.
  - Batch discount: 50% (0 means not modeled).
- Ministral 3 (3B) (ministral-3b): input $.1 / output $.1 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-18
  - Cache read $0.01 / miss $0.10 per 1M tokens — same official pricing page.
  - Batch discount: 50% (0 means not modeled).

## Deepseek
- DeepSeek V4 Pro (deepseek-v4-pro): input $1.32 / output $3.96 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-18
  - Prompt cache read $.044 / miss or write $1.32 per 1M tokens (modeled) — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-18
- DeepSeek V4.1 Flash (deepseek-flash): input $.3 / output $1.2 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-18
  - Prompt cache read $.006 / miss or write $.3 per 1M tokens (modeled) — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-18

## Groq
- Qwen 3.8 27B (preview) (qwen/qwen3.8-27b): input $.8 / output $4 per 1M tokens — https://console.groq.com/docs/model/qwen/qwen3.8-27b — checked 2026-12-18
- GPT-OSS 120B (openai/gpt-oss-120b): input $.33 / output $.71 per 1M tokens — https://console.groq.com/docs/model/openai/gpt-oss-120b — checked 2026-12-18
  - Prompt cache read $.17 / miss or write $.33 per 1M tokens (modeled) — https://console.groq.com/docs/model/openai/gpt-oss-120b — checked 2026-12-18
- GPT-OSS 20B (openai/gpt-oss-20b): input $.17 / output $.36 per 1M tokens — https://console.groq.com/docs/model/openai/gpt-oss-20b — checked 2026-12-18
  - Prompt cache read $.09 / miss or write $.17 per 1M tokens (modeled) — https://console.groq.com/docs/model/openai/gpt-oss-20b — checked 2026-12-18

DeepSeek publishes two current direct-priced text models; do not create a fictional third. Mistral Small and Ministral cache-read rates now verified against the current official pricing table; retain a conservative 4,096-token assumption. Groq GPT-OSS 120B and 20B support 50% batch discounts (https://console.groq.com/docs/batch); cache and batch do not stack. DeepSeek peak rates verified; off-peak rates are half. Google explicit cache storage fees excluded; implicit hit assumption only. Recheck model-specific support and current price before submission. Meterline discount 20% stipulated by assignment.

Catalog keeps stable internal model keys for old public reports. Mistral official API aliases include mistral-large (Large 4) and mistral-small-2603 (Small 4); see model cards in MODEL_TIERS.md. Rates hold token counts constant across model changes; providers tokenize identical text differently.
