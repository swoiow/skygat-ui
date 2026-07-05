export interface VisitorEvent {
  id: string;
  timestamp: string;
  ip_hash: string;
  ip_net?: string;
  country?: string;
  method: string;
  path: string;
  host: string;
  status_code: number;
  protocol: string;
  user_agent_summary?: string;
  response_time_ms?: number;
  upstream_name?: string;
  error?: string;
}

export interface VisitorSummary {
  requests_total: number;
  unique_ips: number;
  error_rate: number;
  p95_latency_ms: number;
  top_paths: Array<{ path: string; count: number }>;
  top_ip_hashes: Array<{ ip_hash: string; count: number }>;
  status_code_distribution: Record<string, number>;
  protocol_distribution: Record<string, number>;
}

export interface TrendPoint {
  timestamp: string;
  requests: number;
  unique_ips: number;
  errors: number;
}
