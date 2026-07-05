import { http } from "./client";
import { mockUpstreamDtos } from "@/mock/gateway.mock";
import { upstreamDtoToModel } from "@/schema/gateway.mapper";
import type { Upstream } from "@/schema/gateway.schema";

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

export async function listUpstreams(): Promise<Upstream[]> {
  if (USE_MOCK) {
    return mockUpstreamDtos.map(upstreamDtoToModel);
  }
  const dtos = await http.get<Upstream[]>("/upstreams");
  return dtos.map(upstreamDtoToModel);
}

export async function getUpstream(id: string): Promise<Upstream> {
  if (USE_MOCK) {
    const dto = mockUpstreamDtos.find((u) => u.id === id);
    if (!dto) throw new Error(`Upstream ${id} not found`);
    return upstreamDtoToModel(dto);
  }
  const dto = await http.get<Upstream>(`/upstreams/${id}`);
  return upstreamDtoToModel(dto);
}

export async function createUpstream(upstream: Partial<Upstream>): Promise<Upstream> {
  if (USE_MOCK) {
    return upstreamDtoToModel({
      ...upstream,
      id: `upstream_${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as Upstream);
  }
  return http.post<Upstream>("/upstreams", upstream);
}

export async function updateUpstream(id: string, upstream: Partial<Upstream>): Promise<Upstream> {
  if (USE_MOCK) {
    const existing = await getUpstream(id);
    return { ...existing, ...upstream, updated_at: new Date().toISOString() };
  }
  return http.put<Upstream>(`/upstreams/${id}`, upstream);
}

export async function deleteUpstream(id: string): Promise<void> {
  if (USE_MOCK) return;
  await http.delete(`/upstreams/${id}`);
}
