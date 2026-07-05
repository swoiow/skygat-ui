<script setup lang="ts">
import { Bell, Search } from 'lucide-vue-next'
</script>

<template>
  <header class="h-12 bg-white border-b border-slate-200 flex items-center justify-between px-4">
    <div class="flex items-center gap-3">
      <div class="relative">
        <Search class="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
        <input
          type="text"
          placeholder="Search routes, upstreams..."
          class="input pl-8 w-64 text-xs"
        />
      </div>
    </div>
    <div class="flex items-center gap-2">
      <button class="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-700">
        <Bell class="h-4 w-4" />
      </button>
      <div class="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center">
        <span class="text-xs font-medium text-slate-600">A</span>
      </div>
    </div>
  </header>
</template>