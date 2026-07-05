<script setup lang="ts">
import { Inbox } from 'lucide-vue-next'

defineProps<{
  title?: string
  message?: string
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center py-12 text-center">
    <Inbox class="h-10 w-10 text-slate-300 mb-3" />
    <p class="text-sm font-medium text-slate-600">{{ title || 'No data' }}</p>
    <p v-if="message" class="text-xs text-slate-400 mt-1">{{ message }}</p>
    <div v-if="$slots.default" class="mt-4">
      <slot />
    </div>
  </div>
</template>