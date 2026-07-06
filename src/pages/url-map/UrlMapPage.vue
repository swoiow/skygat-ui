<script setup lang="ts">
import { ref } from "vue";
import { useGatewayStore } from "@/stores/gateway.store";
import AppBadge from "@/components/common/AppBadge.vue";
import ProtocolChips from "@/components/gateway/ProtocolChips.vue";
import StatusBadge from "@/components/gateway/StatusBadge.vue";
import AppButton from "@/components/common/AppButton.vue";
import RouteEditorDrawer from "@/components/gateway/RouteEditorDrawer.vue";
import ConfirmDialog from "@/components/common/ConfirmDialog.vue";
import type { GatewayRoute } from "@/schema";
import { Plus, ChevronDown, ChevronRight, Edit2, Trash2 } from "lucide-vue-next";

const gateway = useGatewayStore();
const expandedHosts = ref<Set<string>>(new Set(["api.example.com"]));

const routeDrawerOpen = ref(false);
const editingRoute = ref<GatewayRoute | null>(null);
const deleteConfirmOpen = ref(false);
const deletingRoute = ref<GatewayRoute | null>(null);

function toggleHost(host: string) {
  if (expandedHosts.value.has(host)) {
    expandedHosts.value.delete(host);
  } else {
    expandedHosts.value.add(host);
  }
}

function isExpanded(host: string) {
  return expandedHosts.value.has(host);
}

function openAddRoute() {
  editingRoute.value = null;
  routeDrawerOpen.value = true;
}

function openEditRoute(route: GatewayRoute) {
  editingRoute.value = route;
  routeDrawerOpen.value = true;
}

function handleRouteSaved(route: GatewayRoute) {
  gateway.saveRoute(route);
  routeDrawerOpen.value = false;
  editingRoute.value = null;
}

function handleRouteDrawerClose() {
  routeDrawerOpen.value = false;
  editingRoute.value = null;
}

function confirmDelete(route: GatewayRoute) {
  deletingRoute.value = route;
  deleteConfirmOpen.value = true;
}

function handleDelete() {
  if (deletingRoute.value) {
    gateway.deleteRoute(deletingRoute.value.id);
  }
  deleteConfirmOpen.value = false;
  deletingRoute.value = null;
}

const actionLabels: Record<string, string> = {
  upstream: "Upstream",
  response: "Response",
  redirect: "Redirect",
  file: "File",
  deny: "Deny",
};
</script>

<template>
  <div class="animate-fade-in space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-lg font-semibold text-slate-900">URL Map</h1>
        <p class="text-sm text-slate-500">Manage routing rules by host and path</p>
      </div>
      <AppButton variant="primary" size="sm" @click="openAddRoute">
        <Plus class="h-3.5 w-3.5" />
        Add Route
      </AppButton>
    </div>

    <div class="space-y-2">
      <div
        v-for="group in gateway.urlMap.hosts"
        :key="group.host"
        class="card card-hover overflow-hidden"
      >
        <button
          class="flex w-full items-center justify-between px-4 py-3 transition-colors hover:bg-slate-50"
          @click="toggleHost(group.host)"
        >
          <div class="flex items-center gap-3">
            <ChevronRight v-if="!isExpanded(group.host)" class="h-4 w-4 text-slate-400" />
            <ChevronDown v-else class="h-4 w-4 text-slate-400" />
            <span class="font-mono text-sm font-semibold text-slate-900">{{ group.host }}</span>
            <AppBadge variant="default" size="sm">{{ group.routes.length }} routes</AppBadge>
          </div>
          <div class="flex items-center gap-2">
            <ProtocolChips
              :protocols="Array.from(new Set(group.routes.flatMap((r) => r.protocols)))"
              size="sm"
            />
          </div>
        </button>

        <div v-if="isExpanded(group.host)" class="border-t border-slate-200">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-200 bg-slate-50">
                <th class="px-4 py-2 text-left text-xs font-medium text-slate-500">Path</th>
                <th class="px-4 py-2 text-left text-xs font-medium text-slate-500">Match</th>
                <th class="px-4 py-2 text-left text-xs font-medium text-slate-500">Methods</th>
                <th class="px-4 py-2 text-left text-xs font-medium text-slate-500">Protocols</th>
                <th class="px-4 py-2 text-left text-xs font-medium text-slate-500">Action</th>
                <th class="px-4 py-2 text-left text-xs font-medium text-slate-500">Target</th>
                <th class="px-4 py-2 text-left text-xs font-medium text-slate-500">Policies</th>
                <th class="px-4 py-2 text-left text-xs font-medium text-slate-500">Status</th>
                <th class="px-4 py-2 text-right text-xs font-medium text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="route in group.routes" :key="route.route_id" class="table-row">
                <td class="px-4 py-2">
                  <span class="font-mono text-slate-900">{{ route.path }}</span>
                </td>
                <td class="px-4 py-2">
                  <AppBadge variant="default" size="sm">{{ route.match_type }}</AppBadge>
                </td>
                <td class="px-4 py-2">
                  <span class="text-xs text-slate-600">
                    {{ route.methods.join(", ") || "ANY" }}
                  </span>
                </td>
                <td class="px-4 py-2">
                  <ProtocolChips :protocols="route.protocols" size="sm" />
                </td>
                <td class="px-4 py-2">
                  <AppBadge
                    :variant="
                      route.action_type === 'upstream'
                        ? 'info'
                        : route.action_type === 'redirect'
                          ? 'warning'
                          : 'default'
                    "
                    size="sm"
                  >
                    {{ actionLabels[route.action_type] || route.action_type }}
                  </AppBadge>
                </td>
                <td class="px-4 py-2">
                  <span class="font-mono text-xs text-slate-600">
                    {{ route.upstream_ref ? gateway.getUpstreamName(route.upstream_ref) : "—" }}
                  </span>
                </td>
                <td class="px-4 py-2">
                  <div v-if="route.policies.length" class="flex flex-wrap gap-1">
                    <AppBadge
                      v-for="policy in route.policies"
                      :key="policy"
                      variant="info"
                      size="sm"
                    >
                      {{ policy }}
                    </AppBadge>
                  </div>
                  <span v-else class="text-xs text-slate-400">—</span>
                </td>
                <td class="px-4 py-2">
                  <StatusBadge :status="route.enabled ? 'enabled' : 'disabled'" />
                </td>
                <td class="px-4 py-2 text-right">
                  <div class="flex items-center justify-end gap-1">
                    <button
                      class="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                      @click.stop="
                        openEditRoute(gateway.routes.find((r) => r.id === route.route_id)!)
                      "
                    >
                      <Edit2 class="h-3.5 w-3.5" />
                    </button>
                    <button
                      class="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-500"
                      @click.stop="
                        confirmDelete(gateway.routes.find((r) => r.id === route.route_id)!)
                      "
                    >
                      <Trash2 class="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <RouteEditorDrawer
      :open="routeDrawerOpen"
      :route="editingRoute"
      @close="handleRouteDrawerClose"
      @saved="handleRouteSaved"
    />

    <ConfirmDialog
      :open="deleteConfirmOpen"
      title="Delete Route"
      :message="`Are you sure you want to delete route '${deletingRoute?.name}'? This action cannot be undone.`"
      confirm-text="Delete"
      confirm-variant="danger"
      @confirm="handleDelete"
      @cancel="deleteConfirmOpen = false"
    />
  </div>
</template>
