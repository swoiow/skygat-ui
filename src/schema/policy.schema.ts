import { z } from "zod";

// =============================================================================
// Policy Schema
// =============================================================================

export const PolicySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  type: z.enum(["rate_limit", "auth", "bot", "source_restriction", "cors", "custom"]),
  enabled: z.boolean(),
  priority: z.number().int().default(100),
  config: z.record(z.string(), z.any()),
  description: z.string().optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});
export type Policy = z.infer<typeof PolicySchema>;

// =============================================================================
// Policy DTO Schemas
// =============================================================================

export const PolicyDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.string(),
  enabled: z.boolean(),
  priority: z.number().int().optional(),
  config: z.record(z.string(), z.any()).optional(),
  description: z.string().optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});
export type PolicyDto = z.infer<typeof PolicyDtoSchema>;
