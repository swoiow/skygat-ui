<script setup lang="ts">
import AppBadge from "@/components/common/AppBadge.vue";

defineProps<{
  security?: {
    rate_limit?: { enabled: boolean };
    bot_policy?: { mode: string };
    auth?: { mode: string };
    source_restriction?: { mode: string };
  };
}>();

function getPolicyBadges(security: Record<string, any>) {
  const badges: Array<{ label: string; variant: "success" | "warning" | "error" | "info" }> = [];
  if (security.rate_limit?.enabled) {
    badges.push({ label: "RL", variant: "info" });
  }
  if (security.bot_policy?.mode === "challenge") {
    badges.push({ label: "BOT-C", variant: "warning" });
  } else if (security.bot_policy?.mode === "block") {
    badges.push({ label: "BOT-B", variant: "error" });
  }
  if (security.auth?.mode === "basic") {
    badges.push({ label: "AUTH-B", variant: "info" });
  } else if (security.auth?.mode === "bearer") {
    badges.push({ label: "AUTH-BR", variant: "info" });
  } else if (security.auth?.mode === "mtls") {
    badges.push({ label: "AUTH-M", variant: "info" });
  }
  if (security.source_restriction?.mode === "allow") {
    badges.push({ label: "SRC-A", variant: "success" });
  } else if (security.source_restriction?.mode === "deny") {
    badges.push({ label: "SRC-D", variant: "error" });
  }
  return badges;
}
</script>

<template>
  <div v-if="security" class="flex flex-wrap gap-1">
    <AppBadge
      v-for="badge in getPolicyBadges(security)"
      :key="badge.label"
      :variant="badge.variant"
      size="sm"
    >
      {{ badge.label }}
    </AppBadge>
  </div>
</template>
