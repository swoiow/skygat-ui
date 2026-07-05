import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { GatewayRoute, UrlMap } from "@/schema/gateway.schema";
import type { Upstream } from "@/schema/gateway.schema";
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
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to fetch routes";
    } finally {
      loading.value = false;
    }
  }

  async function fetchUpstreams() {
    loading.value = true;
    error.value = null;
    try {
      upstreams.value = await upstreamsApi.listUpstreams();
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to fetch upstreams";
    } finally {
      loading.value = false;
    }
  }

  async function fetchAll() {
    await Promise.all([fetchRoutes(), fetchUpstreams()]);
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
    getUpstreamName,
  };
});
