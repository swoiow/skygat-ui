export type RuntimeStatus = "running" | "stopped" | "reloading" | "error";

export interface RuntimeInfo {
  status: RuntimeStatus;
  version: string;
  uptime_seconds: number;
  node_count: number;
  active_nodes: number;
  config_version: string;
  last_reload_at?: string;
  last_reload_status?: "success" | "failed";
  error_message?: string;
}

export interface ConfigVersion {
  id: string;
  version: string;
  created_at: string;
  created_by?: string;
  description?: string;
  status: "active" | "pending" | "rolled_back";
  change_count?: number;
}

export interface PendingChange {
  id: string;
  kind: "create" | "update" | "delete";
  entity_type: "route" | "upstream" | "policy";
  entity_id: string;
  entity_name: string;
  summary: string;
}

export interface ValidateResult {
  valid: boolean;
  errors: Array<{ code: string; message: string; path?: string }>;
  warnings: Array<{ code: string; message: string; path?: string }>;
}

export interface RuntimeLog {
  id: string;
  timestamp: string;
  level: "info" | "warn" | "error";
  message: string;
  source?: string;
}
