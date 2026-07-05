export type UpstreamProtocol = "http" | "https" | "grpc" | "grpcs" | "tcp" | "udp";

export type UpstreamStrategy = "single" | "first_available" | "weighted" | "round_robin";

export type HealthCheckType = "http" | "tcp" | "grpc" | "none";

export type ServerStatus = "healthy" | "unhealthy" | "unknown" | "draining";

export interface HealthCheck {
  type: HealthCheckType;
  interval_seconds?: number;
  timeout_seconds?: number;
  healthy_threshold?: number;
  unhealthy_threshold?: number;
  path?: string;
  expected_status?: number;
}

export interface UpstreamServer {
  id: string;
  host: string;
  port: number;
  weight?: number;
  enabled: boolean;
  status?: ServerStatus;
  last_check?: string;
}

export interface RouteRef {
  route_id: string;
  host: string;
  path: string;
}

export interface Upstream {
  id: string;
  name: string;
  description?: string;
  protocol: UpstreamProtocol;
  strategy: UpstreamStrategy;
  servers: UpstreamServer[];
  health_check?: HealthCheck;
  used_by?: RouteRef[];
  metadata?: {
    region?: string;
    zone?: string;
    tags?: string[];
  };
  created_at?: string;
  updated_at?: string;
}
