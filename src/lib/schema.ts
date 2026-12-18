import { z } from "zod";
import { tasks, qualities, providers, modelById } from "./catalog";
export const fields = [
  "name",
  "provider",
  "modelId",
  "requestsPerMonth",
  "avgInputTokens",
  "avgOutputTokens",
  "taskType",
  "qualityRequirement",
  "repeatedPrefixShare",
  "batchableShare",
] as const;
export const lineSchema = z
  .object({
    name: z.string().min(1).max(80),
    provider: z.enum(providers),
    modelId: z.string().max(80),
    requestsPerMonth: z.number().int().min(1).max(100000000),
    avgInputTokens: z.number().int().min(1).max(100000),
    avgOutputTokens: z.number().int().min(1).max(16000),
    taskType: z.enum(tasks),
    qualityRequirement: z.enum(qualities),
    repeatedPrefixShare: z.number().min(0).max(1),
    batchableShare: z.number().min(0).max(1),
    inferredFields: z.array(z.enum(fields)).max(10),
  })
  .strict()
  .superRefine((l, c) => {
    const m = modelById(l.modelId);
    if (!m || m.provider !== l.provider)
      c.addIssue({
        code: "custom",
        message: "Select a supported model for this provider",
        path: ["modelId"],
      });
  });
export const intakeSchema = z
  .object({ workloads: z.array(lineSchema).min(1).max(10) })
  .strict();
export type Line = z.infer<typeof lineSchema>;
export const sample: Line = {
  name: "Support assistant",
  provider: "openai",
  modelId: "gpt-6.3-astra",
  requestsPerMonth: 40000,
  avgInputTokens: 3500,
  avgOutputTokens: 400,
  taskType: "chat",
  qualityRequirement: "good_enough",
  repeatedPrefixShare: 0.6,
  batchableShare: 0.25,
  inferredFields: [],
};
export function parseIntake(raw: string) {
  try {
    return intakeSchema.safeParse(JSON.parse(raw));
  } catch {
    return { success: false as const };
  }
}
