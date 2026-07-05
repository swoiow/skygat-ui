<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppButton from '@/components/common/AppButton.vue'

const router = useRouter()
const username = ref('')
const password = ref('')
const loading = ref(false)

async function handleLogin() {
  loading.value = true
  await new Promise((r) => setTimeout(r, 500))
  localStorage.setItem('auth_token', 'mock-token')
  loading.value = false
  router.push('/')
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-50">
    <div class="w-full max-w-sm">
      <div class="text-center mb-8">
        <div class="w-12 h-12 rounded-lg bg-slate-900 flex items-center justify-center mx-auto mb-4">
          <span class="text-white text-xl font-bold">G</span>
        </div>
        <h1 class="text-xl font-semibold text-slate-900">SkyGat</h1>
        <p class="text-sm text-slate-500 mt-1">Gateway Control Plane</p>
      </div>
      <div class="card p-6">
        <h2 class="text-sm font-semibold text-slate-900 mb-4">Sign in</h2>
        <form @submit.prevent="handleLogin" class="space-y-3">
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Username</label>
            <input v-model="username" type="text" class="input" placeholder="admin" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Password</label>
            <input v-model="password" type="password" class="input" placeholder="••••••" />
          </div>
          <AppButton variant="primary" class="w-full" :loading="loading" @click="handleLogin">
            Sign In
          </AppButton>
        </form>
      </div>
      <p class="text-xs text-slate-400 text-center mt-4">Alpha build · mock mode</p>
    </div>
  </div>
</template>