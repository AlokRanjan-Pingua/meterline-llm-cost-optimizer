import { intakeSchema, Line } from "./schema";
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
export function decode(id: string): Line[] | null {
  try {
    if (id.length > 13000 || !/^[-\w]+\.[-\w]+$/.test(id)) return null;
    const raw = decodeURIComponent(
      escape(atob(id.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))),
    );
    const p = intakeSchema.safeParse(JSON.parse(raw));
    return p.success ? sanitize(p.data.workloads) : null;
  } catch {
    return null;
  }
}
