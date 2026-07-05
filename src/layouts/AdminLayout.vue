<script setup lang="ts">
import SidebarNav from "@/components/layout/SidebarNav.vue";
import Topbar from "@/components/layout/Topbar.vue";
import ConfirmDialog from "@/components/common/ConfirmDialog.vue";
import ConfigApplyBar from "@/components/runtime/ConfigApplyBar.vue";
</script>

<template>
  <div class="flex h-screen overflow-hidden bg-slate-50">
    <SidebarNav />
    <div class="flex flex-1 flex-col overflow-hidden">
      <Topbar />
      <main class="flex-1 overflow-y-auto p-4" style="min-height: 0">
        <router-view />
      </main>
      <ConfigApplyBar />
    </div>
    <ConfirmDialog />
  </div>
</template>
