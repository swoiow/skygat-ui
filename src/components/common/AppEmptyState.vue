<script setup lang="ts">
import { Inbox } from "lucide-vue-next";

defineProps<{
  title?: string;
  message?: string;
}>();
</script>

<template>
  <div class="flex flex-col items-center justify-center py-12 text-center">
    <Inbox class="mb-3 h-10 w-10 text-slate-300" />
    <p class="text-sm font-medium text-slate-600">{{ title || "No data" }}</p>
    <p v-if="message" class="mt-1 text-xs text-slate-400">{{ message }}</p>
    <div v-if="$slots.default" class="mt-4">
      <slot />
    </div>
  </div>
</template>
