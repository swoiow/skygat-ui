import { http } from "./client";
import { mockRouteDtos } from "@/mock/gateway.mock";
import { routeDtoToModel, routesToUrlMap } from "@/schema/gateway.mapper";
import type { GatewayRoute, UrlMap } from "@/schema/gateway.schema";

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

export async function listRoutes(): Promise<GatewayRoute[]> {
  if (USE_MOCK) {
    return mockRouteDtos.map(routeDtoToModel);
  }
  const dtos = await http.get<GatewayRoute[]>("/routes");
  return dtos.map(routeDtoToModel);
}

export async function getUrlMap(): Promise<UrlMap> {
  if (USE_MOCK) {
    return routesToUrlMap(mockRouteDtos.map(routeDtoToModel));
  }
  const dtos = await http.get<GatewayRoute[]>("/routes");
  return routesToUrlMap(dtos.map(routeDtoToModel));
}

export async function getRoute(id: string): Promise<GatewayRoute> {
  if (USE_MOCK) {
    const dto = mockRouteDtos.find((r) => r.id === id);
    if (!dto) throw new Error(`Route ${id} not found`);
    return routeDtoToModel(dto);
  }
  const dto = await http.get<GatewayRoute>(`/routes/${id}`);
  return routeDtoToModel(dto);
}

export async function createRoute(route: Partial<GatewayRoute>): Promise<GatewayRoute> {
  if (USE_MOCK) {
    return routeDtoToModel({
      ...route,
      id: `route_${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as GatewayRoute);
  }
  return http.post<GatewayRoute>("/routes", route);
}

export async function updateRoute(id: string, route: Partial<GatewayRoute>): Promise<GatewayRoute> {
  if (USE_MOCK) {
    const existing = await getRoute(id);
    return { ...existing, ...route, updated_at: new Date().toISOString() };
  }
  return http.put<GatewayRoute>(`/routes/${id}`, route);
}

export async function deleteRoute(id: string): Promise<void> {
  if (USE_MOCK) return;
  await http.delete(`/routes/${id}`);
}
