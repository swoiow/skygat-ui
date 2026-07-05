<script setup lang="ts">
import { computed } from "vue";
import AppCard from "@/components/common/AppCard.vue";
import StatusBadge from "@/components/gateway/StatusBadge.vue";
import { useGatewayStore } from "@/stores/gateway.store";
import { useConfigStore } from "@/stores/config.store";
import { formatNumber, formatDuration } from "@/utils/format";
import { Activity, Server, Route, AlertTriangle } from "lucide-vue-next";

const gateway = useGatewayStore();
const config = useConfigStore();

const stats = computed(() => [
  {
    label: "Routes Enabled",
    value: gateway.enabledRoutes.length,
    total: gateway.routes.length,
    icon: Route,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    label: "Upstreams Healthy",
    value: gateway.healthyUpstreams.length,
    total: gateway.upstreams.length,
    icon: Server,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    label: "Unhealthy Nodes",
    value: gateway.unhealthyUpstreams.length,
    icon: AlertTriangle,
    color: gateway.unhealthyUpstreams.length > 0 ? "text-red-600" : "text-slate-400",
    bgColor: gateway.unhealthyUpstreams.length > 0 ? "bg-red-50" : "bg-slate-50",
  },
  {
    label: "Config Version",
    value: config.runtimeInfo?.config_version || "—",
    icon: Activity,
    color: "text-slate-600",
    bgColor: "bg-slate-50",
  },
]);
</script>

<template>
  <div class="animate-fade-in space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-lg font-semibold text-slate-900">Dashboard</h1>
        <p class="text-sm text-slate-500">Gateway control plane overview</p>
      </div>
      <div class="flex items-center gap-2">
        <StatusBadge
          :status="
            config.runtimeInfo?.status === 'running'
              ? 'running'
              : config.runtimeInfo?.status === 'error'
                ? 'error'
                : 'stopped'
          "
        />
        <span class="text-xs text-slate-400">{{ config.runtimeInfo?.version }}</span>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
      <div v-for="stat in stats" :key="stat.label" class="stat-card">
        <div class="flex items-start justify-between">
          <div>
            <p class="mb-1 text-xs text-slate-500">{{ stat.label }}</p>
            <p class="text-xl font-semibold text-slate-900">
              {{ typeof stat.value === "number" ? formatNumber(stat.value) : stat.value }}
            </p>
            <p v-if="stat.total !== undefined" class="mt-0.5 text-xs text-slate-400">
              of {{ stat.total }}
            </p>
          </div>
          <div class="flex h-8 w-8 items-center justify-center rounded-lg" :class="stat.bgColor">
            <component :is="stat.icon" class="h-4 w-4" :class="stat.color" />
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 lg:grid-cols-2">
      <AppCard title="Recent Routes" subtitle="Latest updated routes">
        <div class="space-y-1">
          <div
            v-for="route in gateway.routes.slice(0, 5)"
            :key="route.id"
            class="flex items-center justify-between rounded-lg px-2 py-2 transition-colors hover:bg-slate-50"
          >
            <div class="flex min-w-0 items-center gap-2">
              <span
                class="h-2 w-2 flex-shrink-0 rounded-full"
                :class="route.enabled ? 'bg-green-500' : 'bg-slate-300'"
              />
              <span class="truncate text-sm font-medium text-slate-700"
                >{{ route.host }}{{ route.match.path }}</span
              >
            </div>
            <span class="ml-2 flex-shrink-0 text-xs text-slate-400">{{ route.action.type }}</span>
          </div>
        </div>
      </AppCard>

      <AppCard title="Upstream Health" subtitle="Server status overview">
        <div class="space-y-1">
          <div
            v-for="upstream in gateway.upstreams"
            :key="upstream.id"
            class="flex items-center justify-between rounded-lg px-2 py-2 transition-colors hover:bg-slate-50"
          >
            <div class="flex min-w-0 items-center gap-2">
              <span
                class="h-2 w-2 flex-shrink-0 rounded-full"
                :class="
                  upstream.servers.some((s) => s.status === 'unhealthy')
                    ? 'bg-red-500'
                    : 'bg-green-500'
                "
              />
              <span class="truncate text-sm font-medium text-slate-700">{{ upstream.name }}</span>
            </div>
            <span class="ml-2 flex-shrink-0 text-xs text-slate-400">
              {{ upstream.servers.filter((s) => s.status === "healthy").length }}/{{
                upstream.servers.length
              }}
              healthy
            </span>
          </div>
        </div>
      </AppCard>
    </div>

    <AppCard title="Runtime Info">
      <div class="grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
        <div>
          <p class="text-xs text-slate-500">Uptime</p>
          <p class="font-medium text-slate-900">
            {{ formatDuration(config.runtimeInfo?.uptime_seconds || 0) }}
          </p>
        </div>
        <div>
          <p class="text-xs text-slate-500">Active Nodes</p>
          <p class="font-medium text-slate-900">
            {{ config.runtimeInfo?.active_nodes }}/{{ config.runtimeInfo?.node_count }}
          </p>
        </div>
        <div>
          <p class="text-xs text-slate-500">Last Reload</p>
          <p class="font-medium text-slate-900">
            {{
              config.runtimeInfo?.last_reload_at
                ? new Date(config.runtimeInfo.last_reload_at).toLocaleString()
                : "—"
            }}
          </p>
        </div>
        <div>
          <p class="text-xs text-slate-500">Reload Status</p>
          <StatusBadge
            :status="config.runtimeInfo?.last_reload_status === 'success' ? 'healthy' : 'error'"
          />
        </div>
      </div>
    </AppCard>
  </div>
</template>
