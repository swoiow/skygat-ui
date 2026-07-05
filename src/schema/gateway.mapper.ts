import {
  GatewayRouteSchema,
  UpstreamSchema,
  UrlMapSchema,
  GatewayRouteDtoSchema,
  UpstreamDtoSchema,
  RouteFormModelSchema,
  type GatewayRoute,
  type GatewayRouteDto,
  type Upstream,
  type UpstreamDto,
  type UrlMap,
  type PathRule,
  type HostRule,
  type RouteFormModel,
} from '@/schema/gateway.schema'

// =============================================================================
// DTO -> Domain Model Mappers
// =============================================================================

export function routeDtoToModel(dto: GatewayRouteDto): GatewayRoute {
  return GatewayRouteSchema.parse({
    id: dto.id,
    name: dto.name,
    enabled: dto.enabled,
    priority: dto.priority ?? 100,
    host: dto.host,
    protocols: dto.protocols ?? ['http1'],
    match: {
      type: dto.match.type as GatewayRoute['match']['type'],
      path: dto.match.path,
      methods: dto.match.methods ?? [],
      headers: dto.match.headers,
      query: dto.match.query,
    },
    rewrite: {
      mode: (dto.rewrite?.mode ?? 'keep') as GatewayRoute['rewrite']['mode'],
      prefix: dto.rewrite?.prefix,
    },
    action: {
      type: dto.action.type as GatewayRoute['action']['type'],
      upstream_ref: dto.action.upstream_ref,
      file_site_ref: dto.action.file_site_ref,
      response: dto.action.response
        ? {
            kind: dto.action.response.kind as 'text' | 'json',
            status_code: dto.action.response.status_code,
            body: dto.action.response.body,
          }
        : undefined,
      redirect: dto.action.redirect
        ? {
            to: dto.action.redirect.to,
            code: dto.action.redirect.code,
          }
        : undefined,
    },
    security: dto.security,
    meta: {
      description: dto.meta?.description,
      tags: dto.meta?.tags ?? [],
    },
    scope: {
      nodes: dto.scope?.nodes ?? [],
    },
    created_at: dto.created_at,
    updated_at: dto.updated_at,
  })
}

export function upstreamDtoToModel(dto: UpstreamDto): Upstream {
  return UpstreamSchema.parse({
    id: dto.id,
    name: dto.name,
    description: dto.description,
    protocol: dto.protocol as Upstream['protocol'],
    strategy: dto.strategy as Upstream['strategy'],
    servers: dto.servers.map((s) => ({
      id: s.id,
      host: s.host,
      port: s.port,
      weight: s.weight ?? 1,
      enabled: s.enabled,
      status: (s.status ?? 'unknown') as Upstream['servers'][0]['status'],
      last_check: s.last_check,
    })),
    health_check: dto.health_check
      ? {
          type: dto.health_check.type as NonNullable<Upstream['health_check']>['type'],
          interval_seconds: dto.health_check.interval_seconds,
          timeout_seconds: dto.health_check.timeout_seconds,
          path: dto.health_check.path,
          expected_status: dto.health_check.expected_status,
        }
      : undefined,
    used_by: dto.used_by?.map((r) => ({
      route_id: r.route_id,
      host: r.host,
      path: r.path,
    })),
    metadata: dto.metadata,
    created_at: dto.created_at,
    updated_at: dto.updated_at,
  })
}

// =============================================================================
// Domain Model -> DTO Mappers (for API writes)
// =============================================================================

export function routeModelToDto(model: GatewayRoute): GatewayRouteDto {
  return {
    id: model.id,
    name: model.name,
    enabled: model.enabled,
    host: model.host,
    priority: model.priority,
    protocols: model.protocols,
    match: {
      type: model.match.type,
      path: model.match.path,
      methods: model.match.methods,
      headers: model.match.headers,
      query: model.match.query,
    },
    action: {
      type: model.action.type,
      upstream_ref: model.action.upstream_ref,
      file_site_ref: model.action.file_site_ref,
      response: model.action.response
        ? {
            kind: model.action.response.kind,
            status_code: model.action.response.status_code,
            body: model.action.response.body,
          }
        : undefined,
      redirect: model.action.redirect
        ? {
            to: model.action.redirect.to,
            code: model.action.redirect.code,
          }
        : undefined,
    },
    rewrite: {
      mode: model.rewrite.mode,
      prefix: model.rewrite.prefix,
    },
    security: model.security,
    meta: {
      description: model.meta.description,
      tags: model.meta.tags,
    },
    scope: {
      nodes: model.scope.nodes,
    },
    created_at: model.created_at,
    updated_at: model.updated_at,
  }
}

