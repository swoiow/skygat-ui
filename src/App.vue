<script setup lang="ts">
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useGatewayStore } from "@/stores/gateway.store";
import { useConfigStore } from "@/stores/config.store";

const router = useRouter();
const gateway = useGatewayStore();
const config = useConfigStore();

onMounted(async () => {
  const token = localStorage.getItem("auth_token");
  if (!token) {
    router.push("/login");
    return;
  }
  await Promise.all([gateway.fetchAll(), config.fetchAll()]);
});
</script>

<template>
  <router-view />
</template>
