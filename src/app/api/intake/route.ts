import { z } from "zod";
import { body, limit, reserve } from "@/lib/db";
import { prompt } from "@/lib/prompt";
import { parseIntake } from "@/lib/schema";
const fallback = (message: string) =>
  Response.json({ fallback: true, error: message });
export async function POST(req: Request) {
  try {
    const { description } = z
      .object({ description: z.string().trim().min(10).max(1500) })
      .strict()
      .parse(await body(req, 7000));
    if (!process.env.GEMINI_API_KEY)
      return fallback("AI is not configured. Please use the manual form.");
    if (!(await limit(req, "intake", 5)))
      return fallback(
        "Hourly limit reached. You can still use the manual form.",
      );
    if (!(await reserve()))
      return fallback("Daily AI budget reached. Manual entry is available.");
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "x-goog-api-key": process.env.GEMINI_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: prompt }] },
          contents: [{ role: "user", parts: [{ text: description }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0,
            maxOutputTokens: 4000,
          },
        }),
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!response.ok) throw Error("Provider error");
    const data = await response.json();
    const parts = data.candidates?.[0]?.content?.parts;
    const raw = Array.isArray(parts)
      ? parts
          .filter((part) => !part.thought)
          .map((part) => part.text ?? "")
          .join("")
      : "";
    const parsed = parseIntake(raw);
    return parsed.success
      ? Response.json(parsed.data)
      : fallback(
          "Could not validate the AI response. Please fill in the manual form.",
        );
  } catch {
    return fallback(
      "Could not auto-parse your description. Please fill in the manual form.",
    );
  }
}
