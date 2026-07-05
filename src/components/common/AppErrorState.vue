<script setup lang="ts">
import { AlertTriangle } from 'lucide-vue-next'

defineProps<{
  title?: string
  message?: string
  retryable?: boolean
}>()

const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center py-12 text-center">
    <AlertTriangle class="h-10 w-10 text-red-400 mb-3" />
    <p class="text-sm font-medium text-slate-600">{{ title || 'Something went wrong' }}</p>
    <p v-if="message" class="text-xs text-slate-400 mt-1 max-w-sm">{{ message }}</p>
    <button v-if="retryable" class="btn-secondary mt-4" @click="emit('retry')">
      Try Again
    </button>
  </div>
</template>