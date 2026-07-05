<script setup lang="ts">
import { ref, onMounted } from "vue";
import AppCard from "@/components/common/AppCard.vue";
import AppTable from "@/components/common/AppTable.vue";
import AppBadge from "@/components/common/AppBadge.vue";
import { getVisitorSummary, getVisitorEvents } from "@/api/visitors.api";
import type { VisitorSummary, VisitorEvent } from "@/schema";
import { formatNumber } from "@/utils/format";
import { Users, Globe, TrendingUp, AlertTriangle } from "lucide-vue-next";

const summary = ref<VisitorSummary | null>(null);
const events = ref<VisitorEvent[]>([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const [s, e] = await Promise.all([getVisitorSummary(), getVisitorEvents()]);
    summary.value = s;
    events.value = e;
  } finally {
    loading.value = false;
  }
});

const eventColumns = [
  { key: "timestamp", label: "Time", width: "100px" },
  { key: "ip_hash", label: "IP Hash", width: "100px" },
  { key: "country", label: "Country", width: "70px" },
  { key: "method", label: "Method", width: "80px" },
  { key: "path", label: "Path" },
  { key: "status_code", label: "Status", width: "70px" },
  { key: "protocol", label: "Protocol", width: "80px" },
  { key: "response_time_ms", label: "Latency", width: "80px", align: "right" as const },
];
</script>

<template>
  <div class="animate-fade-in space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-lg font-semibold text-slate-900">Visitors</h1>
        <p class="text-sm text-slate-500">Access statistics and visitor events</p>
      </div>
    </div>

    <div v-if="loading" class="py-12 text-center text-slate-400">Loading...</div>

    <template v-else-if="summary">
      <div class="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
        <div class="stat-card">
          <div class="flex items-center gap-3">
            <div class="rounded-lg bg-blue-50 p-2">
              <TrendingUp class="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <p class="text-xs text-slate-500">Requests (24h)</p>
              <p class="text-lg font-semibold text-slate-900">
                {{ formatNumber(summary.requests_total) }}
              </p>
            </div>
          </div>
        </div>
        <div class="stat-card">
          <div class="flex items-center gap-3">
            <div class="rounded-lg bg-green-50 p-2">
              <Users class="h-4 w-4 text-green-600" />
            </div>
            <div>
              <p class="text-xs text-slate-500">Unique IPs</p>
              <p class="text-lg font-semibold text-slate-900">
                {{ formatNumber(summary.unique_ips) }}
              </p>
            </div>
          </div>
        </div>
        <div class="stat-card">
          <div class="flex items-center gap-3">
            <div class="rounded-lg bg-red-50 p-2">
              <AlertTriangle class="h-4 w-4 text-red-600" />
            </div>
            <div>
              <p class="text-xs text-slate-500">Error Rate</p>
              <p class="text-lg font-semibold text-slate-900">
                {{ (summary.error_rate * 100).toFixed(2) }}%
              </p>
            </div>
          </div>
        </div>
        <div class="stat-card">
          <div class="flex items-center gap-3">
            <div class="rounded-lg bg-amber-50 p-2">
              <Globe class="h-4 w-4 text-amber-600" />
            </div>
            <div>
              <p class="text-xs text-slate-500">P95 Latency</p>
              <p class="text-lg font-semibold text-slate-900">{{ summary.p95_latency_ms }}ms</p>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <AppCard title="Top Paths">
          <div class="space-y-1">
            <div
              v-for="item in summary.top_paths"
              :key="item.path"
              class="flex items-center justify-between rounded-lg px-2 py-2 transition-colors hover:bg-slate-50"
            >
              <span class="font-mono text-sm text-slate-700">{{ item.path }}</span>
              <span class="text-sm text-slate-500">{{ formatNumber(item.count) }}</span>
            </div>
          </div>
        </AppCard>

        <AppCard title="Protocol Distribution">
          <div class="space-y-1">
            <div
              v-for="(count, proto) in summary.protocol_distribution"
              :key="proto"
              class="flex items-center justify-between rounded-lg px-2 py-2 transition-colors hover:bg-slate-50"
            >
              <AppBadge variant="protocol" size="md">{{ proto }}</AppBadge>
              <span class="text-sm text-slate-500">{{ formatNumber(count) }}</span>
            </div>
          </div>
        </AppCard>
      </div>

      <AppCard title="Access Log" subtitle="Recent visitor events" :padding="false">
        <AppTable :columns="eventColumns" :data="events" row-key="id">
          <template #cell:timestamp="{ value }">
            <span class="text-xs text-slate-500">{{ new Date(value).toLocaleTimeString() }}</span>
          </template>
          <template #cell:ip_hash="{ value }">
            <span class="font-mono text-xs text-slate-600">{{ value }}</span>
          </template>
          <template #cell:method="{ value }">
            <AppBadge
              :variant="
                value === 'GET'
                  ? 'info'
                  : value === 'POST'
                    ? 'success'
                    : value === 'DELETE'
                      ? 'error'
                      : 'default'
              "
              size="sm"
            >
              {{ value }}
            </AppBadge>
          </template>
          <template #cell:path="{ value }">
            <span class="font-mono text-xs text-slate-700">{{ value }}</span>
          </template>
          <template #cell:status_code="{ value }">
            <span
              class="text-xs font-medium"
              :class="{
                'text-green-600': String(value).startsWith('2'),
                'text-blue-600': String(value).startsWith('3'),
                'text-amber-600': String(value).startsWith('4'),
                'text-red-600': String(value).startsWith('5'),
              }"
            >
              {{ value }}
            </span>
          </template>
          <template #cell:protocol="{ value }">
            <AppBadge variant="protocol" size="sm">{{ value }}</AppBadge>
          </template>
          <template #cell:response_time_ms="{ value }">
            <span class="text-xs text-slate-500">{{ value }}ms</span>
          </template>
        </AppTable>
      </AppCard>
    </template>
  </div>
</template>
