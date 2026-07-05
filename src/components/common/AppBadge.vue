<script setup lang="ts">
import { computed } from "vue";
import { classNames } from "@/utils/format";

const props = withDefaults(
  defineProps<{
    variant?: "default" | "success" | "warning" | "error" | "info" | "protocol";
    size?: "sm" | "md";
  }>(),
  {
    variant: "default",
    size: "sm",
  },
);

const classes = computed(() => {
  const base = "inline-flex items-center rounded text-xs font-medium";
  const sizes = { sm: "px-1.5 py-0.5", md: "px-2 py-0.5" };
  const variants = {
    default: "bg-slate-100 text-slate-700",
    success: "bg-green-50 text-green-700",
    warning: "bg-amber-50 text-amber-700",
    error: "bg-red-50 text-red-700",
    info: "bg-blue-50 text-blue-700",
    protocol: "bg-indigo-50 text-indigo-700",
  };
  return classNames(base, sizes[props.size], variants[props.variant]);
});
</script>

<template>
  <span :class="classes">
    <slot />
  </span>
</template>
