<script setup lang="ts">
import { ref, computed, watch } from "vue";
import AppDrawer from "@/components/common/AppDrawer.vue";
import AppButton from "@/components/common/AppButton.vue";
import FormField from "@/components/common/FormField.vue";
import FormSection from "@/components/common/FormSection.vue";
import FormToggle from "@/components/common/FormToggle.vue";
import { useGatewayStore } from "@/stores/gateway.store";
import type { GatewayRoute, GatewayProtocol, RouteActionType } from "@/schema";
import { RouteFormModelSchema } from "@/schema";
import { routeFormToModel } from "@/schema/gateway.mapper";

const props = defineProps<{
  open: boolean;
  route?: GatewayRoute | null;
}>();

const emit = defineEmits<{
  close: [];
  saved: [route: GatewayRoute];
}>();

const gateway = useGatewayStore();

const form = ref(RouteFormModelSchema.parse({}));
const errors = ref<Record<string, string>>({});

const isEditing = computed(() => !!props.route);
const title = computed(() => (isEditing.value ? "Edit Route" : "Add Route"));

const protocolOptions: GatewayProtocol[] = ["http1", "h2", "h3", "grpc", "tcp", "udp", "file"];
const matchTypes = ["exact", "prefix", "regex"];
const actionTypes: RouteActionType[] = ["upstream", "response", "redirect", "file", "deny"];
const rewriteModes = ["keep", "strip_prefix", "replace_prefix", "full_path"];
const httpMethods = ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"];

watch(
  () => props.open,
  (open) => {
    if (open && props.route) {
      form.value = {
        id: props.route.id,
        name: props.route.name,
        enabled: props.route.enabled,
        host: props.route.host,
        priority: props.route.priority,
        matchType: props.route.match.type,
        path: props.route.match.path,
        methodsText: props.route.match.methods.join(", "),
        protocols: [...props.route.protocols],
        actionType: props.route.action.type,
        upstreamRef: props.route.action.upstream_ref ?? "",
        fileSiteRef: props.route.action.file_site_ref ?? "",
        rewriteMode: props.route.rewrite.mode,
        rewritePrefix: props.route.rewrite.prefix ?? "",
        rateLimitEnabled: props.route.security?.rate_limit?.enabled ?? false,
        rateLimitRate: props.route.security?.rate_limit?.rate ?? 1000,
        rateLimitBurst: props.route.security?.rate_limit?.burst ?? 200,
        description: props.route.meta.description ?? "",
        tagsText: props.route.meta.tags.join(", "),
      };
    } else if (open) {
      form.value = RouteFormModelSchema.parse({});
    }
    errors.value = {};
  },
);

function toggleProtocol(proto: GatewayProtocol) {
  const idx = form.value.protocols.indexOf(proto);
  if (idx >= 0) form.value.protocols.splice(idx, 1);
  else form.value.protocols.push(proto);
}

function toggleMethod(method: string) {
  const methods = form.value.methodsText
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);
  const idx = methods.indexOf(method);
  if (idx >= 0) methods.splice(idx, 1);
  else methods.push(method);
  form.value.methodsText = methods.join(", ");
}

function validate(): boolean {
  errors.value = {};
  if (!form.value.name.trim()) errors.value.name = "Name is required";
  if (!form.value.host.trim()) errors.value.host = "Host is required";
  if (!form.value.path.trim()) errors.value.path = "Path is required";
  if (form.value.protocols.length === 0) errors.value.protocols = "Select at least one protocol";
  if (form.value.actionType === "upstream" && !form.value.upstreamRef) {
    errors.value.upstreamRef = "Select an upstream";
  }
  return Object.keys(errors.value).length === 0;
}

function handleSave() {
  if (!validate()) return;
  const model = routeFormToModel(form.value);
  emit("saved", model);
}

function handleClose() {
  emit("close");
}
</script>

