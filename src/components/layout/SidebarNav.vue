<script setup lang="ts">
import { useRoute } from "vue-router";
import {
  LayoutDashboard,
  Route,
  Server,
  Activity,
  Users,
  Settings,
  Radio,
  FileBox,
  Globe,
  ChevronLeft,
  ChevronRight,
} from "lucide-vue-next";
import { useUiStore } from "@/stores/ui.store";

const route = useRoute();
const ui = useUiStore();

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/url-map", label: "URL Map", icon: Route },
  { path: "/upstreams", label: "Upstreams", icon: Server },
  { path: "/runtime", label: "Runtime", icon: Activity },
  { path: "/visitors", label: "Visitors", icon: Users },
];

const secondaryItems = [
  { path: "/stream", label: "Stream", icon: Radio },
  { path: "/grpc", label: "gRPC", icon: Globe },
  { path: "/file-sites", label: "File Sites", icon: FileBox },
  { path: "/settings", label: "Settings", icon: Settings },
];

const isActive = (path: string) => {
  if (path === "/") return route.path === "/";
  return route.path.startsWith(path);
};
</script>

<template>
  <aside
    class="flex flex-col border-r border-slate-200 bg-white transition-all duration-200"
    :class="ui.sidebarCollapsed ? 'w-14' : 'w-56'"
  >
    <div class="flex h-12 items-center border-b border-slate-200 px-3">
      <div v-if="!ui.sidebarCollapsed" class="flex items-center gap-2">
        <div class="flex h-6 w-6 items-center justify-center rounded bg-slate-900">
          <span class="text-xs font-bold text-white">G</span>
        </div>
        <span class="text-sm font-semibold text-slate-900">SkyGat</span>
      </div>
      <div v-else class="mx-auto flex h-6 w-6 items-center justify-center rounded bg-slate-900">
        <span class="text-xs font-bold text-white">G</span>
      </div>
    </div>

    <nav class="flex-1 overflow-y-auto py-2">
      <div class="space-y-0.5 px-2">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors"
          :class="
            isActive(item.path)
              ? 'bg-slate-100 font-medium text-slate-900'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          "
        >
          <component :is="item.icon" class="h-4 w-4 flex-shrink-0" />
          <span v-if="!ui.sidebarCollapsed" class="truncate">{{ item.label }}</span>
        </router-link>
      </div>

      <div class="mx-3 my-3 border-t border-slate-100" />

      <div class="space-y-0.5 px-2">
        <router-link
          v-for="item in secondaryItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors"
          :class="
            isActive(item.path)
              ? 'bg-slate-100 font-medium text-slate-900'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          "
        >
          <component :is="item.icon" class="h-4 w-4 flex-shrink-0" />
          <span v-if="!ui.sidebarCollapsed" class="truncate">{{ item.label }}</span>
        </router-link>
      </div>
    </nav>

    <div class="border-t border-slate-200 p-2">
      <button
        class="flex w-full items-center justify-center rounded-md px-2 py-1.5 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700"
        @click="ui.toggleSidebar()"
      >
        <ChevronLeft v-if="!ui.sidebarCollapsed" class="h-4 w-4" />
        <ChevronRight v-else class="h-4 w-4" />
      </button>
    </div>
  </aside>
</template>
