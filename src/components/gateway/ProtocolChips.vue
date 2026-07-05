<script setup lang="ts">
import type { GatewayProtocol } from '@/types/route'
import AppBadge from '@/components/common/AppBadge.vue'

defineProps<{
  protocols: GatewayProtocol[]
  size?: 'sm' | 'md'
}>()

const protocolLabels: Record<GatewayProtocol, string> = {
  http1: 'HTTP/1.1',
  h2: 'H2',
  h3: 'H3',
  grpc: 'gRPC',
  tcp: 'TCP',
  udp: 'UDP',
  file: 'File',
}

const protocolColors: Record<GatewayProtocol, 'info' | 'protocol' | 'default' | 'warning'> = {
  http1: 'info',
  h2: 'protocol',
  h3: 'protocol',
  grpc: 'protocol',
  tcp: 'warning',
  udp: 'warning',
  file: 'default',
}
</script>

<template>
  <div class="flex flex-wrap gap-1">
    <AppBadge
      v-for="p in protocols"
      :key="p"
      :variant="protocolColors[p]"
      :size="size"
    >
      {{ protocolLabels[p] || p }}
    </AppBadge>
  </div>
</template>