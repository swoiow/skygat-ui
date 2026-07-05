import { z } from "zod";

// =============================================================================
// Runtime Schema
// =============================================================================

export const RuntimeStatusSchema = z.enum(["running", "stopped", "reloading", "error"]);
export type RuntimeStatus = z.infer<typeof RuntimeStatusSchema>;

export const RuntimeInfoSchema = z.object({
  status: RuntimeStatusSchema,
  version: z.string(),
  uptime_seconds: z.number().int(),
  node_count: z.number().int(),
  active_nodes: z.number().int(),
  config_version: z.string(),
  last_reload_at: z.string().optional(),
  last_reload_status: z.enum(["success", "failed"]).optional(),
  error_message: z.string().optional(),
});
export type RuntimeInfo = z.infer<typeof RuntimeInfoSchema>;

export const ConfigVersionSchema = z.object({
  id: z.string(),
  version: z.string(),
  created_at: z.string(),
  created_by: z.string().optional(),
  description: z.string().optional(),
  status: z.enum(["active", "pending", "rolled_back"]),
  change_count: z.number().int().optional(),
});
export type ConfigVersion = z.infer<typeof ConfigVersionSchema>;

export const PendingChangeSchema = z.object({
  id: z.string(),
  kind: z.enum(["create", "update", "delete"]),
  entity_type: z.enum(["route", "upstream", "policy"]),
  entity_id: z.string(),
  entity_name: z.string(),
  summary: z.string(),
});
export type PendingChange = z.infer<typeof PendingChangeSchema>;

export const ValidateResultSchema = z.object({
  valid: z.boolean(),
  errors: z.array(
    z.object({
      code: z.string(),
      message: z.string(),
      path: z.string().optional(),
    }),
  ),
  warnings: z.array(
    z.object({
      code: z.string(),
      message: z.string(),
      path: z.string().optional(),
    }),
  ),
});
export type ValidateResult = z.infer<typeof ValidateResultSchema>;

export const RuntimeLogSchema = z.object({
  id: z.string(),
  timestamp: z.string(),
  level: z.enum(["info", "warn", "error"]),
  message: z.string(),
  source: z.string().optional(),
});
export type RuntimeLog = z.infer<typeof RuntimeLogSchema>;
