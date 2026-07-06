<script setup lang="ts">
import { ref, computed } from "vue";
import { useGatewayStore } from "@/stores/gateway.store";
import AppCard from "@/components/common/AppCard.vue";
import AppBadge from "@/components/common/AppBadge.vue";
import StatusBadge from "@/components/gateway/StatusBadge.vue";
import AppButton from "@/components/common/AppButton.vue";
import AppTable from "@/components/common/AppTable.vue";
import UpstreamEditorDrawer from "@/components/gateway/UpstreamEditorDrawer.vue";
import ConfirmDialog from "@/components/common/ConfirmDialog.vue";
import type { Upstream } from "@/schema";
import { Plus, Server, Trash2, Edit2 } from "lucide-vue-next";

const gateway = useGatewayStore();

const upstreamDrawerOpen = ref(false);
const editingUpstream = ref<Upstream | null>(null);
const deleteConfirmOpen = ref(false);
const deletingUpstream = ref<Upstream | null>(null);

const tableData = computed(() =>
  gateway.upstreams.map((u) => ({
    id: u.id,
    name: u.name,
    protocol: u.protocol,
    strategy: u.strategy,
    targets: u.servers.length,
    healthy: u.servers.filter((s) => s.status === "healthy").length,
    used_by: u.used_by?.length || 0,
    updated_at: u.updated_at ? new Date(u.updated_at).toLocaleDateString() : "—",
  })),
);

const columns = [
  { key: "name", label: "Name" },
  { key: "protocol", label: "Protocol", width: "90px" },
  { key: "strategy", label: "Strategy", width: "110px" },
  { key: "targets", label: "Targets", align: "center" as const, width: "80px" },
  { key: "healthy", label: "Healthy", align: "center" as const, width: "80px" },
  { key: "used_by", label: "Used By", align: "center" as const, width: "80px" },
  { key: "updated_at", label: "Updated", width: "100px" },
];

function openAddUpstream() {
  editingUpstream.value = null;
  upstreamDrawerOpen.value = true;
}

function openEditUpstream(upstream: Upstream) {
  editingUpstream.value = upstream;
  upstreamDrawerOpen.value = true;
}

function handleUpstreamSaved(upstream: Upstream) {
  gateway.saveUpstream(upstream);
  upstreamDrawerOpen.value = false;
  editingUpstream.value = null;
}

function handleUpstreamDrawerClose() {
  upstreamDrawerOpen.value = false;
  editingUpstream.value = null;
}

function confirmDelete(upstream: Upstream) {
  deletingUpstream.value = upstream;
  deleteConfirmOpen.value = true;
}

function handleDelete() {
  if (deletingUpstream.value) {
    gateway.deleteUpstream(deletingUpstream.value.id);
  }
  deleteConfirmOpen.value = false;
  deletingUpstream.value = null;
}
</script>

