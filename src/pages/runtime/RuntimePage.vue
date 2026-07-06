<script setup lang="ts">
import { useConfigStore } from "@/stores/config.store";
import AppCard from "@/components/common/AppCard.vue";
import StatusBadge from "@/components/gateway/StatusBadge.vue";
import AppButton from "@/components/common/AppButton.vue";
import { formatDate, formatDuration } from "@/utils/format";
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Clock,
  Server,
  Tag,
  Activity,
} from "lucide-vue-next";

const config = useConfigStore();
</script>

<template>
  <div class="animate-fade-in space-y-5">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-lg font-semibold text-slate-900">Runtime</h1>
        <p class="text-sm text-slate-500">Configuration management and runtime status</p>
      </div>
      <StatusBadge :status="config.runtimeInfo?.status === 'running' ? 'healthy' : 'error'" />
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <div class="stat-card">
        <div class="flex items-center gap-3">
          <div
            class="flex h-9 w-9 items-center justify-center rounded-lg"
            :class="config.runtimeInfo?.status === 'running' ? 'bg-green-50' : 'bg-red-50'"
          >
            <Activity
              class="h-4 w-4"
              :class="config.runtimeInfo?.status === 'running' ? 'text-green-600' : 'text-red-600'"
            />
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
        <div class="flex items-center gap-3">
          <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
            <Tag class="h-4 w-4 text-blue-600" />
          </div>
          <div>
            <p class="text-xs text-slate-500">Version</p>
            <p class="text-sm font-semibold text-slate-900">
              {{ config.runtimeInfo?.config_version || "—" }}
            </p>
          </div>
        </div>
      </div>
      <div class="stat-card">
        <div class="flex items-center gap-3">
          <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50">
            <Clock class="h-4 w-4 text-amber-600" />
          </div>
          <div>
            <p class="text-xs text-slate-500">Uptime</p>
            <p class="text-sm font-semibold text-slate-900">
              {{ formatDuration(config.runtimeInfo?.uptime_seconds || 0) }}
            </p>
          </div>
        </div>
      </div>
      <div class="stat-card">
        <div class="flex items-center gap-3">
          <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50">
            <Server class="h-4 w-4 text-purple-600" />
          </div>
          <div>
            <p class="text-xs text-slate-500">Nodes</p>
            <p class="text-sm font-semibold text-slate-900">
              {{ config.runtimeInfo?.active_nodes }}/{{ config.runtimeInfo?.node_count }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <AppCard title="Pending Changes" subtitle="Unapplied configuration changes">
        <div
          v-if="config.pendingChanges.length === 0"
          class="flex flex-col items-center justify-center py-6 text-slate-400"
        >
          <CheckCircle class="mb-2 h-8 w-8 text-green-300" />
          <p class="text-sm">All changes applied</p>
        </div>
        <div v-else class="divide-y divide-slate-100">
          <div
            v-for="change in config.pendingChanges"
            :key="change.id"
            class="flex items-center justify-between py-3 first:pt-0 last:pb-0"
          >
            <div class="flex items-center gap-3">
              <span
                class="flex h-6 w-6 items-center justify-center rounded text-xs font-medium text-white"
                :class="{
                  'bg-green-500': change.kind === 'create',
                  'bg-blue-500': change.kind === 'update',
                  'bg-red-500': change.kind === 'delete',
                }"
              >
                {{ change.kind[0].toUpperCase() }}
              </span>
              <div>
                <p class="text-sm font-medium text-slate-900">{{ change.entity_name }}</p>
                <p class="text-xs text-slate-400">{{ change.entity_type }}</p>
              </div>
            </div>
            <span class="max-w-[200px] truncate text-xs text-slate-500">{{ change.summary }}</span>
          </div>
        </div>
      </AppCard>

      <AppCard title="Validation Result">
        <div
          v-if="!config.validateResult"
          class="flex flex-col items-center justify-center py-6 text-slate-400"
        >
          <AlertTriangle class="mb-2 h-8 w-8 text-slate-300" />
          <p class="text-sm">Run validation to see results</p>
        </div>
        <div
          v-else-if="config.validateResult.valid"
          class="flex items-center gap-3 rounded-lg bg-green-50 p-3"
        >
          <CheckCircle class="h-5 w-5 flex-shrink-0 text-green-600" />
          <span class="text-sm font-medium text-green-700">Configuration is valid</span>
        </div>
        <div v-else class="space-y-2">
          <div
            v-for="error in config.validateResult.errors"
            :key="error.code"
            class="flex items-start gap-2 rounded-lg bg-red-50 p-2"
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
          <p class="mb-2 text-xs font-medium text-slate-500">Warnings</p>
          <div
            v-for="warn in config.validateResult.warnings"
            :key="warn.code"
            class="flex items-start gap-2 rounded-lg bg-amber-50 p-2"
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

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <AppCard title="Config Versions" subtitle="Configuration history">
        <div class="divide-y divide-slate-100">
          <div
            v-for="version in config.versions"
            :key="version.id"
            class="flex items-center justify-between py-3 first:pt-0 last:pb-0"
          >
            <div class="flex items-center gap-3">
              <span class="font-mono text-sm font-medium text-slate-900">{{
                version.version
              }}</span>
              <StatusBadge :status="version.status === 'active' ? 'healthy' : 'disabled'" />
              <span v-if="version.description" class="text-sm text-slate-600">{{
                version.description
              }}</span>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-xs text-slate-400">{{ formatDate(version.created_at) }}</span>
              <AppButton
                v-if="version.status !== 'active'"
                variant="ghost"
                size="sm"
                @click="config.rollback(version.version)"
              >
                <RotateCcw class="mr-1 h-3 w-3" />
                Rollback
              </AppButton>
            </div>
          </div>
        </div>
      </AppCard>

      <AppCard title="Runtime Logs" subtitle="Recent system events">
        <div class="space-y-2">
          <div
            v-for="log in config.runtimeLogs"
            :key="log.id"
            class="flex items-start gap-2 rounded-lg px-2 py-2 transition-colors hover:bg-slate-50"
          >
            <span class="w-16 flex-shrink-0 font-mono text-xs text-slate-400">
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
            <span class="flex-1 text-sm text-slate-700">{{ log.message }}</span>
            <span v-if="log.source" class="flex-shrink-0 text-xs text-slate-400">
              {{ log.source }}
            </span>
          </div>
        </div>
      </AppCard>
    </div>
  </div>
</template>
