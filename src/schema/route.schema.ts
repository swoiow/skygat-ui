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
