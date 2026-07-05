<script setup lang="ts">
import { X } from "lucide-vue-next";

defineProps<{
  open: boolean;
  title?: string;
  width?: string;
}>();

const emit = defineEmits<{
  close: [];
}>();
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="open" class="fixed inset-0 z-50 flex justify-end">
        <div class="absolute inset-0 bg-black/20" @click="emit('close')" />
        <div
          class="relative flex h-full flex-col overflow-hidden bg-white shadow-xl"
          :style="{ width: width || '500px' }"
        >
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
          <div class="flex-1 overflow-y-auto p-4">
            <slot />
          </div>
          <div v-if="$slots.footer" class="border-t border-slate-200 bg-slate-50 px-4 py-3">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.2s ease;
}
.drawer-enter-active > div:last-child,
.drawer-leave-active > div:last-child {
  transition: transform 0.2s ease;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from > div:last-child,
.drawer-leave-to > div:last-child {
  transform: translateX(100%);
}
</style>
