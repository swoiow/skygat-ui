import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { GatewayRoute, UrlMap, Upstream } from "@/schema";
import * as routesApi from "@/api/routes.api";
import * as upstreamsApi from "@/api/upstreams.api";
import { routesToUrlMap } from "@/schema/gateway.mapper";

export const useGatewayStore = defineStore("gateway", () => {
  const routes = ref<GatewayRoute[]>([]);
  const upstreams = ref<Upstream[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const urlMap = computed<UrlMap>(() => routesToUrlMap(routes.value));

  const enabledRoutes = computed(() => routes.value.filter((r) => r.enabled));
  const disabledRoutes = computed(() => routes.value.filter((r) => !r.enabled));

  const healthyUpstreams = computed(() =>
    upstreams.value.filter((u) => u.servers.every((s) => s.status === "healthy")),
  );
  const unhealthyUpstreams = computed(() =>
    upstreams.value.filter((u) => u.servers.some((s) => s.status === "unhealthy")),
  );

  async function fetchRoutes() {
    loading.value = true;
    error.value = null;
    try {
      routes.value = await routesApi.listRoutes();
      console.log("[GatewayStore] fetchRoutes completed:", routes.value.length, "routes");
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to fetch routes";
      console.error("[GatewayStore] fetchRoutes error:", e);
    } finally {
      loading.value = false;
    }
  }

  async function fetchUpstreams() {
    loading.value = true;
    error.value = null;
    try {
      upstreams.value = await upstreamsApi.listUpstreams();
      console.log("[GatewayStore] fetchUpstreams completed:", upstreams.value.length, "upstreams");
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to fetch upstreams";
      console.error("[GatewayStore] fetchUpstreams error:", e);
    } finally {
      loading.value = false;
    }
  }

  async function fetchAll() {
    await Promise.all([fetchRoutes(), fetchUpstreams()]);
  }

  async function saveRoute(route: GatewayRoute) {
    const existing = routes.value.find((r) => r.id === route.id);
    if (existing) {
      Object.assign(existing, route, { updated_at: new Date().toISOString() });
    } else {
      routes.value.push(route);
    }
  }

  async function deleteRoute(id: string) {
    const idx = routes.value.findIndex((r) => r.id === id);
    if (idx >= 0) routes.value.splice(idx, 1);
  }

  async function saveUpstream(upstream: Upstream) {
    const existing = upstreams.value.find((u) => u.id === upstream.id);
    if (existing) {
      Object.assign(existing, upstream, { updated_at: new Date().toISOString() });
    } else {
      upstreams.value.push(upstream);
    }
  }

  async function deleteUpstream(id: string) {
    const idx = upstreams.value.findIndex((u) => u.id === id);
    if (idx >= 0) upstreams.value.splice(idx, 1);
  }

  function getUpstreamName(id: string | undefined): string {
    if (!id) return "—";
    return upstreams.value.find((u) => u.id === id)?.name || id;
  }

  return {
    routes,
    upstreams,
    loading,
    error,
    urlMap,
    enabledRoutes,
    disabledRoutes,
    healthyUpstreams,
    unhealthyUpstreams,
    fetchRoutes,
    fetchUpstreams,
    fetchAll,
    saveRoute,
    deleteRoute,
    saveUpstream,
    deleteUpstream,
    getUpstreamName,
  };
});
