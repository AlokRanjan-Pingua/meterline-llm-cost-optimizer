import { z } from "zod";
import { tasks, qualities, providers, modelById } from "./catalog";
import { fields } from "./workload";
export { fields, sample } from "./workload";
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
export function parseIntake(raw: string) {
  try {
    return intakeSchema.safeParse(JSON.parse(raw));
  } catch {
    return { success: false as const };
  }
}