<template>
  <div class="animate-fade-in space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-lg font-semibold text-slate-900">Upstreams</h1>
        <p class="text-sm text-slate-500">Manage backend server pools</p>
      </div>
      <AppButton variant="primary" size="sm" @click="openAddUpstream">
        <Plus class="h-3.5 w-3.5" />
        Add Upstream
      </AppButton>
    </div>

    <div class="grid grid-cols-1 gap-3 md:grid-cols-3">
      <div class="stat-card card-hover">
        <div class="flex items-center gap-3">
          <div class="stat-card-icon bg-blue-50">
            <Server class="h-4 w-4 text-blue-600" />
          </div>
          <div>
            <p class="stat-card-label">Total Upstreams</p>
            <p class="text-lg font-semibold text-slate-900">{{ gateway.upstreams.length }}</p>
          </div>
        </div>
      </div>
      <div class="stat-card card-hover">
        <div class="flex items-center gap-3">
          <div class="stat-card-icon bg-green-50">
            <Server class="h-4 w-4 text-green-600" />
          </div>
          <div>
            <p class="stat-card-label">Healthy</p>
            <p class="text-lg font-semibold text-slate-900">
              {{ gateway.healthyUpstreams.length }}
            </p>
          </div>
        </div>
      </div>
      <div class="stat-card card-hover">
        <div class="flex items-center gap-3">
          <div class="stat-card-icon bg-red-50">
            <Server class="h-4 w-4 text-red-600" />
          </div>
          <div>
            <p class="stat-card-label">Unhealthy</p>
            <p class="text-lg font-semibold text-slate-900">
              {{ gateway.unhealthyUpstreams.length }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <AppCard :padding="false">
      <AppTable :columns="columns" :data="tableData" row-key="id">
        <template #cell:name="{ row }">
          <span class="text-sm font-medium text-slate-900">{{ row.name }}</span>
        </template>
        <template #cell:protocol="{ row }">
          <AppBadge variant="protocol" size="sm">{{ row.protocol }}</AppBadge>
        </template>
        <template #cell:strategy="{ row }">
          <span class="text-xs text-slate-600">{{ row.strategy }}</span>
        </template>
        <template #cell:healthy="{ row }">
          <span class="text-sm text-slate-700">
            <span :class="row.healthy === row.targets ? 'text-green-600' : 'text-red-600'">
              {{ row.healthy }}
            </span>
            /{{ row.targets }}
          </span>
        </template>
        <template #cell:used_by="{ row }">
          <AppBadge v-if="row.used_by > 0" variant="info" size="sm"
            >{{ row.used_by }} routes</AppBadge
          >
          <span v-else class="text-xs text-slate-400">—</span>
        </template>
      </AppTable>
    </AppCard>

    <div v-for="upstream in gateway.upstreams" :key="upstream.id" class="card card-hover p-4">
      <div class="mb-3 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <h3 class="text-sm font-semibold text-slate-900">{{ upstream.name }}</h3>
          <AppBadge variant="protocol" size="sm">{{ upstream.protocol }}</AppBadge>
          <AppBadge variant="default" size="sm">{{ upstream.strategy }}</AppBadge>
        </div>
        <div class="flex items-center gap-1">
          <AppButton variant="ghost" size="sm" :icon="true" @click="openEditUpstream(upstream)">
            <Edit2 class="h-3.5 w-3.5" />
          </AppButton>
          <AppButton variant="ghost" size="sm" :icon="true" @click="confirmDelete(upstream)">
            <Trash2 class="h-3.5 w-3.5" />
          </AppButton>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <p class="mb-2 text-xs font-medium text-slate-500">Target Servers</p>
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-200">
                <th class="px-2 py-1 text-left text-xs font-medium text-slate-500">Host</th>
                <th class="px-2 py-1 text-left text-xs font-medium text-slate-500">Port</th>
                <th class="px-2 py-1 text-left text-xs font-medium text-slate-500">Weight</th>
                <th class="px-2 py-1 text-left text-xs font-medium text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="server in upstream.servers" :key="server.id">
                <td class="px-2 py-1 font-mono text-slate-700">{{ server.host }}</td>
                <td class="px-2 py-1 text-slate-700">{{ server.port }}</td>
                <td class="px-2 py-1 text-slate-700">{{ server.weight || 1 }}</td>
                <td class="px-2 py-1">
                  <StatusBadge
                    :status="
                      server.status === 'healthy'
                        ? 'healthy'
                        : server.status === 'unhealthy'
                          ? 'unhealthy'
                          : 'unknown'
                    "
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-if="upstream.used_by && upstream.used_by.length > 0">
          <p class="mb-2 text-xs font-medium text-slate-500">Used By Routes</p>
          <div class="space-y-1">
            <div
              v-for="ref in upstream.used_by"
              :key="ref.route_id"
              class="flex items-center gap-2 rounded bg-slate-50 px-2 py-1"
            >
              <span class="font-mono text-xs text-slate-700">{{ ref.host }}{{ ref.path }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <UpstreamEditorDrawer
      :open="upstreamDrawerOpen"
      :upstream="editingUpstream"
      @close="handleUpstreamDrawerClose"
      @saved="handleUpstreamSaved"
    />

    <ConfirmDialog
      :open="deleteConfirmOpen"
      title="Delete Upstream"
      :message="`Are you sure you want to delete upstream '${deletingUpstream?.name}'? This action cannot be undone.`"
      confirm-text="Delete"
      confirm-variant="danger"
      @confirm="handleDelete"
      @cancel="deleteConfirmOpen = false"
    />
  </div>
</template>
