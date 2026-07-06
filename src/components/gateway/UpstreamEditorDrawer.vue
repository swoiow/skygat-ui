<script setup lang="ts">
import { ref, computed, watch } from "vue";
import AppDrawer from "@/components/common/AppDrawer.vue";
import AppButton from "@/components/common/AppButton.vue";
import FormField from "@/components/common/FormField.vue";
import FormSection from "@/components/common/FormSection.vue";
import FormToggle from "@/components/common/FormToggle.vue";
import type {
  Upstream,
  UpstreamServer,
  UpstreamProtocol,
  UpstreamStrategy,
  HealthCheckType,
} from "@/schema";
import { Plus, Trash2, Server } from "lucide-vue-next";

const props = defineProps<{
  open: boolean;
  upstream?: Upstream | null;
}>();

const emit = defineEmits<{
  close: [];
  saved: [upstream: Upstream];
}>();

const defaultServer = (): UpstreamServer => ({
  id: `srv_${Date.now()}`,
  host: "",
  port: 8080,
  weight: 1,
  enabled: true,
  status: "unknown",
});

const form = ref({
  id: "",
  name: "",
  description: "",
  protocol: "http" as UpstreamProtocol,
  strategy: "round_robin" as UpstreamStrategy,
  servers: [defaultServer()] as UpstreamServer[],
  health_check: {
    type: "http" as HealthCheckType,
    interval_seconds: 10,
    timeout_seconds: 3,
    path: "/health",
    expected_status: 200,
  },
  metadata: { region: "", zone: "", tags: [] as string[] },
});

const errors = ref<Record<string, string>>({});

const isEditing = computed(() => !!props.upstream);
const title = computed(() => (isEditing.value ? "Edit Upstream" : "Add Upstream"));

const protocolOptions: UpstreamProtocol[] = ["http", "https", "grpc", "grpcs", "tcp", "udp"];
const strategyOptions: UpstreamStrategy[] = [
  "single",
  "first_available",
  "weighted",
  "round_robin",
];
const healthCheckTypes: HealthCheckType[] = ["http", "tcp", "grpc", "none"];

watch(
  () => props.open,
  (open) => {
    if (open && props.upstream) {
      const u = props.upstream;
      form.value = {
        id: u.id,
        name: u.name,
        description: u.description ?? "",
        protocol: u.protocol,
        strategy: u.strategy,
        servers: u.servers.map((s) => ({ ...s })),
        health_check: u.health_check
          ? {
              type: u.health_check.type,
              interval_seconds: u.health_check.interval_seconds,
              timeout_seconds: u.health_check.timeout_seconds,
              path: u.health_check.path ?? "/health",
              expected_status: u.health_check.expected_status ?? 200,
            }
          : {
              type: "http",
              interval_seconds: 10,
              timeout_seconds: 3,
              path: "/health",
              expected_status: 200,
            },
        metadata: {
          region: u.metadata?.region ?? "",
          zone: u.metadata?.zone ?? "",
          tags: u.metadata?.tags ?? [],
        },
      };
    } else if (open) {
      form.value = {
        id: "",
        name: "",
        description: "",
        protocol: "http",
        strategy: "round_robin",
        servers: [defaultServer()],
        health_check: {
          type: "http",
          interval_seconds: 10,
          timeout_seconds: 3,
          path: "/health",
          expected_status: 200,
        },
        metadata: { region: "", zone: "", tags: [] },
      };
    }
    errors.value = {};
  },
);

function addServer() {
  form.value.servers.push(defaultServer());
}

function removeServer(idx: number) {
  form.value.servers.splice(idx, 1);
}

function validate(): boolean {
  errors.value = {};
  if (!form.value.name.trim()) errors.value.name = "Name is required";
  if (form.value.servers.length === 0) errors.value.servers = "At least one server is required";
  form.value.servers.forEach((s, i) => {
    if (!s.host.trim()) errors.value[`server_${i}_host`] = "Host is required";
    if (!s.port || s.port < 1 || s.port > 65535) errors.value[`server_${i}_port`] = "Invalid port";
  });
  return Object.keys(errors.value).length === 0;
}

function handleSave() {
  if (!validate()) return;
  const upstream: Upstream = {
    id: form.value.id || `upstream_${Date.now()}`,
    name: form.value.name,
    description: form.value.description || undefined,
    protocol: form.value.protocol,
    strategy: form.value.strategy,
    servers: form.value.servers,
    health_check: form.value.health_check,
    used_by: props.upstream?.used_by ?? [],
    metadata: {
      region: form.value.metadata.region || undefined,
      zone: form.value.metadata.zone || undefined,
      tags: form.value.metadata.tags.length > 0 ? form.value.metadata.tags : undefined,
    },
    created_at: props.upstream?.created_at,
    updated_at: new Date().toISOString(),
  };
  emit("saved", upstream);
}

function handleClose() {
  emit("close");
}
</script>

