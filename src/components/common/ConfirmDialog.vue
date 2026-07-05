<script setup lang="ts">
import { useUiStore } from "@/stores/ui.store";
import AppButton from "./AppButton.vue";
import AppModal from "./AppModal.vue";

const ui = useUiStore();

function handleConfirm() {
  ui.confirmDialog.onConfirm?.();
  ui.hideConfirm();
}
</script>

<template>
  <AppModal
    :open="ui.confirmDialog.open"
    :title="ui.confirmDialog.title"
    size="sm"
    @close="ui.hideConfirm"
  >
    <p class="text-sm text-slate-600">{{ ui.confirmDialog.message }}</p>
    <template #footer>
      <AppButton variant="secondary" @click="ui.hideConfirm">
        {{ ui.confirmDialog.cancelText || "Cancel" }}
      </AppButton>
      <AppButton variant="danger" @click="handleConfirm">
        {{ ui.confirmDialog.confirmText || "Confirm" }}
      </AppButton>
    </template>
  </AppModal>
</template>
