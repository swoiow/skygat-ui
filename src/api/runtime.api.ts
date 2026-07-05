import { http } from "./client";
import {
  mockRuntimeInfo,
  mockConfigVersions,
  mockPendingChanges,
  mockValidateResult,
  mockRuntimeLogs,
} from "@/mock/runtime.mock";
import type {
  RuntimeInfo,
  ConfigVersion,
  PendingChange,
  ValidateResult,
  RuntimeLog,
} from "@/schema/gateway.schema";

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

export async function getRuntimeInfo(): Promise<RuntimeInfo> {
  if (USE_MOCK) return mockRuntimeInfo;
  return http.get<RuntimeInfo>("/runtime");
}

export async function getConfigVersions(): Promise<ConfigVersion[]> {
  if (USE_MOCK) return mockConfigVersions;
  return http.get<ConfigVersion[]>("/config/versions");
}

export async function getPendingChanges(): Promise<PendingChange[]> {
  if (USE_MOCK) return mockPendingChanges;
  return http.get<PendingChange[]>("/config/pending");
}

export async function validateConfig(): Promise<ValidateResult> {
  if (USE_MOCK) return mockValidateResult;
  return http.post<ValidateResult>("/config/validate");
}

export async function applyConfig(): Promise<{ success: boolean }> {
  if (USE_MOCK) return { success: true };
  return http.post<{ success: boolean }>("/config/apply");
}

export async function rollbackConfig(version: string): Promise<{ success: boolean }> {
  if (USE_MOCK) return { success: true };
  return http.post<{ success: boolean }>(`/config/rollback/${version}`);
}

export async function getRuntimeLogs(): Promise<RuntimeLog[]> {
  if (USE_MOCK) return mockRuntimeLogs;
  return http.get<RuntimeLog[]>("/runtime/logs");
}
