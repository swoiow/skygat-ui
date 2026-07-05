<script setup lang="ts">
import { ref } from "vue";
import { useGatewayStore } from "@/stores/gateway.store";
import AppCard from "@/components/common/AppCard.vue";
import AppBadge from "@/components/common/AppBadge.vue";
import ProtocolChips from "@/components/gateway/ProtocolChips.vue";
import PolicyBadges from "@/components/gateway/PolicyBadges.vue";
import StatusBadge from "@/components/gateway/StatusBadge.vue";
import AppButton from "@/components/common/AppButton.vue";
import { Plus, ChevronDown, ChevronRight } from "lucide-vue-next";

const gateway = useGatewayStore();
const expandedHosts = ref<Set<string>>(new Set(["api.example.com"]));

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

const actionLabels: Record<string, string> = {
  upstream: "Upstream",
  response: "Response",
  redirect: "Redirect",
  file: "File",
  deny: "Deny",
};
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-lg font-semibold text-slate-900">URL Map</h1>
        <p class="text-sm text-slate-500">Manage routing rules by host and path</p>
      </div>
      <AppButton variant="primary" size="sm">
        <Plus class="h-3.5 w-3.5" />
        Add Route
      </AppButton>
    </div>

    <div class="space-y-2">
      <AppCard v-for="group in gateway.urlMap.hosts" :key="group.host" :padding="false">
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
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="route in group.routes" :key="route.route_id" class="hover:bg-slate-50">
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
              </tr>
            </tbody>
          </table>
        </div>
      </AppCard>
    </div>
  </div>
</template>
