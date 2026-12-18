import postgres from "postgres";
import { createHmac } from "node:crypto";
let db: ReturnType<typeof postgres> | undefined;
export function database() {
  if (!process.env.DATABASE_URL) throw Error("Database not configured");
  return (db ??= postgres(process.env.DATABASE_URL, {
    max: 2,
    connect_timeout: 5,
    idle_timeout: 20,
    prepare: false,
  }));
}
export async function limit(req: Request, kind: string, max: number) {
  if (!process.env.IP_HASH_SECRET) throw Error("IP hash secret missing");
  const ip =
    req.headers.get("x-vercel-forwarded-for")?.split(",")[0] ??
    req.headers.get("cf-connecting-ip") ??
    "unknown";
  const key = createHmac("sha256", process.env.IP_HASH_SECRET)
    .update(kind + ":" + ip)
    .digest("hex");
  const sql = database();
  const rows =
    await sql`insert into rate_limits (key, period, count) values (${key}, date_trunc('hour',now()),1) on conflict (key,period) do update set count=rate_limits.count+1 where rate_limits.count < ${max} returning count`;
  return rows.length > 0;
}
export async function reserve() {
  const sql = database();
  const rows =
    await sql`insert into llm_budget(day,cents) values ((now() at time zone 'UTC')::date,5) on conflict(day) do update set cents=llm_budget.cents+5 where llm_budget.cents<=445 returning cents`;
  return rows.length > 0;
}
export async function body(req: Request, max = 16000) {
  const reader = req.body?.getReader();
  if (!reader) throw Error("Missing body");
  const chunks: Uint8Array[] = [];
  let len = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    len += value.length;
    if (len > max) {
      await reader.cancel();
      throw Error("Too large");
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
