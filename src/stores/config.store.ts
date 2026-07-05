import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type {
  RuntimeInfo,
  ConfigVersion,
  PendingChange,
  ValidateResult,
  RuntimeLog,
} from "@/schema/gateway.schema";
import * as runtimeApi from "@/api/runtime.api";

export const useConfigStore = defineStore("config", () => {
  const runtimeInfo = ref<RuntimeInfo | null>(null);
  const versions = ref<ConfigVersion[]>([]);
  const pendingChanges = ref<PendingChange[]>([]);
  const validateResult = ref<ValidateResult | null>(null);
  const runtimeLogs = ref<RuntimeLog[]>([]);
  const loading = ref(false);
  const applying = ref(false);

  const hasPendingChanges = computed(() => pendingChanges.value.length > 0);
  const pendingCount = computed(() => pendingChanges.value.length);

  async function fetchRuntimeInfo() {
    loading.value = true;
    try {
      runtimeInfo.value = await runtimeApi.getRuntimeInfo();
    } finally {
      loading.value = false;
    }
  }

  async function fetchVersions() {
    versions.value = await runtimeApi.getConfigVersions();
  }

  async function fetchPendingChanges() {
    pendingChanges.value = await runtimeApi.getPendingChanges();
  }

  async function fetchRuntimeLogs() {
    runtimeLogs.value = await runtimeApi.getRuntimeLogs();
  }

  async function validate() {
    loading.value = true;
    try {
      validateResult.value = await runtimeApi.validateConfig();
    } finally {
      loading.value = false;
    }
  }

  async function apply(): Promise<boolean> {
    applying.value = true;
    try {
      const result = await runtimeApi.applyConfig();
      if (result.success) {
        pendingChanges.value = [];
        await fetchRuntimeInfo();
        await fetchVersions();
      }
      return result.success;
    } finally {
      applying.value = false;
    }
  }

  async function rollback(version: string): Promise<boolean> {
    applying.value = true;
    try {
      const result = await runtimeApi.rollbackConfig(version);
      if (result.success) {
        await fetchRuntimeInfo();
        await fetchVersions();
      }
      return result.success;
    } finally {
      applying.value = false;
    }
  }

  async function fetchAll() {
    await Promise.all([
      fetchRuntimeInfo(),
      fetchVersions(),
      fetchPendingChanges(),
      fetchRuntimeLogs(),
    ]);
  }

  return {
    runtimeInfo,
    versions,
    pendingChanges,
    validateResult,
    runtimeLogs,
    loading,
    applying,
    hasPendingChanges,
    pendingCount,
    fetchRuntimeInfo,
    fetchVersions,
    fetchPendingChanges,
    fetchRuntimeLogs,
    fetchAll,
    validate,
    apply,
    rollback,
  };
});
