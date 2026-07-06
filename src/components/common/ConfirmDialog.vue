<script setup lang="ts">
import { computed } from "vue";
import { useUiStore } from "@/stores/ui.store";
import AppButton from "./AppButton.vue";
import AppModal from "./AppModal.vue";

const props = defineProps<{
  open?: boolean;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: "primary" | "secondary" | "danger";
}>();

const emit = defineEmits<{
  confirm: [];
  cancel: [];
}>();

const ui = useUiStore();

const isOpen = computed(() => props.open ?? ui.confirmDialog.open);
const title = computed(() => props.title ?? ui.confirmDialog.title);
const message = computed(() => props.message ?? ui.confirmDialog.message);
const confirmText = computed(() => props.confirmText ?? ui.confirmDialog.confirmText ?? "Confirm");
const cancelText = computed(() => props.cancelText ?? ui.confirmDialog.cancelText ?? "Cancel");
const confirmVariant = computed(() => props.confirmVariant ?? "danger");

function handleConfirm() {
  if (props.open) {
    emit("confirm");
  } else {
    ui.confirmDialog.onConfirm?.();
    ui.hideConfirm();
  }
}

function handleCancel() {
  if (props.open) {
    emit("cancel");
  } else {
    ui.hideConfirm();
  }
}
</script>

<template>
  <AppModal :open="isOpen" :title="title" size="sm" @close="handleCancel">
    <p class="text-sm text-slate-600">{{ message }}</p>
    <template #footer>
      <AppButton variant="secondary" @click="handleCancel">{{ cancelText }}</AppButton>
      <AppButton :variant="confirmVariant" @click="handleConfirm">{{ confirmText }}</AppButton>
    </template>
  </AppModal>
</template>
