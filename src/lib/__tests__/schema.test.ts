import { it, expect } from "vitest";
import { sample, parseIntake, intakeSchema } from "../schema";
import { encode, decode } from "../share";
it("accepts validated JSON", () =>
  expect(parseIntake(JSON.stringify({ workloads: [sample] })).success).toBe(
    true,
  ));
it("rejects negative and invalid enums", () =>
  expect(
    intakeSchema.safeParse({
      workloads: [{ ...sample, avgInputTokens: -4, taskType: "unknown" }],
    }).success,
  ).toBe(false));
it("rejects provider/model mismatch", () =>
  expect(
    intakeSchema.safeParse({ workloads: [{ ...sample, provider: "google" }] })
      .success,
  ).toBe(false));
it("malformed output falls back", () =>
  expect(parseIntake("not JSON").success).toBe(false));
it("public token removes workload names", () => {
  const id = encode([{ ...sample, name: "secret@company.com" }]);
  expect(decode(id)?.[0].name).toBe("Workload 1");
  expect(decode("bad")).toBeNull();
});

it("rejects a missing required field", () => {
  const incomplete: Partial<typeof sample> = { ...sample };
  delete incomplete.requestsPerMonth;
  expect(intakeSchema.safeParse({ workloads: [incomplete] }).success).toBe(false);
});
it("creates unique public links for identical sanitized workloads", () => {
  const first = encode([sample]);
  const second = encode([sample]);
  expect(first).not.toBe(second);
  expect(decode(first)).toEqual(decode(second));
});
