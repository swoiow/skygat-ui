<script setup lang="ts">
import { useRoute } from 'vue-router'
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
} from 'lucide-vue-next'
import { useUiStore } from '@/stores/ui.store'

const route = useRoute()
const ui = useUiStore()

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/url-map', label: 'URL Map', icon: Route },
  { path: '/upstreams', label: 'Upstreams', icon: Server },
  { path: '/runtime', label: 'Runtime', icon: Activity },
  { path: '/visitors', label: 'Visitors', icon: Users },
]

const secondaryItems = [
  { path: '/stream', label: 'Stream', icon: Radio },
  { path: '/grpc', label: 'gRPC', icon: Globe },
  { path: '/file-sites', label: 'File Sites', icon: FileBox },
  { path: '/settings', label: 'Settings', icon: Settings },
]

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<template>
  <aside
    class="flex flex-col bg-white border-r border-slate-200 transition-all duration-200"
    :class="ui.sidebarCollapsed ? 'w-14' : 'w-56'"
  >
    <div class="flex items-center h-12 px-3 border-b border-slate-200">
      <div v-if="!ui.sidebarCollapsed" class="flex items-center gap-2">
        <div class="w-6 h-6 rounded bg-slate-900 flex items-center justify-center">
          <span class="text-white text-xs font-bold">G</span>
        </div>
        <span class="text-sm font-semibold text-slate-900">SkyGat</span>
      </div>
      <div v-else class="w-6 h-6 rounded bg-slate-900 flex items-center justify-center mx-auto">
        <span class="text-white text-xs font-bold">G</span>
      </div>
    </div>

    <nav class="flex-1 py-2 overflow-y-auto">
      <div class="px-2 space-y-0.5">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm transition-colors"
          :class="isActive(item.path) ? 'bg-slate-100 text-slate-900 font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'"
        >
          <component :is="item.icon" class="h-4 w-4 flex-shrink-0" />
          <span v-if="!ui.sidebarCollapsed" class="truncate">{{ item.label }}</span>
        </router-link>
      </div>

      <div class="my-3 mx-3 border-t border-slate-100" />

      <div class="px-2 space-y-0.5">
        <router-link
          v-for="item in secondaryItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm transition-colors"
          :class="isActive(item.path) ? 'bg-slate-100 text-slate-900 font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'"
        >
          <component :is="item.icon" class="h-4 w-4 flex-shrink-0" />
          <span v-if="!ui.sidebarCollapsed" class="truncate">{{ item.label }}</span>
        </router-link>
      </div>
    </nav>

    <div class="p-2 border-t border-slate-200">
      <button
        class="flex items-center justify-center w-full px-2 py-1.5 text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-md transition-colors"
        @click="ui.toggleSidebar()"
      >
        <ChevronLeft v-if="!ui.sidebarCollapsed" class="h-4 w-4" />
        <ChevronRight v-else class="h-4 w-4" />
      </button>
    </div>
  </aside>
</template>