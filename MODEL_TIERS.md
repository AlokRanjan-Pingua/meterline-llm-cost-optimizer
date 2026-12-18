# Model tiers
Tiers 1 economy, 2 balanced, 3 frontier; task order: chat, classification/extraction, summarisation, code, RAG, agentic. These are qualitative judgments from provider capabilities, not numerical benchmark equivalence. Frontier means demanding work capability; validate with representative evals, regression cases, latency and tool reliability before migration. Preview models may be unsuitable for production.

| Model | Chat | Classify | Summary | Code | RAG | Agent | Evidence |
|---|---:|---:|---:|---:|---:|---:|---|
| GPT-6.3 Astra | 3 | 3 | 3 | 3 | 3 | 3 | [Model evidence](https://developers.openai.com/api/docs/models/gpt-6.3-astra): flagship for hard coding, research and multi-tool reasoning |
| GPT-6.2 Sol | 2 | 3 | 2 | 2 | 2 | 2 | [Model evidence](https://developers.openai.com/api/docs/models/gpt-6.2-sol): everyday coding and agent work; balanced general tasks |
| GPT-6 Luna | 1 | 2 | 1 | 1 | 1 | 1 | [Model evidence](https://developers.openai.com/api/docs/models/gpt-6-luna): focused high-volume tasks; narrow classification rated higher |
| Claude Fable 5.2 | 3 | 3 | 3 | 3 | 3 | 3 | [Fable model card](https://platform.claude.com/docs/en/models/fable-5-2/overview): long-horizon multi-step reasoning |
| Claude Opus 5.5 | 3 | 3 | 3 | 3 | 3 | 3 | [Model evidence](https://platform.claude.com/docs/en/models/fable-5-2/overview): comparison describes Opus for long-running coding and knowledge work |
| Claude Sonnet 5.5 | 2 | 3 | 2 | 2 | 2 | 2 | [Model evidence](https://platform.claude.com/docs/en/about-claude/pricing): balanced speed/intelligence; classification heuristic |
| Claude Haiku 5.5 | 1 | 2 | 1 | 1 | 1 | 1 | [Model evidence](https://platform.claude.com/docs/en/about-claude/pricing): high-volume classification, extraction, routing |
| Gemini 3.1 Pro (preview) | 3 | 3 | 3 | 3 | 3 | 3 | [Model evidence](https://aistudio.google.com/docs/pricing#gemini-3.1-pro-preview): multimodal and agentic positioning; preview limits |
| Gemini 3.8 Flash | 2 | 3 | 2 | 2 | 2 | 2 | [Model evidence](https://aistudio.google.com/docs/pricing#gemini-3.8-flash): advanced Flash for agents and software tasks; conservative balanced tier |
| Gemini 3.5 Flash-Lite | 1 | 2 | 1 | 1 | 1 | 1 | [Gemini pricing/model positioning](https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite): economical high-volume data processing |
| Gemini 3.1 Flash-Lite | 1 | 2 | 1 | 1 | 1 | 1 | [Model evidence](https://aistudio.google.com/docs/pricing#gemini-3.1-flash-lite): economical data processing |
| Mistral Large 4 | 2 | 3 | 2 | 2 | 2 | 2 | [Model evidence](https://docs.mistral.ai/models/mistral-large-4-0): hybrid reasoning and structured output, broad capabilities |
| Mistral Small 4 | 2 | 2 | 2 | 2 | 2 | 1 | [Model evidence](https://docs.mistral.ai/models/mistral-small-4-0-26-03/): hybrid instruction/reasoning, document Q&A |
| Ministral 3 (3B) | 1 | 1 | 1 | 1 | 1 | 1 | [Model evidence](https://docs.mistral.ai/models/ministral-3-3b-25-12): smallest model family, compact tasks |
| DeepSeek V4 Pro | 2 | 3 | 2 | 3 | 2 | 3 | [Model evidence](https://api-docs.deepseek.com/quick_start/pricing/): Pro reasoning, tools and JSON; high complexity code/agents heuristic |
| DeepSeek V4.1 Flash | 2 | 2 | 2 | 2 | 2 | 2 | [Model evidence](https://api-docs.deepseek.com/quick_start/pricing/): Flash-1214 agent improvements; balanced until evaluated |
| Qwen 3.8 27B (preview) | 2 | 2 | 2 | 3 | 2 | 3 | [Model evidence](https://console.groq.com/docs/model/qwen/qwen3.8-27b): provider reports LiveCodeBench v6 90.3%, SWE-bench Pro 61.7%; preview |
| GPT-OSS 120B | 2 | 2 | 2 | 2 | 2 | 2 | [Model evidence](https://console.groq.com/docs/model/openai/gpt-oss-120b): larger reasoning model, general balanced estimate |
| GPT-OSS 20B | 1 | 2 | 1 | 1 | 1 | 1 | [Model evidence](https://console.groq.com/docs/model/openai/gpt-oss-20b): smaller efficient reasoning model, narrower tasks |

Provider family positioning provides the initial tiers: OpenAI Astra/Sol/Luna, Claude Opus/Sonnet/Haiku, Gemini Pro/Flash/Lite, Mistral Large/Small/Ministral, DeepSeek Pro/Flash, Groq model cards. Classification can be simpler than open-ended agentic work; task-specific placements are heuristic and not claims of benchmark parity. Flexible quality allows a hypothetical 30% easy traffic route one tier down, contingent on evaluation; frontier never routes. Scores are coarse provider-documentation-based hypotheses, not measured equivalence. Frontier assignment for classification assumes tightly scoped high-quality structured output, not every classification task. Use an agreed task-specific evaluation set, accuracy threshold, output schema validity, hallucination/error rate, latency and retries before changing production models. If no cheaper option satisfies the requested tier, the engine withholds all savings rather than claiming a quality-compliant optimization. No made-up benchmark results.
