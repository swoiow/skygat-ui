<script setup lang="ts">
import { computed, ref } from "vue";
import { useConfigStore } from "@/stores/config.store";
import AppButton from "@/components/common/AppButton.vue";
import AppModal from "@/components/common/AppModal.vue";

const config = useConfigStore();
const previewOpen = ref(false);

const statusText = computed(() => {
  if (config.pendingCount === 0) return "No pending changes";
  return `${config.pendingCount} pending change${config.pendingCount > 1 ? "s" : ""}`;
});

function handleValidate() {
  config.validate();
}

function handlePreview() {
  previewOpen.value = true;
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

  <AppModal :open="previewOpen" title="Pending Changes" size="lg" @close="previewOpen = false">
    <div class="space-y-2">
      <div
        v-for="change in config.pendingChanges"
        :key="change.id"
        class="flex items-start gap-3 rounded-lg border border-slate-200 p-3"
      >
        <span
          class="mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded text-xs font-medium"
          :class="{
            'bg-green-100 text-green-700': change.kind === 'create',
            'bg-amber-100 text-amber-700': change.kind === 'update',
            'bg-red-100 text-red-700': change.kind === 'delete',
          }"
        >
          {{ change.kind[0].toUpperCase() }}
        </span>
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2">
            <span class="text-sm font-medium text-slate-900">{{ change.entity_name }}</span>
            <span class="text-xs text-slate-400">{{ change.entity_type }}</span>
          </div>
          <p class="mt-0.5 text-xs text-slate-500">{{ change.summary }}</p>
        </div>
      </div>
    </div>
    <template #footer>
      <AppButton variant="secondary" @click="previewOpen = false">Close</AppButton>
      <AppButton variant="primary" :loading="config.applying" @click="handleApply">
        Apply Changes
      </AppButton>
    </template>
  </AppModal>
</template>
