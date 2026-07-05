import {
  RuntimeInfoSchema,
  ConfigVersionSchema,
  PendingChangeSchema,
  ValidateResultSchema,
  RuntimeLogSchema,
  type RuntimeInfo,
  type ConfigVersion,
  type PendingChange,
  type ValidateResult,
  type RuntimeLog,
} from "@/schema/gateway.schema";

export const mockRuntimeInfo: RuntimeInfo = {
  status: "running",
  version: "sky-gat/0.1.0-alpha",
  uptime_seconds: 86400 * 3,
  node_count: 3,
  active_nodes: 3,
  config_version: "v7",
  last_reload_at: "2026-07-05T20:00:00Z",
  last_reload_status: "success",
};

export const mockConfigVersions: ConfigVersion[] = [
  {
    id: "ver_7",
    version: "v7",
    created_at: "2026-07-05T20:00:00Z",
    description: "Add api-v2 route",
    status: "active",
    change_count: 1,
  },
  {
    id: "ver_6",
    version: "v6",
    created_at: "2026-07-04T18:30:00Z",
    description: "Update rate limits",
    status: "rolled_back",
    change_count: 2,
  },
  {
    id: "ver_5",
    version: "v5",
    created_at: "2026-07-03T16:00:00Z",
    description: "Disable admin panel",
    status: "rolled_back",
    change_count: 1,
  },
  {
    id: "ver_4",
    version: "v4",
    created_at: "2026-07-02T14:00:00Z",
    description: "Add gRPC service",
    status: "rolled_back",
    change_count: 3,
  },
  {
    id: "ver_3",
    version: "v3",
    created_at: "2026-07-01T10:30:00Z",
    description: "Initial production config",
    status: "rolled_back",
    change_count: 5,
  },
];

export const mockPendingChanges: PendingChange[] = [
  {
    id: "chg_1",
    kind: "update",
    entity_type: "route",
    entity_id: "route_1",
    entity_name: "api-main",
    summary: "Increase rate limit to 2000/s",
  },
  {
    id: "chg_2",
    kind: "create",
    entity_type: "route",
    entity_id: "route_new",
    entity_name: "webhooks",
    summary: "Add /webhooks route",
  },
  {
    id: "chg_3",
    kind: "delete",
    entity_type: "upstream",
    entity_id: "upstream_old",
    entity_name: "legacy-pool",
    summary: "Remove unused upstream",
  },
];

export const mockValidateResult: ValidateResult = {
  valid: true,
  errors: [],
  warnings: [
    {
      code: "W001",
      message: "Route api-main has no circuit breaker configured",
      path: "routes[0]",
    },
  ],
};

export const mockRuntimeLogs: RuntimeLog[] = [
  {
    id: "log_1",
    timestamp: "2026-07-05T21:35:00Z",
    level: "info",
    message: "Config reloaded successfully",
    source: "runtime",
  },
  {
    id: "log_2",
    timestamp: "2026-07-05T21:30:00Z",
    level: "warn",
    message: "Upstream api-service node 10.0.1.12 marked unhealthy",
    source: "health-check",
  },
  {
    id: "log_3",
    timestamp: "2026-07-05T21:00:00Z",
    level: "info",
    message: "Node node-3 joined cluster",
    source: "cluster",
  },
  {
    id: "log_4",
    timestamp: "2026-07-05T20:45:00Z",
    level: "error",
    message: "Failed to connect to upstream legacy-pool: connection refused",
    source: "proxy",
  },
  {
    id: "log_5",
    timestamp: "2026-07-05T20:30:00Z",
    level: "info",
    message: "Rate limit triggered for client a1b2c3... on /api/users",
    source: "security",
  },
];

RuntimeInfoSchema.parse(mockRuntimeInfo);
for (const v of mockConfigVersions) ConfigVersionSchema.parse(v);
for (const c of mockPendingChanges) PendingChangeSchema.parse(c);
ValidateResultSchema.parse(mockValidateResult);
for (const l of mockRuntimeLogs) RuntimeLogSchema.parse(l);
