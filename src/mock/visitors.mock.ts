import {
  VisitorEventSchema,
  VisitorSummarySchema,
  TrendPointSchema,
  type VisitorEvent,
  type VisitorSummary,
  type TrendPoint,
} from "@/schema/gateway.schema";

export const mockVisitorSummary: VisitorSummary = {
  requests_total: 128493,
  unique_ips: 3842,
  error_rate: 0.023,
  p95_latency_ms: 45,
  top_paths: [
    { path: "/api/users", count: 42100 },
    { path: "/api/orders", count: 28400 },
    { path: "/api/v2/products", count: 18200 },
    { path: "/health", count: 12800 },
    { path: "/static/logo.png", count: 8900 },
  ],
  top_ip_hashes: [
    { ip_hash: "a1b2c3...", count: 12400 },
    { ip_hash: "d4e5f6...", count: 8200 },
    { ip_hash: "g7h8i9...", count: 5100 },
  ],
  status_code_distribution: {
    "200": 110000,
    "201": 8000,
    "301": 4900,
    "400": 3200,
    "404": 1800,
    "500": 593,
  },
  protocol_distribution: { http1: 45000, h2: 62000, h3: 18000, grpc: 3493 },
};

export function generateMockTrend(): TrendPoint[] {
  const points: TrendPoint[] = [];
  const now = Date.now();
  for (let i = 23; i >= 0; i--) {
    points.push({
      timestamp: new Date(now - i * 3600_000).toISOString(),
      requests: Math.floor(4000 + Math.random() * 3000),
      unique_ips: Math.floor(200 + Math.random() * 400),
      errors: Math.floor(Math.random() * 50),
    });
  }
  return points;
}

export function generateMockVisitorEvents(): VisitorEvent[] {
  const events: VisitorEvent[] = [];
  const paths = ["/api/users", "/api/orders", "/api/v2/products", "/health", "/static/logo.png"];
  const methods = ["GET", "POST", "PUT", "DELETE"];
  const statuses = [200, 200, 200, 200, 201, 301, 400, 404, 500];
  const protocols = ["http1", "h2", "h3", "grpc"];
  for (let i = 0; i < 50; i++) {
    events.push({
      id: `evt_${i}`,
      timestamp: new Date(Date.now() - i * 60_000).toISOString(),
      ip_hash: Math.random().toString(36).substring(2, 10),
      country: ["CN", "US", "JP", "DE"][Math.floor(Math.random() * 4)],
      method: methods[Math.floor(Math.random() * methods.length)],
      path: paths[Math.floor(Math.random() * paths.length)],
      host: "api.example.com",
      status_code: statuses[Math.floor(Math.random() * statuses.length)],
      protocol: protocols[Math.floor(Math.random() * protocols.length)],
      user_agent_summary: ["Chrome", "Firefox", "Safari", "curl", "Go-http"][
        Math.floor(Math.random() * 5)
      ],
      response_time_ms: Math.floor(10 + Math.random() * 200),
      upstream_name: ["api-service", "api-v2-service", "grpc-service"][
        Math.floor(Math.random() * 3)
      ],
    });
  }
  return events;
}

VisitorSummarySchema.parse(mockVisitorSummary);
for (const e of generateMockVisitorEvents()) VisitorEventSchema.parse(e);
for (const t of generateMockTrend()) TrendPointSchema.parse(t);
