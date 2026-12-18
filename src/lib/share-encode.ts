import type { Line } from "./schema";
export function sanitize(lines: Line[]) {
  return lines.map((l, i) => ({
    ...l,
    name: "Workload " + (i + 1),
    inferredFields: [],
  }));
}
export function encode(lines: Line[]) {
  const body = JSON.stringify({ workloads: sanitize(lines) });
  return (
    crypto.randomUUID() +
    "." +
    btoa(unescape(encodeURIComponent(body)))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "")
  );
}