// =============================================================================
// Routes + Upstreams -> UrlMap
// =============================================================================

export function routesToUrlMap(routes: GatewayRoute[]): UrlMap {
  const hostMap = new Map<string, PathRule[]>()
  for (const route of routes) {
    const policies: string[] = []
    if (route.security?.rate_limit?.enabled) policies.push('rate-limit')
    if (route.security?.bot_policy?.mode === 'challenge') policies.push('bot-challenge')
    if (route.security?.bot_policy?.mode === 'block') policies.push('bot-block')
    if (route.security?.auth?.mode === 'basic') policies.push('auth-basic')
    if (route.security?.auth?.mode === 'bearer') policies.push('auth-bearer')
    if (route.security?.auth?.mode === 'mtls') policies.push('auth-mtls')
    if (route.security?.source_restriction?.mode === 'allow') policies.push('source-allow')
    if (route.security?.source_restriction?.mode === 'deny') policies.push('source-deny')

    const pathRule: PathRule = {
      route_id: route.id,
      path: route.match.path,
      match_type: route.match.type,
      methods: route.match.methods,
      protocols: route.protocols,
      action_type: route.action.type,
      upstream_ref: route.action.upstream_ref,
      policies,
      enabled: route.enabled,
      priority: route.priority,
    }
    const list = hostMap.get(route.host) || []
    list.push(pathRule)
    hostMap.set(route.host, list)
  }
  const hosts: HostRule[] = Array.from(hostMap.entries())
    .map(([host, rs]) => ({
      host,
      routes: rs.sort((a, b) => b.priority - a.priority),
    }))
    .sort((a, b) => a.host.localeCompare(b.host))
  return UrlMapSchema.parse({ hosts })
}

// =============================================================================
// Domain Model <-> Form Model Mappers
// =============================================================================

export function modelToRouteForm(model: GatewayRoute): RouteFormModel {
  return RouteFormModelSchema.parse({
    id: model.id,
    name: model.name,
    enabled: model.enabled,
    host: model.host,
    priority: model.priority,
    matchType: model.match.type,
    path: model.match.path,
    methodsText: model.match.methods.join(', '),
    protocols: model.protocols,
    actionType: model.action.type,
    upstreamRef: model.action.upstream_ref ?? '',
    fileSiteRef: model.action.file_site_ref ?? '',
    rewriteMode: model.rewrite.mode,
    rewritePrefix: model.rewrite.prefix ?? '',
    rateLimitEnabled: model.security?.rate_limit?.enabled ?? false,
    rateLimitRate: model.security?.rate_limit?.rate ?? 1000,
    rateLimitBurst: model.security?.rate_limit?.burst ?? 200,
    description: model.meta.description ?? '',
    tagsText: model.meta.tags.join(', '),
  })
}

export function routeFormToModel(form: RouteFormModel): GatewayRoute {
  return GatewayRouteSchema.parse({
    id: form.id ?? `route_${Date.now()}`,
    name: form.name,
    enabled: form.enabled,
    priority: form.priority,
    host: form.host,
    protocols: form.protocols,
    match: {
      type: form.matchType,
      path: form.path,
      methods: form.methodsText
        .split(',')
        .map((m) => m.trim())
        .filter(Boolean),
    },
    rewrite: {
      mode: form.rewriteMode,
      prefix: form.rewritePrefix || undefined,
    },
    action: {
      type: form.actionType,
      upstream_ref: form.upstreamRef || undefined,
      file_site_ref: form.fileSiteRef || undefined,
    },
    security: {
      rate_limit: {
        enabled: form.rateLimitEnabled,
        rate: form.rateLimitRate,
        burst: form.rateLimitBurst,
      },
    },
    meta: {
      description: form.description || undefined,
      tags: form.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    },
    scope: {
      nodes: [],
    },
  })
}