<template>
  <AppDrawer :open="open" :title="title" width="640px" @close="handleClose">
    <div class="space-y-6">
      <FormSection title="Basic Information" subtitle="General route settings">
        <div class="grid grid-cols-2 gap-3">
          <FormField label="Name" required :error="errors.name">
            <input v-model="form.name" class="input" placeholder="api-main" />
          </FormField>
          <FormField label="Host" required :error="errors.host">
            <input v-model="form.host" class="input" placeholder="api.example.com" />
          </FormField>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <FormField label="Priority">
            <input v-model.number="form.priority" type="number" class="input" />
          </FormField>
          <FormField label="Status">
            <FormToggle v-model="form.enabled" label="Enabled" />
          </FormField>
        </div>
        <FormField label="Description">
          <input v-model="form.description" class="input" placeholder="Optional description" />
        </FormField>
        <FormField label="Tags" hint="Comma-separated tags">
          <input v-model="form.tagsText" class="input" placeholder="production, api" />
        </FormField>
      </FormSection>

      <FormSection title="Match Rules" subtitle="Define how requests are matched">
        <div class="grid grid-cols-2 gap-3">
          <FormField label="Match Type" required>
            <div class="flex gap-1">
              <button
                v-for="type in matchTypes"
                :key="type"
                type="button"
                class="flex-1 rounded-md border px-2 py-1.5 text-xs font-medium transition-colors"
                :class="
                  form.matchType === type
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                "
                @click="form.matchType = type as any"
              >
                {{ type }}
              </button>
            </div>
          </FormField>
          <FormField label="Path" required :error="errors.path">
            <input v-model="form.path" class="input" placeholder="/api" />
          </FormField>
        </div>
        <FormField label="HTTP Methods" hint="Leave empty for all methods">
          <div class="flex flex-wrap gap-1">
            <button
              v-for="method in httpMethods"
              :key="method"
              type="button"
              class="rounded-md border px-2 py-1 text-xs font-medium transition-colors"
              :class="
                form.methodsText
                  .split(',')
                  .map((m) => m.trim())
                  .includes(method)
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              "
              @click="toggleMethod(method)"
            >
              {{ method }}
            </button>
          </div>
        </FormField>
        <FormField label="Protocols" required :error="errors.protocols">
          <div class="flex flex-wrap gap-1">
            <button
              v-for="proto in protocolOptions"
              :key="proto"
              type="button"
              class="rounded-md border px-2 py-1 text-xs font-medium transition-colors"
              :class="
                form.protocols.includes(proto)
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              "
              @click="toggleProtocol(proto)"
            >
              {{ proto.toUpperCase() }}
            </button>
          </div>
        </FormField>
      </FormSection>

      <FormSection title="Action" subtitle="What to do when matched">
        <FormField label="Action Type">
          <div class="flex gap-1">
            <button
              v-for="type in actionTypes"
              :key="type"
              type="button"
              class="flex-1 rounded-md border px-2 py-1.5 text-xs font-medium transition-colors"
              :class="
                form.actionType === type
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              "
              @click="form.actionType = type"
            >
              {{ type }}
            </button>
          </div>
        </FormField>
        <FormField
          v-if="form.actionType === 'upstream'"
          label="Upstream"
          :error="errors.upstreamRef"
        >
          <select v-model="form.upstreamRef" class="input">
            <option value="">Select upstream...</option>
            <option v-for="u in gateway.upstreams" :key="u.id" :value="u.id">
              {{ u.name }}
            </option>
          </select>
        </FormField>
        <FormField v-if="form.actionType === 'file'" label="File Site Ref">
          <input v-model="form.fileSiteRef" class="input" placeholder="filesite_1" />
        </FormField>
        <template v-if="form.actionType === 'redirect'">
          <div class="grid grid-cols-2 gap-3">
            <FormField label="Redirect URL">
              <input v-model="form.rewritePrefix" class="input" placeholder="https://..." />
            </FormField>
            <FormField label="Status Code">
              <select v-model.number="form.priority" class="input">
                <option :value="301">301 Moved Permanently</option>
                <option :value="302">302 Found</option>
                <option :value="307">307 Temporary Redirect</option>
                <option :value="308">308 Permanent Redirect</option>
              </select>
            </FormField>
          </div>
        </template>
      </FormSection>

      <FormSection title="Rewrite" subtitle="URL rewriting options">
        <div class="grid grid-cols-2 gap-3">
          <FormField label="Rewrite Mode">
            <div class="flex gap-1">
              <button
                v-for="mode in rewriteModes"
                :key="mode"
                type="button"
                class="flex-1 rounded-md border px-2 py-1.5 text-xs font-medium transition-colors"
                :class="
                  form.rewriteMode === mode
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                "
                @click="form.rewriteMode = mode as any"
              >
                {{ mode.replace("_", " ") }}
              </button>
            </div>
          </FormField>
          <FormField v-if="form.rewriteMode !== 'keep'" label="Prefix">
            <input v-model="form.rewritePrefix" class="input" placeholder="/api" />
          </FormField>
        </div>
      </FormSection>

      <FormSection title="Security" subtitle="Rate limiting and policies">
        <FormField label="Rate Limiting">
          <FormToggle v-model="form.rateLimitEnabled" label="Enable rate limiting" />
        </FormField>
        <div v-if="form.rateLimitEnabled" class="grid grid-cols-2 gap-3">
          <FormField label="Rate (req/s)">
            <input v-model.number="form.rateLimitRate" type="number" class="input" />
          </FormField>
          <FormField label="Burst">
            <input v-model.number="form.rateLimitBurst" type="number" class="input" />
          </FormField>
        </div>
      </FormSection>
    </div>

    <template #footer>
      <AppButton variant="secondary" @click="handleClose">Cancel</AppButton>
      <AppButton variant="primary" @click="handleSave">
        {{ isEditing ? "Save Changes" : "Create Route" }}
      </AppButton>
    </template>
  </AppDrawer>
</template>