<template>
  <AppDrawer :open="open" :title="title" width="640px" @close="handleClose">
    <div class="space-y-6">
      <FormSection title="Basic Information" subtitle="General upstream settings">
        <div class="grid grid-cols-2 gap-3">
          <FormField label="Name" required :error="errors.name">
            <input v-model="form.name" class="input" placeholder="api-service" />
          </FormField>
          <FormField label="Description">
            <input v-model="form.description" class="input" placeholder="Optional description" />
          </FormField>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <FormField label="Protocol">
            <div class="flex gap-1">
              <button
                v-for="proto in protocolOptions"
                :key="proto"
                type="button"
                class="flex-1 rounded-md border px-2 py-1.5 text-xs font-medium transition-colors"
                :class="
                  form.protocol === proto
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                "
                @click="form.protocol = proto"
              >
                {{ proto.toUpperCase() }}
              </button>
            </div>
          </FormField>
          <FormField label="Strategy">
            <div class="flex gap-1">
              <button
                v-for="strat in strategyOptions"
                :key="strat"
                type="button"
                class="flex-1 rounded-md border px-2 py-1.5 text-xs font-medium transition-colors"
                :class="
                  form.strategy === strat
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                "
                @click="form.strategy = strat"
              >
                {{ strat.replace("_", " ") }}
              </button>
            </div>
          </FormField>
        </div>
      </FormSection>

      <FormSection title="Target Servers" subtitle="Backend server addresses">
        <div v-if="errors.servers" class="mb-2 text-xs text-red-500">{{ errors.servers }}</div>
        <div class="space-y-2">
          <div
            v-for="(server, idx) in form.servers"
            :key="server.id"
            class="flex items-center gap-2 rounded-lg border border-slate-200 p-2"
          >
            <div class="flex h-6 w-6 items-center justify-center rounded bg-slate-100">
              <Server class="h-3 w-3 text-slate-500" />
            </div>
            <input v-model="server.host" class="input flex-1" placeholder="10.0.1.10" />
            <input
              v-model.number="server.port"
              type="number"
              class="input w-20"
              placeholder="8080"
            />
            <input
              v-model.number="server.weight"
              type="number"
              class="input w-16"
              placeholder="1"
            />
            <FormToggle v-model="server.enabled" label="" />
            <button
              type="button"
              class="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-500"
              @click="removeServer(idx)"
            >
              <Trash2 class="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        <button
          type="button"
          class="flex items-center gap-1 rounded-md border border-dashed border-slate-300 px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-50"
          @click="addServer"
        >
          <Plus class="h-3 w-3" />
          Add Server
        </button>
      </FormSection>

      <FormSection title="Health Check" subtitle="Configure health monitoring">
        <FormField label="Type">
          <div class="flex gap-1">
            <button
              v-for="type in healthCheckTypes"
              :key="type"
              type="button"
              class="flex-1 rounded-md border px-2 py-1.5 text-xs font-medium transition-colors"
              :class="
                form.health_check.type === type
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              "
              @click="form.health_check.type = type"
            >
              {{ type.toUpperCase() }}
            </button>
          </div>
        </FormField>
        <div v-if="form.health_check.type === 'http'" class="grid grid-cols-2 gap-3">
          <FormField label="Path">
            <input v-model="form.health_check.path" class="input" placeholder="/health" />
          </FormField>
          <FormField label="Expected Status">
            <input
              v-model.number="form.health_check.expected_status"
              type="number"
              class="input"
              placeholder="200"
            />
          </FormField>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <FormField label="Interval (s)">
            <input
              v-model.number="form.health_check.interval_seconds"
              type="number"
              class="input"
              placeholder="10"
            />
          </FormField>
          <FormField label="Timeout (s)">
            <input
              v-model.number="form.health_check.timeout_seconds"
              type="number"
              class="input"
              placeholder="3"
            />
          </FormField>
        </div>
      </FormSection>

      <FormSection title="Metadata" subtitle="Region, zone, and tags">
        <div class="grid grid-cols-2 gap-3">
          <FormField label="Region">
            <input v-model="form.metadata.region" class="input" placeholder="cn-north-1" />
          </FormField>
          <FormField label="Zone">
            <input v-model="form.metadata.zone" class="input" placeholder="a" />
          </FormField>
        </div>
        <FormField label="Tags" hint="Comma-separated tags">
          <input
            :value="form.metadata.tags?.join(', ')"
            class="input"
            placeholder="production, api"
            @input="
              form.metadata.tags = ($event.target as HTMLInputElement).value
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean)
            "
          />
        </FormField>
      </FormSection>
    </div>

    <template #footer>
      <AppButton variant="secondary" @click="handleClose">Cancel</AppButton>
      <AppButton variant="primary" @click="handleSave">
        {{ isEditing ? "Save Changes" : "Create Upstream" }}
      </AppButton>
    </template>
  </AppDrawer>
</template>
