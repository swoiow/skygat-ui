<script setup lang="ts">
import { Loader2 } from 'lucide-vue-next'

defineProps<{
  text?: string
}>()
</script>

<template>
  <div class="flex items-center justify-center py-12">
    <Loader2 class="h-5 w-5 animate-spin text-slate-400 mr-2" />
    <span class="text-sm text-slate-500">{{ text || 'Loading...' }}</span>
  </div>
</template>