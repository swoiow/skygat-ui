<script setup lang="ts">
defineProps<{
  title?: string;
  subtitle?: string;
  padding?: boolean;
}>();
</script>

<template>
  <div class="card" :class="{ 'p-4': padding !== false }">
    <div v-if="title || $slots.header" class="mb-3 flex items-center justify-between">
      <div>
        <h3 v-if="title" class="text-sm font-semibold text-slate-900">{{ title }}</h3>
        <p v-if="subtitle" class="mt-0.5 text-xs text-slate-500">{{ subtitle }}</p>
      </div>
      <slot name="header" />
    </div>
    <slot />
  </div>
</template>
