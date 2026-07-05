<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import AppButton from "@/components/common/AppButton.vue";

const router = useRouter();
const username = ref("");
const password = ref("");
const loading = ref(false);

async function handleLogin() {
  loading.value = true;
  await new Promise((r) => setTimeout(r, 500));
  localStorage.setItem("auth_token", "mock-token");
  loading.value = false;
  router.push("/");
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-slate-50">
    <div class="w-full max-w-sm">
      <div class="mb-8 text-center">
        <div
          class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-900"
        >
          <span class="text-xl font-bold text-white">G</span>
        </div>
        <h1 class="text-xl font-semibold text-slate-900">SkyGat</h1>
        <p class="mt-1 text-sm text-slate-500">Gateway Control Plane</p>
      </div>
      <div class="card p-6">
        <h2 class="mb-4 text-sm font-semibold text-slate-900">Sign in</h2>
        <form @submit.prevent="handleLogin" class="space-y-3">
          <div>
            <label class="mb-1 block text-xs font-medium text-slate-600">Username</label>
            <input v-model="username" type="text" class="input" placeholder="admin" />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-slate-600">Password</label>
            <input v-model="password" type="password" class="input" placeholder="••••••" />
          </div>
          <AppButton variant="primary" class="w-full" :loading="loading" @click="handleLogin">
            Sign In
          </AppButton>
        </form>
      </div>
      <p class="mt-4 text-center text-xs text-slate-400">Alpha build · mock mode</p>
    </div>
  </div>
</template>
