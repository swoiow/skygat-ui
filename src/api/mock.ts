// Re-export all mock data from the new modular mock directory
export * from "@/mock";

// Re-export mapper functions for convenience
export {
  routeDtoToModel,
  upstreamDtoToModel,
  routeModelToDto,
  routesToUrlMap,
  modelToRouteForm,
  routeFormToModel,
} from "@/schema/gateway.mapper";

// Re-export schema types for convenience
export type {
  GatewayRoute,
  GatewayRouteDto,
  Upstream,
  UpstreamDto,
  UrlMap,
  PathRule,
  HostRule,
  RouteFormModel,
  SecurityPolicy,
  RuntimeInfo,
  ConfigVersion,
  PendingChange,
  ValidateResult,
  RuntimeLog,
  VisitorEvent,
  VisitorSummary,
  TrendPoint,
} from "@/schema/gateway.schema";
