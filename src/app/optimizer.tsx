"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { catalog, providers, tasks, qualities } from "@/lib/catalog";
import type { Line } from "@/lib/schema";
import { sample, fields } from "@/lib/workload";
import { encode } from "@/lib/share-encode";
import { Results, money } from "./results";
import { report } from "@/lib/engine";
const labels: Record<string, string> = {
  openai: "OpenAI",
  anthropic: "Anthropic",
  google: "Google Gemini",
  mistral: "Mistral",
  deepseek: "DeepSeek",
  groq: "Groq",
  chat: "Chat",
  classification_extraction: "Classification / extraction",
  summarisation: "Summarisation",
  code_generation: "Code generation",
  rag_qa: "RAG / Q&A",
  agentic_multi_step: "Agentic / multi-step",
  must_stay_frontier: "Must stay frontier",
  good_enough: "Good enough is fine",
  cheapest_that_works: "Cheapest that works",
};
export default function Optimizer() {
  const [lines, setLines] = useState<Line[]>([{ ...sample }]);
  const [ready, setReady] = useState(false);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [mode, setMode] = useState<"ai" | "manual">("ai");
  const [results, setResults] = useState<Line[] | null>(null);
  const [link, setLink] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [band, setBand] = useState("");
  const [leadStatus, setLeadStatus] = useState("");
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const stored = localStorage.getItem("meterline-workloads");
        if (stored) {
          const { intakeSchema } = await import("@/lib/schema");
          const p = intakeSchema.safeParse(JSON.parse(stored));
          if (active && p.success) setLines(p.data.workloads);
        }
      } catch {}
      if (active) setReady(true);
    })();
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(
          "meterline-workloads",
          JSON.stringify({ workloads: lines }),
        );
      } catch {}
  }, [lines, ready]);
  function edit<K extends (typeof fields)[number]>(
    i: number,
    k: K,
    v: Line[K],
  ) {
    setLines((old) =>
      old.map((l, n) =>
        n === i
          ? {
              ...l,
              [k]: v,
              inferredFields: l.inferredFields.filter((f) => f !== k),
              ...(k === "provider"
                ? { modelId: catalog.find((m) => m.provider === v)!.id }
                : {}),
            }
          : l,
      ),
    );
    setResults(null);
    setLink("");
  }
  async function parse() {
    setLoading(true);
    setNotice("");
    try {
      const r = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });
      const d = await r.json();
      const { intakeSchema } = await import("@/lib/schema");
      const p = intakeSchema.safeParse(d);
      if (p.success) {
        setLines(p.data.workloads);
        setResults(null);
        setNotice("Review the inferred values before calculating.");
      } else setNotice(d.error || "Use manual entry to continue.");
    } catch {
      setNotice("AI unavailable. Enter your workload manually.");
    } finally {
      setLoading(false);
      setMode("manual");
    }
  }
  async function calculate() {
    const { intakeSchema } = await import("@/lib/schema");
    const p = intakeSchema.safeParse({ workloads: lines });
    if (!p.success) {
      setNotice(p.error.issues[0].message);
      return;
    }
    setResults(p.data.workloads);
    setLink(location.origin + "/r/" + encode(p.data.workloads));
    setNotice("");
    setTimeout(
      () =>
        document
          .getElementById("result")
          ?.scrollIntoView({ behavior: "smooth" }),
      50,
    );
  }
  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setLeadStatus("");
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          company,
          role,
          band,
          reportId: link.split("/r/")[1],
          intent:
            results && report(results).savings > 1000
              ? "call"
              : results && report(results).savings < 50
                ? "alert"
                : "save",
        }),
      });
      const d = await r.json();
      setLeadStatus(
        d.saved
          ? d.emailed
            ? "Report emailed."
            : "Contact saved. Email is unavailable; copy your link."
          : d.error,
      );
    } catch {
      setLeadStatus("Unable to save. Copy the report link.");
    } finally {
      setSaving(false);
    }
  }
  return (
    <>
      <header>
        <Link className="brand" href="/">
          <span className="logo">▰</span>meterline<span className="dot">.</span>
        </Link>
        <nav>
          <a href="#calculator">Calculator</a>
          <a href="#method">Methodology</a>
        </nav>
        <span className="network">
          <i /> 6 providers
        </span>
      </header>
      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">LLM COST OPTIMIZER</p>
            <h1>
              Spend less.
              <br />
              <em>Build more.</em>
            </h1>
            <p>
              Uncover hidden savings in your LLM bill. Compare models and
              pricing levers in minutes, with transparent, task-aware
              calculations.
            </p>
            <div className="hero-actions">
              <a className="primary" href="#calculator">
                Audit my LLM spend
              </a>
              <button
                className="plain"
                onClick={() => {
                  setLines([{ ...sample }]);
                  setMode("manual");
                  setResults(null);
                  document.getElementById("calculator")?.scrollIntoView();
                }}
              >
                Try example
              </button>
            </div>
          </div>
          <aside className="hero-card">
            <div className="split">
              <span className="eyebrow">EXAMPLE WORKLOAD</span>
              <span className="tag">Illustrative</span>
            </div>
            <div className="hero-number">
              {money(report([sample]).annual)}
              <small>/yr</small>
            </div>
            <p>Estimated annual savings</p>
            <div className="comparison">
              <div>
                <span>Current model</span>
                <strong>{money(report([sample]).baseline)}</strong>
              </div>
              <div className="track">
                <i style={{ width: "100%" }} />
              </div>
              <div>
                <span>Optimized stack</span>
                <strong>{money(report([sample]).optimized)}</strong>
              </div>
              <div className="track">
                <i
                  style={{
                    width:
                      (report([sample]).optimized / report([sample]).baseline) *
                        100 +
                      "%",
                    background: "#6ce0ad",
                  }}
                />
              </div>
            </div>
            <small>40,000 requests · support chatbot · monthly USD</small>
          </aside>
        </section>
        <section id="calculator" className="workspace">
          <div className="section-title">
            <div>
              <p className="eyebrow">WORKLOAD CALCULATOR</p>
              <h2>Tell us what you run.</h2>
            </div>
            <span className="muted">No signup required</span>
          </div>
          <div className="panel">
            <div className="tabs">
              <button
                className={mode === "ai" ? "active" : ""}
                onClick={() => setMode("ai")}
              >
                ✦ Describe in plain English
              </button>
              <button
                className={mode === "manual" ? "active" : ""}
                onClick={() => setMode("manual")}
              >
                Manual entry
              </button>
            </div>
            {mode === "ai" && (
              <div className="intake">
                <label htmlFor="description">Describe your workload</label>
                <textarea
                  id="description"
                  maxLength={1500}
                  placeholder="We run a support bot on GPT-6.3 Astra, about 40k chats a month, with a long system prompt…"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                <div className="split">
                  <small>
                    {description.length}/1500 characters · do not include
                    secrets or confidential data. Free-tier AI may be used to
                    improve Google services.
                  </small>
                  <button
                    className="primary"
                    disabled={loading || description.trim().length < 10}
                    onClick={parse}
                  >
                    {loading ? "Extracting…" : "Extract workload"}
                  </button>
                </div>
              </div>
            )}
            {notice && (
              <p role="status" className="notice">
                {notice}
              </p>
            )}
          </div>
          {lines.map((l, i) => (
            <div className="panel line" key={i}>
              <div className="split">
                <h3>Workload {i + 1}</h3>
                <button
                  className="plain"
                  disabled={lines.length === 1}
                  onClick={() => {
                    setLines(lines.filter((_, n) => n !== i));
                    setResults(null);
                  }}
                >
                  Remove
                </button>
              </div>
              <div className="fields">
                {fields
                  .filter(
                    (f) =>
                      !["repeatedPrefixShare", "batchableShare"].includes(f),
                  )
                  .map((f) => (
                    <label key={f}>
                      <span>
                        {
                          (
                            {
                              name: "Workload name",
                              provider: "Provider",
                              modelId: "Current model",
                              requestsPerMonth: "Requests / month",
                              avgInputTokens: "Avg. input tokens",
                              avgOutputTokens: "Avg. output tokens",
                              taskType: "Task type",
                              qualityRequirement: "Quality requirement",
                            } as Record<string, string>
                          )[f]
                        }{" "}
                        {l.inferredFields.includes(f) && (
                          <span className="inferred">Inferred</span>
                        )}
                      </span>
                      {f === "provider" ||
                      f === "modelId" ||
                      f === "taskType" ||
                      f === "qualityRequirement" ? (
                        <select
                          value={l[f]}
                          onChange={(e) => edit(i, f, e.target.value as never)}
                        >
                          {(f === "provider"
                            ? providers
                            : f === "modelId"
                              ? catalog
                                  .filter((m) => m.provider === l.provider)
                                  .map((m) => m.id)
                              : f === "taskType"
                                ? tasks
                                : qualities
                          ).map((v) => (
                            <option value={v} key={v}>
                              {labels[v] ??
                                catalog.find((m) => m.id === v)?.name ??
                                v}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={f === "name" ? "text" : "number"}
                          min={1}
                          max={
                            f === "requestsPerMonth"
                              ? 100000000
                              : f === "avgInputTokens"
                                ? 100000
                                : 16000
                          }
                          maxLength={80}
                          value={l[f]}
                          onChange={(e) =>
                            edit(
                              i,
                              f,
                              (f === "name"
                                ? e.target.value
                                : Number(e.target.value)) as never,
                            )
                          }
                        />
                      )}
                    </label>
                  ))}
              </div>
              <div className="fields sliders">
                {(["repeatedPrefixShare", "batchableShare"] as const).map(
                  (f) => (
                    <label key={f}>
                      <span>
                        {f === "repeatedPrefixShare"
                          ? "Repeated input prefix"
                          : "Can wait up to 24 hours"}{" "}
                        {l.inferredFields.includes(f) && (
                          <span className="inferred">Inferred</span>
                        )}{" "}
                        <b>{Math.round(l[f] * 100)}%</b>
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={l[f] * 100}
                        onChange={(e) =>
                          edit(i, f, Number(e.target.value) / 100)
                        }
                      />
                    </label>
                  ),
                )}
              </div>
            </div>
          ))}
          <div className="split">
            <button
              className="outline"
              disabled={lines.length >= 10}
              onClick={() => {
                setLines([
                  ...lines,
                  { ...sample, name: "Workload " + (lines.length + 1) },
                ]);
                setResults(null);
              }}
            >
              + Add workload
            </button>
            <button className="primary" onClick={calculate}>
              Calculate savings
            </button>
          </div>
        </section>
        {results && (
          <div id="result">
            <Results lines={results} />
            <section className="panel share">
              <p className="eyebrow">KEEP YOUR REPORT</p>
              <h2>
                {report(results).savings < 50
                  ? "Already running lean?"
                  : report(results).savings > 1000
                    ? "Unlock more with Meterline."
                    : "Save your savings plan."}
              </h2>
              <p>
                {report(results).savings < 50
                  ? "Get notified when prices drop for your stack."
                  : report(results).savings > 1000
                    ? "Request a conversation about committed capacity."
                    : "Email yourself a link to revisit these estimates."}
              </p>
              <button
                className="outline"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(link);
                    setLeadStatus("Link copied.");
                  } catch {
                    setLeadStatus("Open the public report and copy its URL.");
                  }
                }}
              >
                Copy public report link
              </button>{" "}
              <a href={link} target="_blank" rel="noreferrer">
                Open report
              </a>
              <p className="small muted">
                Anyone with the link can see workload models and volumes; names
                and personal details are excluded.
              </p>
              <form onSubmit={save}>
                <div className="fields">
                  <label>
                    Email
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                    />
                  </label>
                  <label>
                    Company (optional)
                    <input
                      value={company}
                      maxLength={100}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </label>
                  <label>
                    Role (optional)
                    <input
                      value={role}
                      maxLength={100}
                      onChange={(e) => setRole(e.target.value)}
                    />
                  </label>
                  <label>
                    Monthly spend (optional)
                    <select
                      value={band}
                      onChange={(e) => setBand(e.target.value)}
                    >
                      <option value="">Select</option>
                      <option value="under_50">Under $50</option>
                      <option value="50_1000">$50–$1,000</option>
                      <option value="1000_10000">$1,000–$10,000</option>
                      <option value="over_10000">Over $10,000</option>
                    </select>
                  </label>
                </div>
                <button className="primary" disabled={saving}>
                  {saving
                    ? "Saving…"
                    : report(results).savings < 50
                      ? "Notify me"
                      : report(results).savings > 1000
                        ? "Request a call"
                        : "Email report"}
                </button>
              </form>
              <p role="status">{leadStatus}</p>
            </section>
          </div>
        )}
        <section id="method" className="method">
          <h2>Transparent by design.</h2>
          <details>
            <summary>How accurate is this?</summary>
            <p>
              Cost estimates use published text-token prices. Real savings
              depend on observed traffic, quality evaluation and provider
              billing.
            </p>
          </details>
          <details>
            <summary>Is my data stored?</summary>
            <p>
              Workload edits stay in your browser. AI descriptions are sent to
              the configured provider when you request extraction. Contact
              details are stored only on form submission. Public links contain
              sanitized volumes and models.
            </p>
          </details>
          <details>
            <summary>Does the optimizer use AI for cost calculations?</summary>
            <p>
              No. AI only parses natural language; every price and saving is
              deterministic.
            </p>
          </details>
          <details>
            <summary>Can I compare different providers?</summary>
            <p>
              Yes. Alternatives across six providers are ranked by task quality
              tier and list-price cost.
            </p>
          </details>
          <details>
            <summary>Can I trust the capacity discount?</summary>
            <p>
              It is a fictional Meterline estimate of 20% on remaining spend,
              not an actual offer.
            </p>
          </details>
        </section>
      </main>
      <footer>
        <Link className="brand" href="/">
          meterline.
        </Link>
        <span>Independent estimates · fictional assignment company</span>
      </footer>
    </>
  );
}
