<script setup lang="ts">
defineProps<{
  title?: string
  subtitle?: string
  padding?: boolean
}>()
</script>

<template>
  <div class="card" :class="{ 'p-4': padding !== false }">
    <div v-if="title || $slots.header" class="flex items-center justify-between mb-3">
      <div>
        <h3 v-if="title" class="text-sm font-semibold text-slate-900">{{ title }}</h3>
        <p v-if="subtitle" class="text-xs text-slate-500 mt-0.5">{{ subtitle }}</p>
      </div>
      <slot name="header" />
    </div>
    <slot />
  </div>
</template>