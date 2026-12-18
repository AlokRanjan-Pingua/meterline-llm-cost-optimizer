import { z } from "zod";
import { body, database, limit, limitEmail } from "@/lib/db";
import { decode } from "@/lib/share";
const schema = z
  .object({
    email: z.string().email().max(254),
    company: z.string().max(100).optional(),
    role: z.string().max(100).optional(),
    band: z
      .enum(["", "under_50", "50_1000", "1000_10000", "over_10000"])
      .optional(),
    reportId: z.string().max(13000),
    intent: z.enum(["save", "alert", "call"]),
  })
  .strict();
export async function POST(req: Request) {
  try {
    const d = schema.parse(await body(req, 18000));
    if (!decode(d.reportId))
      return Response.json({ error: "Invalid report" }, { status: 400 });
    if (!(await limit(req, "lead", 3)))
      return Response.json({ error: "Hourly limit reached" }, { status: 429 });
    const sql = database();
    await sql`insert into leads(email,company,role,band,report_id,intent) values (${d.email},${d.company ?? ""},${d.role ?? ""},${d.band ?? ""},${d.reportId},${d.intent})`;
    if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM)
      return Response.json({ saved: true, emailed: false });
    const url = new URL(
      "/r/" + d.reportId,
      process.env.PUBLIC_URL || new URL(req.url).origin,
    ).href;
    try {
      if (!(await limitEmail(d.email)))
        return Response.json({ saved: true, emailed: false });
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + process.env.RESEND_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM,
          to: [d.email],
          subject: "Your Meterline report",
          text:
            "Your report: " +
            url +
            "\nAnyone with this link can see the sanitized workload volumes.",
        }),
        signal: AbortSignal.timeout(8000),
      });
      return Response.json({ saved: true, emailed: r.ok });
    } catch {
      return Response.json({ saved: true, emailed: false });
    }
  } catch {
    return Response.json(
      {
        error:
          "Could not save your contact. Please copy the report link instead.",
      },
      { status: 503 },
    );
  }
}
