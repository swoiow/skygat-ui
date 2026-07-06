<script setup lang="ts">
defineProps<{
  title?: string;
  subtitle?: string;
  padding?: boolean;
}>();
</script>

<template>
  <div class="card card-hover" :class="{ 'p-4': padding !== false }">
    <div v-if="title || $slots.header" class="mb-3 flex items-center justify-between">
      <div>
        <h3 v-if="title" class="section-title">{{ title }}</h3>
        <p v-if="subtitle" class="section-subtitle">{{ subtitle }}</p>
      </div>
      <slot name="header" />
    </div>
    <slot />
  </div>
</template>
