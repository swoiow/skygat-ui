<script setup lang="ts">
import { X } from "lucide-vue-next";

defineProps<{
  open: boolean;
  title?: string;
  size?: "sm" | "md" | "lg" | "xl";
}>();

const emit = defineEmits<{
  close: [];
}>();

const sizeClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
};
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/30" @click="emit('close')" />
        <div :class="['relative w-full rounded-lg bg-white shadow-xl', sizeClasses[size || 'md']]">
          <div
            v-if="title || $slots.header"
            class="flex items-center justify-between border-b border-slate-200 px-4 py-3"
          >
            <h2 class="text-sm font-semibold text-slate-900">{{ title }}</h2>
            <button
              class="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              @click="emit('close')"
            >
              <X class="h-4 w-4" />
            </button>
          </div>
          <div class="p-4">
            <slot />
          </div>
          <div
            v-if="$slots.footer"
            class="flex justify-end gap-2 rounded-b-lg border-t border-slate-200 bg-slate-50 px-4 py-3"
          >
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.15s ease;
}
.modal-enter-active > div:last-child,
.modal-leave-active > div:last-child {
  transition: transform 0.15s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from > div:last-child,
.modal-leave-to > div:last-child {
  transform: scale(0.95);
}
</style>
