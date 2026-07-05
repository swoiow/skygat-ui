<script setup lang="ts">
import { computed } from "vue";
import { useConfigStore } from "@/stores/config.store";
import AppButton from "@/components/common/AppButton.vue";

const config = useConfigStore();

const statusText = computed(() => {
  if (config.pendingCount === 0) return "No pending changes";
  return `${config.pendingCount} pending change${config.pendingCount > 1 ? "s" : ""}`;
});

function handleValidate() {
  config.validate();
}

function handlePreview() {
  // Preview drawer placeholder
}

async function handleApply() {
  await config.apply();
}
</script>

<template>
  <div
    v-if="config.hasPendingChanges"
    class="animate-slide-up flex h-12 items-center justify-between border-t border-amber-200 bg-amber-50 px-4"
  >
    <div class="flex items-center gap-2">
      <div class="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
      <span class="text-sm font-medium text-amber-800">{{ statusText }}</span>
    </div>
    <div class="flex items-center gap-2">
      <AppButton variant="ghost" size="sm" @click="handleValidate">Validate</AppButton>
      <AppButton variant="ghost" size="sm" @click="handlePreview">Preview</AppButton>
      <AppButton variant="primary" size="sm" :loading="config.applying" @click="handleApply">
        Apply
      </AppButton>
    </div>
  </div>
</template>
