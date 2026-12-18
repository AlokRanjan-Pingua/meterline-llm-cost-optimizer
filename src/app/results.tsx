import type { Line } from "@/lib/schema";
import { report, tier } from "@/lib/engine";
export const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: n < 10 ? 2 : 0,
  }).format(n);
export function Results({ lines }: { lines: Line[] }) {
  const r = report(lines);
  return (
    <section aria-label="Cost report" className="report">
      <div className="report-head">
        <div>
          <p className="eyebrow">YOUR SPEND AUDIT</p>
          <h2>Make every token count.</h2>
        </div>
        <span className="tag">USD · monthly</span>
      </div>
      <div className="metrics">
        <div>
          <span>Current monthly spend</span>
          <strong>{money(r.baseline)}</strong>
        </div>
        <div>
          <span>Optimized monthly spend</span>
          <strong>{money(r.optimized)}</strong>
          <small>Includes estimated capacity discount</small>
        </div>
        <div className="green">
          <span>Potential annual savings</span>
          <strong>{money(r.annual)}</strong>
          <small>
            {r.baseline ? Math.round((r.savings / r.baseline) * 100) : 0}%
            potential reduction
          </small>
        </div>
      </div>
      <div className="panel">
        <div className="split">
          <h3>Where the savings come from</h3>
          <b>{money(r.savings)}/mo</b>
        </div>
        <div className="stack" aria-hidden="true">
          {r.levers.map((l, i) => (
            <div
              key={l.name}
              style={{
                width: (r.savings ? (100 * l.value) / r.savings : 0) + "%",
                background: [
                  "#175e50",
                  "#36a685",
                  "#7dbbac",
                  "#b7d7c6",
                  "#e5b960",
                ][i],
              }}
            />
          ))}
        </div>
        {r.levers.map((l, i) => (
          <div className="lever" key={l.name}>
            <span>
              <i
                style={{
                  background: [
                    "#175e50",
                    "#36a685",
                    "#7dbbac",
                    "#b7d7c6",
                    "#e5b960",
                  ][i],
                }}
              />
              {l.name}
            </span>
            <strong>{money(l.value)}</strong>
          </div>
        ))}
        <p className="muted small">
          Sequential estimate: model change → caching on non-batch traffic →
          batch → routing → 20% capacity on remaining spend. Cache hit
          assumption 85%. For flexible quality, route 30% of easy traffic only
          after evaluation. No frontier routing.
        </p>
      </div>
      {r.results.map((a, i) => (
        <div className="panel" key={i}>
          <div className="split">
            <h3>{a.line.name}</h3>
            <b className="saving">Save {money(a.savings)}/mo</b>
          </div>
          <p>
            {a.current.name} → <strong>{a.chosen.name}</strong>
          </p>
          <p className="muted">
            {a.line.requestsPerMonth.toLocaleString()} requests/month ·{" "}
            {money(a.baseline)} → {money(a.optimized)}.{" "}
            {!a.qualityMet
              ? "No cheaper option meets the requested quality and context limits. Savings withheld; review the qualifying options below (an upgrade may cost more)."
              : a.current.id === a.chosen.id
                ? "Keep the current model; no cheaper qualifying baseline identified."
                : "Lowest list-price option that meets the estimated task tier."}{" "}
            {a.routingModel
              ? "Test easy requests on " + a.routingModel.name + "."
              : ""}
          </p>
          <div className="tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Model options</th>
                  <th>$/mo</th>
                  <th>Tier</th>
                </tr>
              </thead>
              <tbody>
                {a.options.map((m) => (
                  <tr key={m.id}>
                    <td>
                      <a href={m.source} target="_blank" rel="noreferrer">
                        {m.name}
                      </a>
                      <small>
                        {tier(a.line, m) === 3
                          ? "Highest capability; validate on your task"
                          : tier(a.line, m) === 2
                            ? "Balanced; evaluate edge cases"
                            : "Economy; use for narrow tasks"}
                      </small>
                    </td>
                    <td>
                      {money(
                        (a.line.requestsPerMonth *
                          (a.line.avgInputTokens * m.input +
                            a.line.avgOutputTokens * m.output)) /
                          1e6,
                      )}
                    </td>
                    <td>
                      {["", "Economy", "Balanced", "Frontier"][tier(a.line, m)]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      <p className="muted small">
        Directional planning estimates, not a bill or guarantee. Assumes
        uncached standard baseline, text tokens, short-context rates, no tax or
        tool fees. Token counts are held constant across models; actual
        tokenizer usage may differ. Gemini estimates assume implicit caching
        only; explicit storage fees are excluded. Gemini 3.8 Flash promotional
        rates end 31/12/2026. Prices checked 18/12/2026. Benchmark tiers are
        estimates; validate quality and latency before switching.
      </p>
    </section>
  );
}
