<script setup lang="ts">
import AppCard from "@/components/common/AppCard.vue";
</script>

<template>
  <div class="space-y-4">
    <div>
      <h1 class="text-lg font-semibold text-slate-900">Settings</h1>
      <p class="text-sm text-slate-500">System configuration</p>
    </div>
    <AppCard title="General">
      <div class="space-y-4">
        <div>
          <label class="mb-1 block text-xs font-medium text-slate-600">Gateway Name</label>
          <input class="input max-w-sm" value="sky-gat-prod" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-slate-600">Admin Email</label>
          <input class="input max-w-sm" type="email" placeholder="admin@example.com" />
        </div>
      </div>
    </AppCard>
    <AppCard title="Danger Zone">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm font-medium text-slate-900">Reset Configuration</p>
          <p class="text-xs text-slate-500">Clear all routes and upstreams</p>
        </div>
        <button class="btn-danger">Reset</button>
      </div>
    </AppCard>
  </div>
</template>
