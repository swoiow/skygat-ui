import { z } from "zod";

// =============================================================================
// Gateway Protocol & Match Types
// =============================================================================

export const GatewayProtocolSchema = z.enum(["http1", "h2", "h3", "grpc", "tcp", "udp", "file"]);
export type GatewayProtocol = z.infer<typeof GatewayProtocolSchema>;

export const MatchTypeSchema = z.enum(["exact", "prefix", "regex"]);
export type MatchType = z.infer<typeof MatchTypeSchema>;

export const RouteActionTypeSchema = z.enum(["upstream", "response", "redirect", "file", "deny"]);
export type RouteActionType = z.infer<typeof RouteActionTypeSchema>;

export const RewriteModeSchema = z.enum(["keep", "strip_prefix", "replace_prefix", "full_path"]);
export type RewriteMode = z.infer<typeof RewriteModeSchema>;

// =============================================================================
// Security Policy Schema
// =============================================================================

export const SecurityPolicySchema = z.object({
  rate_limit: z
    .object({
      enabled: z.boolean(),
      rate: z.number().optional(),
      burst: z.number().optional(),
      key: z.string().optional(),
    })
    .optional(),
  source_restriction: z
    .object({
      mode: z.enum(["allow", "deny", "disabled"]),
      provider: z.string().optional(),
      cidrs: z.array(z.string()).optional(),
    })
    .optional(),
  bot_policy: z
    .object({
      mode: z.enum(["disabled", "challenge", "block"]),
    })
    .optional(),
  auth: z
    .object({
      mode: z.enum(["none", "basic", "bearer", "mtls"]),
    })
    .optional(),
});
export type SecurityPolicy = z.infer<typeof SecurityPolicySchema>;

// =============================================================================
// Gateway Route Schema (Domain Model)
// =============================================================================

export const GatewayRouteSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  enabled: z.boolean(),
  priority: z.number().int().default(100),
  host: z.string().min(1),
  protocols: z.array(GatewayProtocolSchema).default(["http1"]),
  match: z.object({
    type: MatchTypeSchema,
    path: z.string().min(1),
    methods: z.array(z.string()).default([]),
    headers: z.record(z.string(), z.string()).optional(),
    query: z.record(z.string(), z.string()).optional(),
  }),
  rewrite: z
    .object({
      mode: RewriteModeSchema,
      prefix: z.string().optional(),
    })
    .default({ mode: "keep" }),
  action: z.object({
    type: RouteActionTypeSchema,
    upstream_ref: z.string().optional(),
    file_site_ref: z.string().optional(),
    response: z
      .object({
        kind: z.enum(["text", "json"]),
        status_code: z.number().int(),
        body: z.string(),
      })
      .optional(),
    redirect: z
      .object({
        to: z.string(),
        code: z.number().int(),
      })
      .optional(),
  }),
  security: SecurityPolicySchema.optional(),
  meta: z
    .object({
      description: z.string().optional(),
      tags: z.array(z.string()).default([]),
    })
    .default({ tags: [] }),
  scope: z
    .object({
      nodes: z.array(z.string()).default([]),
    })
    .default({ nodes: [] }),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});
export type GatewayRoute = z.infer<typeof GatewayRouteSchema>;

// =============================================================================
// URL Map Schema
// =============================================================================

export const PathRuleSchema = z.object({
  route_id: z.string(),
  path: z.string(),
  match_type: MatchTypeSchema,
  methods: z.array(z.string()),
  protocols: z.array(GatewayProtocolSchema),
  action_type: RouteActionTypeSchema,
  upstream_ref: z.string().optional(),
  policies: z.array(z.string()).default([]),
  enabled: z.boolean(),
  priority: z.number().int(),
});
export type PathRule = z.infer<typeof PathRuleSchema>;

export const HostRuleSchema = z.object({
  host: z.string(),
  routes: z.array(PathRuleSchema),
});
export type HostRule = z.infer<typeof HostRuleSchema>;

export const UrlMapSchema = z.object({
  hosts: z.array(HostRuleSchema),
});
export type UrlMap = z.infer<typeof UrlMapSchema>;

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

// =============================================================================
// API DTO Schemas (Raw API Response Structures)
// =============================================================================

export const GatewayRouteDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  enabled: z.boolean(),
  host: z.string(),
  priority: z.number().int().optional(),
  protocols: z.array(z.string()).optional(),
  match: z.object({
    type: z.string(),
    path: z.string(),
    methods: z.array(z.string()).optional(),
    headers: z.record(z.string(), z.string()).optional(),
    query: z.record(z.string(), z.string()).optional(),
  }),
  action: z.object({
    type: z.string(),
    upstream_ref: z.string().optional(),
    file_site_ref: z.string().optional(),
    response: z
      .object({
        kind: z.string(),
        status_code: z.number().int(),
        body: z.string(),
      })
      .optional(),
    redirect: z
      .object({
        to: z.string(),
        code: z.number().int(),
      })
      .optional(),
  }),
  rewrite: z
    .object({
      mode: z.string(),
      prefix: z.string().optional(),
    })
    .optional(),
  security: z.any().optional(),
  meta: z
    .object({
      description: z.string().optional(),
      tags: z.array(z.string()).optional(),
    })
    .optional(),
  scope: z
    .object({
      nodes: z.array(z.string()).optional(),
    })
    .optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});
export type GatewayRouteDto = z.infer<typeof GatewayRouteDtoSchema>;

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

// =============================================================================
// Form Model Schemas
// =============================================================================

export const RouteFormModelSchema = z.object({
  id: z.string().optional(),
  name: z.string().default(""),
  enabled: z.boolean().default(true),
  host: z.string().default(""),
  priority: z.number().int().default(100),
  matchType: MatchTypeSchema.default("prefix"),
  path: z.string().default(""),
  methodsText: z.string().default(""),
  protocols: z.array(GatewayProtocolSchema).default(["http1"]),
  actionType: RouteActionTypeSchema.default("upstream"),
  upstreamRef: z.string().default(""),
  fileSiteRef: z.string().default(""),
  rewriteMode: RewriteModeSchema.default("keep"),
  rewritePrefix: z.string().default(""),
  rateLimitEnabled: z.boolean().default(false),
  rateLimitRate: z.number().int().default(1000),
  rateLimitBurst: z.number().int().default(200),
  description: z.string().default(""),
  tagsText: z.string().default(""),
});
export type RouteFormModel = z.infer<typeof RouteFormModelSchema>;
