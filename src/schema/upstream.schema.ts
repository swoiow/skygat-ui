import { z } from "zod";

// =============================================================================
// Upstream Schema
// =============================================================================

export const UpstreamProtocolSchema = z.enum(["http", "https", "grpc", "grpcs", "tcp", "udp"]);
export type UpstreamProtocol = z.infer<typeof UpstreamProtocolSchema>;

export const UpstreamStrategySchema = z.enum([
  "single",
  "first_available",
  "weighted",
  "round_robin",
]);
export type UpstreamStrategy = z.infer<typeof UpstreamStrategySchema>;

export const HealthCheckTypeSchema = z.enum(["http", "tcp", "grpc", "none"]);
export type HealthCheckType = z.infer<typeof HealthCheckTypeSchema>;

export const ServerStatusSchema = z.enum(["healthy", "unhealthy", "unknown", "draining"]);
export type ServerStatus = z.infer<typeof ServerStatusSchema>;

export const HealthCheckSchema = z.object({
  type: HealthCheckTypeSchema,
  interval_seconds: z.number().int().optional(),
  timeout_seconds: z.number().int().optional(),
  healthy_threshold: z.number().int().optional(),
  unhealthy_threshold: z.number().int().optional(),
  path: z.string().optional(),
  expected_status: z.number().int().optional(),
});
export type HealthCheck = z.infer<typeof HealthCheckSchema>;

export const UpstreamServerSchema = z.object({
  id: z.string().min(1),
  host: z.string().min(1),
  port: z.number().int().min(1).max(65535),
  weight: z.number().int().min(0).default(1),
  enabled: z.boolean(),
  status: ServerStatusSchema.default("unknown"),
  last_check: z.string().optional(),
});
export type UpstreamServer = z.infer<typeof UpstreamServerSchema>;

export const RouteRefSchema = z.object({
  route_id: z.string(),
  host: z.string(),
  path: z.string(),
});
export type RouteRef = z.infer<typeof RouteRefSchema>;

export const UpstreamSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional(),
  protocol: UpstreamProtocolSchema,
  strategy: UpstreamStrategySchema,
  servers: z.array(UpstreamServerSchema),
  health_check: HealthCheckSchema.optional(),
  used_by: z.array(RouteRefSchema).default([]),
  metadata: z
    .object({
      region: z.string().optional(),
      zone: z.string().optional(),
      tags: z.array(z.string()).optional(),
    })
    .optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});
export type Upstream = z.infer<typeof UpstreamSchema>;

// =============================================================================
// API DTO Schemas (Raw API Response Structures)
// =============================================================================

export const UpstreamDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  protocol: z.string(),
  strategy: z.string(),
  servers: z.array(
    z.object({
      id: z.string(),
      host: z.string(),
      port: z.number().int(),
      weight: z.number().int().optional(),
      enabled: z.boolean(),
      status: z.string().optional(),
      last_check: z.string().optional(),
    }),
  ),
  health_check: z
    .object({
      type: z.string(),
      interval_seconds: z.number().int().optional(),
      timeout_seconds: z.number().int().optional(),
      path: z.string().optional(),
      expected_status: z.number().int().optional(),
    })
    .optional(),
  used_by: z
    .array(
      z.object({
        route_id: z.string(),
        host: z.string(),
        path: z.string(),
      }),
    )
    .optional(),
  metadata: z
    .object({
      region: z.string().optional(),
      zone: z.string().optional(),
      tags: z.array(z.string()).optional(),
    })
    .optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});
export type UpstreamDto = z.infer<typeof UpstreamDtoSchema>;
