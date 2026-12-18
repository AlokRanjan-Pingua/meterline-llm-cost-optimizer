import { intakeSchema, Line } from "./schema";
import { sanitize } from "./share-encode";
export { encode, sanitize } from "./share-encode";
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
