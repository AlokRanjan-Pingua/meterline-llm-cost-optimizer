# Model tiers
Tiers 1 economy, 2 balanced, 3 frontier; task order: chat, classification/extraction, summarisation, code, RAG, agentic. These are qualitative judgments from provider capabilities, not numerical benchmark equivalence. Frontier means demanding work capability; validate with representative evals, regression cases, latency and tool reliability before migration. Preview models may be unsuitable for production.

| Model | Chat | Classify | Summary | Code | RAG | Agent | Evidence |
|---|---:|---:|---:|---:|---:|---:|---|
| GPT-6.3 Astra | 3 | 3 | 3 | 3 | 3 | 3 | [Provider model documentation](https://developers.openai.com/api/docs/models) |
| GPT-6.2 Sol | 2 | 3 | 2 | 2 | 2 | 2 | [Provider model documentation](https://developers.openai.com/api/docs/models) |
| GPT-6 Luna | 1 | 2 | 1 | 1 | 1 | 1 | [Provider model documentation](https://developers.openai.com/api/docs/models) |
| Claude Opus 5.5 | 3 | 3 | 3 | 3 | 3 | 3 | [Provider model documentation](https://platform.claude.com/docs/en/about-claude/models/overview) |
| Claude Sonnet 5.5 | 2 | 3 | 2 | 2 | 2 | 2 | [Provider model documentation](https://platform.claude.com/docs/en/about-claude/models/overview) |
| Claude Haiku 5.5 | 1 | 2 | 1 | 1 | 1 | 1 | [Provider model documentation](https://platform.claude.com/docs/en/about-claude/models/overview) |
| Gemini 3.1 Pro (preview) | 3 | 3 | 3 | 3 | 3 | 3 | [Provider model documentation](https://aistudio.google.com/docs/models) |
| Gemini 3.8 Flash | 2 | 3 | 2 | 2 | 2 | 2 | [Provider model documentation](https://aistudio.google.com/docs/models) |
| Gemini 3.1 Flash-Lite | 1 | 2 | 1 | 1 | 1 | 1 | [Provider model documentation](https://aistudio.google.com/docs/models) |
| Mistral Large 4 | 2 | 3 | 2 | 2 | 2 | 2 | [Provider model documentation](https://mistral.ai/cloud/inference/) |
| Mistral Small 4 | 2 | 2 | 2 | 2 | 2 | 1 | [Provider model documentation](https://mistral.ai/cloud/inference/) |
| Ministral 3 (3B) | 1 | 1 | 1 | 1 | 1 | 1 | [Provider model documentation](https://mistral.ai/cloud/inference/) |
| DeepSeek V4 Pro | 2 | 3 | 2 | 3 | 2 | 3 | [Provider model documentation](https://api-docs.deepseek.com/quick_start/pricing/) |
| DeepSeek V4.1 Flash | 2 | 2 | 2 | 2 | 2 | 2 | [Provider model documentation](https://api-docs.deepseek.com/quick_start/pricing/) |
| Qwen 3.8 27B (preview) | 2 | 2 | 2 | 3 | 2 | 3 | [Provider model documentation](https://console.groq.com/docs/model/qwen/qwen3.8-27b) |
| GPT-OSS 120B | 2 | 2 | 2 | 2 | 2 | 2 | [Provider model documentation](https://console.groq.com/docs/model/openai/gpt-oss-120b) |
| GPT-OSS 20B | 1 | 2 | 1 | 1 | 1 | 1 | [Provider model documentation](https://console.groq.com/docs/model/openai/gpt-oss-20b) |

Provider family positioning provides the initial tiers: OpenAI Astra/Sol/Luna, Claude Opus/Sonnet/Haiku, Gemini Pro/Flash/Lite, Mistral Large/Small/Ministral, DeepSeek Pro/Flash, Groq model cards. Classification can be simpler than open-ended agentic work; task-specific placements are heuristic and not claims of benchmark parity. Flexible quality allows a hypothetical 30% easy traffic route one tier down, contingent on evaluation; frontier never routes. Complete model-specific benchmark evidence before submission.
