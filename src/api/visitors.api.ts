import { http } from "./client";
import {
  mockVisitorSummary,
  generateMockTrend,
  generateMockVisitorEvents,
} from "@/mock/visitors.mock";
import type { VisitorSummary, TrendPoint, VisitorEvent } from "@/schema/gateway.schema";

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

export async function getVisitorSummary(): Promise<VisitorSummary> {
  if (USE_MOCK) return mockVisitorSummary;
  return http.get<VisitorSummary>("/visitors/summary");
}

export async function getVisitorTrend(): Promise<TrendPoint[]> {
  if (USE_MOCK) return generateMockTrend();
  return http.get<TrendPoint[]>("/visitors/trend");
}

export async function getVisitorEvents(): Promise<VisitorEvent[]> {
  if (USE_MOCK) return generateMockVisitorEvents();
  return http.get<VisitorEvent[]>("/visitors/events");
}
