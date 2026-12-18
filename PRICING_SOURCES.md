# Pricing sources
USD per 1M text tokens, short-context standard global rates; checked 2026-12-18. Conservative peak DeepSeek rates. Google implicit cache only; no storage fees. Caching minimum thresholds are conservative modeling assumptions; check provider implementation. Batch discount only when explicitly supported by catalog. OpenAI short rates and 50% batch tier; Anthropic 5-minute writes; Mistral 50% batching ([docs](https://docs.mistral.ai/inference/batch-processing)).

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
- Claude Opus 5.5 (claude-opus-5-5): input $4 / output $20 per 1M tokens — https://platform.claude.com/docs/en/build-with-claude/prompt-caching — checked 2026-12-18
  - Prompt cache read $.2 / miss or write $5 per 1M tokens (modeled) — https://platform.claude.com/docs/en/build-with-claude/prompt-caching — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).
- Claude Sonnet 5.5 (claude-sonnet-5-5): input $2 / output $10 per 1M tokens — https://platform.claude.com/docs/en/build-with-claude/prompt-caching — checked 2026-12-18
  - Prompt cache read $.1 / miss or write $2.5 per 1M tokens (modeled) — https://platform.claude.com/docs/en/build-with-claude/prompt-caching — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).
- Claude Haiku 5.5 (claude-haiku-5-5): input $.1 / output $.5 per 1M tokens — https://platform.claude.com/docs/en/build-with-claude/prompt-caching — checked 2026-12-18
  - Prompt cache read $.01 / miss or write $.125 per 1M tokens (modeled) — https://platform.claude.com/docs/en/build-with-claude/prompt-caching — checked 2026-12-18
  - Batch discount: 0% (0 means not modeled).

## Google
- Gemini 3.1 Pro (preview) (gemini-3.1-pro-preview): input $2 / output $12 per 1M tokens — https://aistudio.google.com/docs/pricing — checked 2026-12-18
  - Prompt cache read $.2 / miss or write $2 per 1M tokens (modeled) — https://aistudio.google.com/docs/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).
- Gemini 3.8 Flash (gemini-3.8-flash): input $.75 / output $3.75 per 1M tokens — https://aistudio.google.com/docs/pricing — checked 2026-12-18
  - Prompt cache read $.075 / miss or write $.75 per 1M tokens (modeled) — https://aistudio.google.com/docs/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).
- Gemini 3.1 Flash-Lite (gemini-3.1-flash-lite): input $.25 / output $1.5 per 1M tokens — https://aistudio.google.com/docs/pricing — checked 2026-12-18
  - Prompt cache read $.025 / miss or write $.25 per 1M tokens (modeled) — https://aistudio.google.com/docs/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).

## Mistral
- Mistral Large 4 (mistral-large-4): input $.7 / output $2.1 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-18
  - Prompt cache read $.07 / miss or write $.7 per 1M tokens (modeled) — https://docs.mistral.ai/inference/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).
- Mistral Small 4 (mistral-small-4): input $.15 / output $.6 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-18
  - Batch discount: 50% (0 means not modeled).
- Ministral 3 (3B) (ministral-3b): input $.1 / output $.1 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-18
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

DeepSeek publishes two current direct-priced text models; do not create a fictional third. Mistral Small and Ministral cache availability differs across rendered pricing versions, so omitted. Google explicit cache storage fees excluded; implicit hit assumption only. Recheck model-specific support and current price before submission. Meterline discount 20% stipulated by assignment.
