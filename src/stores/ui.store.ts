import { defineStore } from "pinia";
import { ref } from "vue";

export const useUiStore = defineStore("ui", () => {
  const sidebarCollapsed = ref(false);
  const theme = ref<"light" | "dark">("light");
  const activeDrawer = ref<string | null>(null);
  const confirmDialog = ref<{
    open: boolean;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm?: () => void;
  }>({ open: false, title: "", message: "" });

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value;
  }

  function openDrawer(id: string) {
    activeDrawer.value = id;
  }

  function closeDrawer() {
    activeDrawer.value = null;
  }

  function showConfirm(options: {
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
  }) {
    confirmDialog.value = { open: true, ...options };
  }

  function hideConfirm() {
    confirmDialog.value = { open: false, title: "", message: "" };
  }

  return {
    sidebarCollapsed,
    theme,
    activeDrawer,
    confirmDialog,
    toggleSidebar,
    openDrawer,
    closeDrawer,
    showConfirm,
    hideConfirm,
  };
});
