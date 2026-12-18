import { expect, it } from "vitest";
import { body, trustedIp } from "../db";

it("trusts one verified Vercel IP", () => {
  const req = new Request("https://example.test", {
    headers: { "x-forwarded-for": "203.0.113.10" },
  });
  expect(trustedIp(req, true)).toBe("203.0.113.10");
});
it("ignores proxy headers outside Vercel", () => {
  const req = new Request("https://example.test", {
    headers: {
      "x-forwarded-for": "203.0.113.10",
      "cf-connecting-ip": "203.0.113.11",
    },
  });
  expect(trustedIp(req, false)).toBe("unknown");
});
it("groups missing and malformed IPs instead of trusting spoofed fallback", () => {
  const req = new Request("https://example.test", {
    headers: {
      "x-forwarded-for": "invalid",
      "cf-connecting-ip": "203.0.113.11",
    },
  });
  expect(trustedIp(req, true)).toBe("unknown");
  expect(trustedIp(new Request("https://example.test"), true)).toBe("unknown");
});
it("rejects oversized JSON bodies", async () => {
  const req = new Request("https://example.test", {
    method: "POST",
    body: JSON.stringify({ description: "oversized" }),
  });
  await expect(body(req, 10)).rejects.toThrow("Too large");
});
it("accepts bounded JSON bodies and rejects malformed JSON", async () => {
  const req = new Request("https://example.test", {
    method: "POST",
    body: '{"ok":true}',
  });
  expect(await body(req, 100)).toEqual({ ok: true });
  await expect(
    body(
      new Request("https://example.test", { method: "POST", body: "not JSON" }),
      100,
    ),
  ).rejects.toThrow();
});
