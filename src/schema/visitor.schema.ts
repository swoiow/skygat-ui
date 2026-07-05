import { z } from "zod";

// =============================================================================
// Visitor Schema
// =============================================================================

export const VisitorEventSchema = z.object({
  id: z.string(),
  timestamp: z.string(),
  ip_hash: z.string(),
  ip_net: z.string().optional(),
  country: z.string().optional(),
  method: z.string(),
  path: z.string(),
  host: z.string(),
  status_code: z.number().int(),
  protocol: z.string(),
  user_agent_summary: z.string().optional(),
  response_time_ms: z.number().int().optional(),
  upstream_name: z.string().optional(),
  error: z.string().optional(),
});
export type VisitorEvent = z.infer<typeof VisitorEventSchema>;

export const VisitorSummarySchema = z.object({
  requests_total: z.number().int(),
  unique_ips: z.number().int(),
  error_rate: z.number(),
  p95_latency_ms: z.number().int(),
  top_paths: z.array(z.object({ path: z.string(), count: z.number().int() })),
  top_ip_hashes: z.array(z.object({ ip_hash: z.string(), count: z.number().int() })),
  status_code_distribution: z.record(z.string(), z.number().int()),
  protocol_distribution: z.record(z.string(), z.number().int()),
});
export type VisitorSummary = z.infer<typeof VisitorSummarySchema>;

export const TrendPointSchema = z.object({
  timestamp: z.string(),
  requests: z.number().int(),
  unique_ips: z.number().int(),
  errors: z.number().int(),
});
export type TrendPoint = z.infer<typeof TrendPointSchema>;
