import { catalog, modelById, tasks, qualities, Model } from "./catalog";
import type { Line } from "./schema";
export const leverNames = [
  "Model change",
  "Prompt caching",
  "Batch processing",
  "Smart routing",
  "Meterline capacity",
] as const;
export const base = (l: Line, m: Model) =>
  (l.requestsPerMonth *
    (l.avgInputTokens * m.input + l.avgOutputTokens * m.output)) /
  1e6;
export const fit = (l: Line, m: Model) =>
  l.avgInputTokens + l.avgOutputTokens <= m.context &&
  l.avgOutputTokens <= m.maxOutput;
export const tier = (l: Line, m: Model) => m.tier[tasks.indexOf(l.taskType)];
function cache(l: Line, m: Model) {
  if (
    m.read === undefined ||
    l.avgInputTokens * l.repeatedPrefixShare < (m.minCache ?? Infinity)
  )
    return 0;
  return Math.max(
    0,
    (l.requestsPerMonth *
      l.avgInputTokens *
      l.repeatedPrefixShare *
      (m.input - (0.85 * m.read + 0.15 * (m.write ?? m.input)))) /
      1e6,
  );
}
// Cache and batch share disjoint traffic; entire batch segment uses uncached list rates.
function reduced(l: Line, m: Model) {
  const b = m.batch ? l.batchableShare : 0;
  const c = cache(l, m) * (1 - b);
  const batch = base(l, m) * b * m.batch;
  return { c, batch, total: base(l, m) - c - batch };
}
export function calculate(l: Line) {
  const current = modelById(l.modelId)!;
  const req = 3 - qualities.indexOf(l.qualityRequirement);
  const options = catalog
    .filter((m) => fit(l, m) && tier(l, m) >= req)
    .sort((a, b) => base(l, a) - base(l, b) || a.id.localeCompare(b.id));
  const baseline = base(l, current);
  const chosen =
    options[0] && base(l, options[0]) < baseline ? options[0] : current;
  // If the current model is below the requested floor and every eligible
  // alternative costs more, show the alternatives rather than advertising
  // non-compliant savings. Baseline remains the user’s current spend.
  const qualityMet = fit(l, chosen) && tier(l, chosen) >= req;
  if (!qualityMet) {
    return {
      line: l,
      current,
      chosen,
      options: options.slice(0, 3),
      baseline,
      optimized: baseline,
      withoutMeterline: baseline,
      savings: 0,
      levers: [0, 0, 0, 0, 0],
      routingModel: undefined,
      qualityMet,
    };
  }
  const { c, batch, total } = reduced(l, chosen);
  // Only route on explicitly flexible quality, never override a frontier requirement.
  const small = catalog
    .filter(
      (m) =>
        m.id !== chosen.id &&
        fit(l, m) &&
        tier(l, m) >= Math.max(1, req - 1) &&
        base(l, m) < base(l, chosen),
    )
    .sort((a, b) => reduced(l, a).total - reduced(l, b).total)[0];
  const routing =
    small && l.qualityRequirement !== "must_stay_frontier"
      ? Math.max(0, (total - reduced(l, small).total) * 0.3)
      : 0;
  const after = total - routing;
  const committed = after * 0.2;
  const levers = [baseline - base(l, chosen), c, batch, routing, committed];
  return {
    line: l,
    qualityMet,
    current,
    chosen,
    options: options.slice(0, 3),
    baseline,
    optimized: after - committed,
    withoutMeterline: after,
    savings: baseline - after + committed,
    levers,
    routingModel: routing > 0 ? small : undefined,
  };
}
export function report(lines: Line[]) {
  const results = lines.map(calculate);
  const baseline = results.reduce((x, y) => x + y.baseline, 0),
    optimized = results.reduce((x, y) => x + y.optimized, 0),
    savings = baseline - optimized;
  return {
    results,
    baseline,
    optimized,
    savings,
    annual: savings * 12,
    levers: leverNames.map((name, i) => ({
      name,
      value: results.reduce((x, y) => x + y.levers[i], 0),
    })),
  };
}
