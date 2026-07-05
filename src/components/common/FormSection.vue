<script setup lang="ts">
defineProps<{
  title?: string;
  subtitle?: string;
}>();
</script>

<template>
  <div class="space-y-4">
    <div v-if="title || subtitle" class="border-b border-slate-200 pb-3">
      <h3 v-if="title" class="text-sm font-semibold text-slate-900">{{ title }}</h3>
      <p v-if="subtitle" class="mt-0.5 text-xs text-slate-500">{{ subtitle }}</p>
    </div>
    <div class="space-y-3">
      <slot />
    </div>
  </div>
</template>
