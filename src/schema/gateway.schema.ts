// This file has been split into modular schema files:
// - route.schema.ts (GatewayRoute, UrlMap, SecurityPolicy, DTOs, FormModel)
// - upstream.schema.ts (Upstream, UpstreamServer, HealthCheck, DTOs)
// - policy.schema.ts (Policy, PolicyDto)
// - runtime.schema.ts (RuntimeInfo, ConfigVersion, PendingChange, ValidateResult, RuntimeLog)
// - visitor.schema.ts (VisitorEvent, VisitorSummary, TrendPoint)
//
// This file is kept as a re-export shim for backward compatibility.
// All imports should now use "@/schema" (the index barrel).

export * from "./route.schema";
export * from "./upstream.schema";
export * from "./policy.schema";
export * from "./runtime.schema";
export * from "./visitor.schema";
