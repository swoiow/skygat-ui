<script setup lang="ts">
import { useConfigStore } from "@/stores/config.store";
import AppCard from "@/components/common/AppCard.vue";
import StatusBadge from "@/components/gateway/StatusBadge.vue";
import AppButton from "@/components/common/AppButton.vue";
import { formatDate, formatDuration } from "@/utils/format";
import { CheckCircle, XCircle, AlertTriangle, RotateCcw } from "lucide-vue-next";

const config = useConfigStore();
</script>

<template>
  <div class="animate-fade-in space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-lg font-semibold text-slate-900">Runtime</h1>
        <p class="text-sm text-slate-500">Configuration management and runtime status</p>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
      <div class="stat-card">
        <div class="flex items-center gap-3">
          <div
            class="rounded-lg p-2"
            :class="config.runtimeInfo?.status === 'running' ? 'bg-green-50' : 'bg-red-50'"
          >
            <CheckCircle
              v-if="config.runtimeInfo?.status === 'running'"
              class="h-4 w-4 text-green-600"
            />
            <XCircle v-else class="h-4 w-4 text-red-600" />
          </div>
          <div>
            <p class="text-xs text-slate-500">Status</p>
            <p class="text-sm font-semibold text-slate-900 capitalize">
              {{ config.runtimeInfo?.status || "unknown" }}
            </p>
          </div>
        </div>
      </div>
      <div class="stat-card">
        <div>
          <p class="text-xs text-slate-500">Version</p>
          <p class="text-sm font-semibold text-slate-900">
            {{ config.runtimeInfo?.config_version || "—" }}
          </p>
        </div>
      </div>
      <div class="stat-card">
        <div>
          <p class="text-xs text-slate-500">Uptime</p>
          <p class="text-sm font-semibold text-slate-900">
            {{ formatDuration(config.runtimeInfo?.uptime_seconds || 0) }}
          </p>
        </div>
      </div>
      <div class="stat-card">
        <div>
          <p class="text-xs text-slate-500">Nodes</p>
          <p class="text-sm font-semibold text-slate-900">
            {{ config.runtimeInfo?.active_nodes }}/{{ config.runtimeInfo?.node_count }}
          </p>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 lg:grid-cols-2">
      <AppCard title="Pending Changes" subtitle="Unapplied configuration changes">
        <div
          v-if="config.pendingChanges.length === 0"
          class="py-4 text-center text-sm text-slate-400"
        >
          No pending changes
        </div>
        <div v-else class="space-y-1">
          <div
            v-for="change in config.pendingChanges"
            :key="change.id"
            class="flex items-center justify-between rounded-lg px-2 py-2 transition-colors hover:bg-slate-50"
          >
            <div class="flex items-center gap-2">
              <span
                class="h-2 w-2 rounded-full"
                :class="{
                  'bg-green-500': change.kind === 'create',
                  'bg-blue-500': change.kind === 'update',
                  'bg-red-500': change.kind === 'delete',
                }"
              />
              <span class="text-sm font-medium text-slate-700">{{ change.entity_name }}</span>
              <span class="text-xs text-slate-400">({{ change.entity_type }})</span>
            </div>
            <span class="text-xs text-slate-500">{{ change.summary }}</span>
          </div>
        </div>
      </AppCard>

      <AppCard title="Validation Result">
        <div v-if="!config.validateResult" class="py-4 text-center text-sm text-slate-400">
          Run validation to see results
        </div>
        <div v-else-if="config.validateResult.valid" class="flex items-center gap-2 text-green-600">
          <CheckCircle class="h-4 w-4" />
          <span class="text-sm font-medium">Configuration is valid</span>
        </div>
        <div v-else class="space-y-2">
          <div
            v-for="error in config.validateResult.errors"
            :key="error.code"
            class="flex items-start gap-2"
          >
            <XCircle class="mt-0.5 h-4 w-4 flex-shrink-0 text-red-500" />
            <div>
              <p class="text-sm text-red-700">{{ error.message }}</p>
              <p v-if="error.path" class="font-mono text-xs text-red-400">{{ error.path }}</p>
            </div>
          </div>
        </div>
        <div
          v-if="config.validateResult?.warnings?.length"
          class="mt-3 border-t border-slate-100 pt-3"
        >
          <div
            v-for="warn in config.validateResult.warnings"
            :key="warn.code"
            class="flex items-start gap-2"
          >
            <AlertTriangle class="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500" />
            <div>
              <p class="text-sm text-amber-700">{{ warn.message }}</p>
              <p v-if="warn.path" class="font-mono text-xs text-amber-400">{{ warn.path }}</p>
            </div>
          </div>
        </div>
      </AppCard>
    </div>

    <AppCard title="Config Versions" subtitle="Configuration history">
      <div class="space-y-1">
        <div
          v-for="version in config.versions"
          :key="version.id"
          class="flex items-center justify-between rounded-lg px-2 py-2 transition-colors hover:bg-slate-50"
        >
          <div class="flex items-center gap-3">
            <span class="font-mono text-sm font-medium text-slate-900">{{ version.version }}</span>
            <StatusBadge :status="version.status === 'active' ? 'healthy' : 'disabled'" />
            <span v-if="version.description" class="text-sm text-slate-600">{{
              version.description
            }}</span>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-xs text-slate-400">{{ formatDate(version.created_at) }}</span>
            <AppButton v-if="version.status !== 'active'" variant="ghost" size="sm">
              <RotateCcw class="mr-1 h-3 w-3" />
              Rollback
            </AppButton>
          </div>
        </div>
      </div>
    </AppCard>

    <AppCard title="Runtime Logs">
      <div class="space-y-1 font-mono text-xs">
        <div v-for="log in config.runtimeLogs" :key="log.id" class="flex items-start gap-2 py-1">
          <span class="flex-shrink-0 text-slate-400">
            {{ new Date(log.timestamp).toLocaleTimeString() }}
          </span>
          <span
            class="flex-shrink-0 rounded px-1.5 py-0.5 text-xs font-medium"
            :class="{
              'bg-blue-50 text-blue-700': log.level === 'info',
              'bg-amber-50 text-amber-700': log.level === 'warn',
              'bg-red-50 text-red-700': log.level === 'error',
            }"
          >
            {{ log.level }}
          </span>
          <span class="text-slate-700">{{ log.message }}</span>
        </div>
      </div>
    </AppCard>
  </div>
</template>
