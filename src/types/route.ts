export type GatewayProtocol = "http1" | "h2" | "h3" | "grpc" | "tcp" | "udp" | "file";

export type MatchType = "exact" | "prefix" | "regex";

export type RouteActionType = "upstream" | "response" | "redirect" | "file" | "deny";

export type RewriteMode = "keep" | "strip_prefix" | "replace_prefix" | "full_path";

export interface SecurityPolicy {
  rate_limit?: {
    enabled: boolean;
    rate?: number;
    burst?: number;
    key?: string;
  };
  source_restriction?: {
    mode: "allow" | "deny" | "disabled";
    provider?: string;
    cidrs?: string[];
  };
  bot_policy?: {
    mode: "disabled" | "challenge" | "block";
  };
  auth?: {
    mode: "none" | "basic" | "bearer" | "mtls";
  };
}

export interface GatewayRoute {
  id: string;
  name: string;
  enabled: boolean;
  priority: number;
  host: string;
  protocols: GatewayProtocol[];
  match: {
    type: MatchType;
    path: string;
    methods?: string[];
    headers?: Record<string, string>;
    query?: Record<string, string>;
  };
  rewrite?: {
    mode: RewriteMode;
    prefix?: string;
  };
  action: {
    type: RouteActionType;
    upstream_ref?: string;
    file_site_ref?: string;
    response?: {
      kind: "text" | "json";
      status_code: number;
      body: string;
    };
    redirect?: {
      to: string;
      code: number;
    };
  };
  security?: SecurityPolicy;
  meta?: {
    description?: string;
    tags?: string[];
  };
  scope?: {
    nodes?: string[];
  };
  created_at?: string;
  updated_at?: string;
}

export interface HostGroup {
  host: string;
  routes: GatewayRoute[];
}

export interface UrlMap {
  host_groups: HostGroup[];
}
