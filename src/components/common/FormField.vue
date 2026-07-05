<script setup lang="ts">
defineProps<{
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
}>();
</script>

<template>
  <div class="space-y-1">
    <label class="flex items-center gap-1 text-xs font-medium text-slate-700">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    <slot />
    <p v-if="error" class="text-xs text-red-500">{{ error }}</p>
    <p v-else-if="hint" class="text-xs text-slate-400">{{ hint }}</p>
  </div>
</template>
