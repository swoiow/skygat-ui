<script setup lang="ts">
export interface Column {
  key: string;
  label: string;
  width?: string;
  align?: "left" | "center" | "right";
  sortable?: boolean;
}

defineProps<{
  columns: Column[];
  data: Record<string, any>[];
  rowKey?: string;
  loading?: boolean;
  emptyText?: string;
  hoverable?: boolean;
}>();
</script>

<template>
  <div class="overflow-x-auto">
    <table class="w-full text-sm">
      <thead>
        <tr class="border-b border-slate-200 bg-slate-50">
          <th
            v-for="col in columns"
            :key="col.key"
            class="px-3 py-2 text-left text-xs font-medium tracking-wider text-slate-500 uppercase"
            :class="{
              'text-center': col.align === 'center',
              'text-right': col.align === 'right',
              'cursor-pointer hover:text-slate-700': col.sortable,
            }"
            :style="col.width ? { width: col.width } : undefined"
          >
            {{ col.label }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        <tr v-if="loading">
          <td :colspan="columns.length" class="px-3 py-8 text-center text-slate-400">
            <div class="flex items-center justify-center gap-2">
              <svg class="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                />
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Loading...
            </div>
          </td>
        </tr>
        <tr v-else-if="data.length === 0">
          <td :colspan="columns.length" class="px-3 py-8 text-center text-slate-400">
            {{ emptyText || "No data" }}
          </td>
        </tr>
        <tr
          v-else
          v-for="(row, idx) in data"
          :key="rowKey ? row[rowKey] : idx"
          :class="{ 'hover:bg-slate-50': hoverable !== false }"
        >
          <td
            v-for="col in columns"
            :key="col.key"
            class="px-3 py-2 text-slate-700"
            :class="{
              'text-center': col.align === 'center',
              'text-right': col.align === 'right',
            }"
          >
            <slot :name="`cell:${col.key}`" :row="row" :value="row[col.key]" :index="idx">
              {{ row[col.key] ?? "—" }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
