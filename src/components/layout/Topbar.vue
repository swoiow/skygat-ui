<script setup lang="ts">
import { Bell, Search } from "lucide-vue-next";
</script>

<template>
  <header class="flex h-12 items-center justify-between border-b border-slate-200 bg-white px-4">
    <div class="flex items-center gap-3">
      <div class="relative">
        <Search class="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search routes, upstreams..."
          class="input w-64 pl-8 text-xs"
        />
      </div>
    </div>
    <div class="flex items-center gap-2">
      <button class="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700">
        <Bell class="h-4 w-4" />
      </button>
      <div class="flex h-7 w-7 items-center justify-center rounded-full bg-slate-200">
        <span class="text-xs font-medium text-slate-600">A</span>
      </div>
    </div>
  </header>
</template>
