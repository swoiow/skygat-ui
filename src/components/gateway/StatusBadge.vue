<script setup lang="ts">
import { computed } from "vue";
import AppBadge from "@/components/common/AppBadge.vue";

const props = defineProps<{
  status:
    | "enabled"
    | "disabled"
    | "healthy"
    | "unhealthy"
    | "unknown"
    | "running"
    | "stopped"
    | "error";
}>();

const config = computed(() => {
  switch (props.status) {
    case "enabled":
    case "healthy":
    case "running":
      return { label: "Healthy", variant: "success" as const };
    case "disabled":
    case "unknown":
    case "stopped":
      return { label: "Inactive", variant: "default" as const };
    case "unhealthy":
    case "error":
      return { label: "Error", variant: "error" as const };
    default:
      return { label: props.status, variant: "default" as const };
  }
});
</script>

<template>
  <AppBadge :variant="config.variant" size="sm">{{ config.label }}</AppBadge>
</template>
