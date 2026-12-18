import { describe, it, expect } from "vitest";
import { base, calculate, report, tier } from "../engine";
import { sample } from "../schema";
import { modelById, catalog } from "../catalog";
describe("engine", () => {
  it("baseline matches token multiplication", () =>
    expect(base(sample, modelById(sample.modelId)!)).toBeCloseTo(1760));
  it("chooses a qualifying lowest list price", () => {
    const r = calculate(sample);
    expect(tier(sample, r.chosen)).toBeGreaterThanOrEqual(2);
    expect(r.options[0].id).toEqual(r.chosen.id);
  });
  it("caching correctly uses selected model and disjoint batch traffic", () => {
    const r = calculate({
      ...sample,
      avgInputTokens: 10000,
      repeatedPrefixShare: 0.8,
      batchableShare: 0.5,
    });
    const m = r.chosen;
    const want =
      m.read === undefined
        ? 0
        : ((40000 *
            10000 *
            0.8 *
            (m.input - 0.85 * m.read - 0.15 * (m.write ?? m.input))) /
            1e6) *
          (m.batch ? 0.5 : 1);
    expect(r.levers[1]).toBeCloseTo(Math.max(0, want));
    expect(r.levers.reduce((a, b) => a + b, 0)).toBeCloseTo(
      r.baseline - r.optimized,
    );
  });
  it("frontier never routes", () =>
    expect(
      calculate({ ...sample, qualityRequirement: "must_stay_frontier" })
        .levers[3],
    ).toBe(0));
  it("committed capacity is 20% of remaining cost", () => {
    const r = calculate(sample);
    expect(r.levers[4]).toBeCloseTo(r.withoutMeterline * 0.2);
  });
  it("cheap small workloads remain low-savings", () =>
    expect(
      calculate({
        ...sample,
        modelId: "gpt-6-luna",
        requestsPerMonth: 10,
        qualityRequirement: "cheapest_that_works",
      }).savings,
    ).toBeLessThan(50));
  it("no batch on unsupported selected model", () => {
    const r = calculate({
      ...sample,
      provider: "deepseek",
      modelId: "deepseek-v4-pro",
      qualityRequirement: "must_stay_frontier",
      taskType: "code_generation",
      batchableShare: 1,
    });
    if (!r.chosen.batch) expect(r.levers[2]).toBe(0);
    else expect(r.levers[2]).toBeGreaterThanOrEqual(0);
  });
  it("all catalog models produce bounded savings for every quality", () => {
    for (const m of catalog)
      for (const q of [
        "must_stay_frontier",
        "good_enough",
        "cheapest_that_works",
      ] as const) {
        const r = calculate({
          ...sample,
          provider: m.provider,
          modelId: m.id,
          qualityRequirement: q,
        });
        expect(r.optimized).toBeGreaterThanOrEqual(0);
        expect(r.savings).toBeLessThanOrEqual(r.baseline + 1e-6);
        expect(r.levers.reduce((a, b) => a + b, 0)).toBeCloseTo(r.savings);
      }
  });
  it("annual and multiline sums", () => {
    const r = report([sample, sample]);
    expect(r.annual).toBeCloseTo(calculate(sample).savings * 24);
  });
});
