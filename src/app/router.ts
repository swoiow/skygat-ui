import { createRouter, createWebHistory } from "vue-router";
import AdminLayout from "@/layouts/AdminLayout.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/login",
      component: () => import("@/pages/login/LoginPage.vue"),
      meta: { layout: "blank" },
    },
    {
      path: "/",
      component: AdminLayout,
      children: [
        {
          path: "",
          name: "dashboard",
          component: () => import("@/pages/dashboard/DashboardPage.vue"),
        },
        {
          path: "url-map",
          name: "url-map",
          component: () => import("@/pages/url-map/UrlMapPage.vue"),
        },
        {
          path: "upstreams",
          name: "upstreams",
          component: () => import("@/pages/upstreams/UpstreamsPage.vue"),
        },
        {
          path: "runtime",
          name: "runtime",
          component: () => import("@/pages/runtime/RuntimePage.vue"),
        },
        {
          path: "visitors",
          name: "visitors",
          component: () => import("@/pages/visitors/VisitorsPage.vue"),
        },
        {
          path: "stream",
          name: "stream",
          component: () => import("@/pages/stream/StreamPage.vue"),
        },
        { path: "grpc", name: "grpc", component: () => import("@/pages/grpc/GrpcPage.vue") },
        {
          path: "file-sites",
          name: "file-sites",
          component: () => import("@/pages/file-sites/FileSitesPage.vue"),
        },
        {
          path: "settings",
          name: "settings",
          component: () => import("@/pages/settings/SettingsPage.vue"),
        },
      ],
    },
  ],
});

export default router;
