import {
  Config,
  QODER_SEARCH_PROVIDER_ID,
  QoderSearchProvider,
  apply as applyCore,
  inject as coreInject,
  name,
  resolveQoderEndpoints,
} from './lib/qoder-core.js'

const M4_MODEL_ID = 'mmodel_latest'
const PROVIDER_ID = 'dsh-provider-qoder'
const VALID_EFFORTS = ['low', 'medium', 'high', 'xhigh', 'max']
const VALID_TIERS = { '200k': '200K', '400k': '400K', '1m': '1M' }
const VERIFY_TIMEOUT_MS = 15000

export { Config, QODER_SEARCH_PROVIDER_ID, QoderSearchProvider, name }
export const inject = coreInject

function maskToken(token) {
  if (!token || typeof token !== 'string') return ''
  const t = token.trim()
  if (t.length <= 10) return '••••'
  return `${t.slice(0, 5)}••••${t.slice(-4)}`
}

function classifyToken(token) {
  const t = (token || '').trim()
  if (!t) return 'none'
  if (t.startsWith('dt-')) return 'dt'
  return 'pat'
}

function summarizeModel(model) {
  return {
    id: model.id,
    name: model.name,
    enabled: model.enabled !== false,
    priceFactor: model.priceFactor,
    originalPriceFactor: model.originalPriceFactor,
    contextWindow: model.contextWindow,
    maxContextWindow: model.maxContextWindow,
    isReasoning: Boolean(model.isReasoning),
    supportsEffort: Boolean(model.supportsEffort),
    defaultReasoningEffort: model.defaultReasoningEffort,
    reasoningEfforts: Array.isArray(model.reasoningEfforts) ? model.reasoningEfforts : [],
    contextOptions: model.contextOptions ?? null,
    supportsImages: Boolean(model.supportsImages),
  }
}

async function verifyTokenLive(token, region) {
  const trimmed = String(token || '').trim()
  if (!trimmed) throw new Error('令牌不能为空。')
  const { openApiUrl } = resolveQoderEndpoints(region)
  let bearer = trimmed
  if (!trimmed.startsWith('dt-')) {
    const exRes = await fetch(`${openApiUrl}/api/v1/jobToken/exchange`, {
      method: 'POST',
      signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'qoder/1.1.98',
        Accept: 'application/json',
      },
      body: JSON.stringify({ personal_token: trimmed }),
    })
    const exText = await exRes.text().catch(() => '')
    if (!exRes.ok) {
      throw new Error(`PAT 换取会话令牌失败 (HTTP ${exRes.status})：${exText.slice(0, 160) || '请检查区域或 PAT 是否有效'}`)
    }
    let exJson = {}
    try {
      exJson = JSON.parse(exText)
    } catch {}
    bearer = exJson.token || exJson.device_token || exJson.access_token || ''
    if (!bearer) throw new Error('PAT 换取成功但未返回有效会话令牌。')
  }

  const infoRes = await fetch(`${openApiUrl}/api/v1/userinfo`, {
    method: 'GET',
    signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
    headers: {
      Authorization: `Bearer ${bearer}`,
      'User-Agent': 'qoder/1.1.98',
      Accept: 'application/json',
    },
  })
  if (!infoRes.ok) {
    const body = await infoRes.text().catch(() => '')
    throw new Error(`令牌验证失败 (HTTP ${infoRes.status})：${body.slice(0, 160) || '令牌无效或区域不匹配'}`)
  }
  const userInfo = await infoRes.json().catch(() => ({}))
  let quota = null
  try {
    const qRes = await fetch(`${openApiUrl}/api/v2/quota/usage`, {
      method: 'GET',
      signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
      headers: {
        Authorization: `Bearer ${bearer}`,
        'User-Agent': 'qoder/1.1.98',
        Accept: 'application/json',
      },
    })
    if (qRes.ok) quota = await qRes.json()
  } catch {}
  return { userInfo, quota }
}

function readDefaultModelSelection(ctx) {
  try {
    const settings = ctx.get('settings')
    if (!settings || typeof settings.describe !== 'function') return null
    const desc = settings.describe()
    const forms = desc?.forms ?? desc
    if (Array.isArray(forms)) {
      const entry = forms.find((f) => f && (f.ns === 'agent-default-model' || f.id === 'agent-default-model'))
      return entry?.value ?? entry?.values ?? null
    }
    if (forms && typeof forms === 'object') {
      const entry = forms['agent-default-model']
      return entry?.value ?? entry?.values ?? entry ?? null
    }
  } catch {}
  return null
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  })
}

async function readJsonBody(request) {
  try {
    const text = await request.text()
    if (!text || !text.trim()) return {}
    const parsed = JSON.parse(text)
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

const settleDelay = (ms = 80) => new Promise((resolve) => setTimeout(resolve, ms))

export function apply(ctx, input = {}) {
  let core = null

  applyCore(ctx, input, {
    onReady(handles) {
      core = handles
    },
  })

  async function buildStatus({ force = false } = {}) {
    if (!core) throw new Error('Qoder core is not ready')
    const cfg = core.getConfig()
    const region = cfg.region || 'global'
    const authView = await core.authorization.describe(region)
    const pat = await core.resolveManagedPat()
    const tokenKind = authView.method === 'browser' && authView.configured ? 'browser' : classifyToken(pat)

    let account = null
    let accountError = null
    if (authView.configured) {
      try {
        account = await core.getTransport().readAccount({ force })
      } catch (err) {
        accountError = err instanceof Error ? err.message : String(err)
      }
    }

    const models = core.catalog.models().map(summarizeModel)
    const m4 = models.find((m) => m.id === M4_MODEL_ID) ?? null
    const defaultSel = readDefaultModelSelection(ctx)
    const defaultIsM4 = Boolean(defaultSel && defaultSel.provider === PROVIDER_ID && defaultSel.model === M4_MODEL_ID)

    return {
      region,
      modelTransport: cfg.modelTransport || 'legacy',
      auth: {
        configured: Boolean(authView.configured),
        method: authView.method,
        tokenKind,
        masked: pat ? maskToken(pat) : '',
        writable: Boolean(authView.writable),
        profile: authView.profile ?? account?.profile ?? null,
      },
      account,
      accountError,
      quota: account?.usage ?? null,
      plan: account?.plan ?? null,
      models,
      m4,
      defaultModel: defaultSel,
      defaultIsM4,
    }
  }

  async function setDefaultM4(opts = {}) {
    const settings = ctx.get('settings')
    if (!settings || typeof settings.update !== 'function') {
      throw new Error('DSH settings 服务不可用，无法写入默认模型。')
    }
    const provider = opts.provider || PROVIDER_ID
    const model = opts.model || M4_MODEL_ID
    const reasoningEffort = opts.reasoningEffort || 'xhigh'
    await settings.update('agent-default-model', { provider, model, reasoningEffort })
    return { provider, model, reasoningEffort }
  }

  async function switchRegion(region) {
    if (!core) throw new Error('Qoder core is not ready')
    if (region !== 'global' && region !== 'china') {
      throw new Error('服务区域必须是 global 或 china。')
    }
    const settings = ctx.get('settings')
    if (!settings || typeof settings.update !== 'function') {
      throw new Error('DSH settings 服务不可用，无法切换服务区域。')
    }
    const currentRegion = core.getConfig().region || 'global'
    if (region !== currentRegion) {
      await settings.update(core.settingsNamespace(), { region })
      await settleDelay(80)
    }
    return region
  }

  const registry = ctx.connection?.fetch
  if (registry && typeof registry.register === 'function') {
    const routes = [
      {
        path: '/api/qoder-m4/status',
        async handle(body) {
          return { ok: true, value: await buildStatus({ force: Boolean(body.force) }) }
        },
      },
      {
        path: '/api/qoder-m4/refresh',
        async handle() {
          if (!core) throw new Error('Qoder core is not ready')
          await core.catalog.refreshCatalog(core.getConfig().region || 'global').catch(() => {})
          return { ok: true, value: await buildStatus({ force: true }) }
        },
      },
      {
        path: '/api/qoder-m4/set-region',
        async handle(body) {
          const region = await switchRegion(body.region)
          const st = await buildStatus({ force: false })
          if (st.auth.configured) {
            await core.catalog.refreshCatalog(region).catch(() => {})
            return { ok: true, value: await buildStatus({ force: true }) }
          }
          return { ok: true, value: st }
        },
      },
      {
        path: '/api/qoder-m4/save-token',
        async handle(body) {
          if (!core) throw new Error('Qoder core is not ready')
          const cfg = core.getConfig()
          const region = body.region === 'china' || body.region === 'global' ? body.region : cfg.region || 'global'
          const token = typeof body.token === 'string' ? body.token.trim() : ''
          if (!token) {
            return { ok: false, error: { code: 'INVALID_REQUEST', message: '请输入有效的 Qoder PAT 或 dt- 设备令牌。' } }
          }
          const verified = await verifyTokenLive(token, region)
          await switchRegion(region)
          if (typeof ctx.credentials?.set !== 'function') {
            return { ok: false, error: { code: 'UNAVAILABLE', message: '当前 DSH 凭据服务不支持写入，请在设置页手动填写。' } }
          }
          await ctx.credentials.set(core.credentialRef, token)
          const authView = await core.authorization.describe(region)
          if (authView.method !== 'pat') {
            await core.authorization.select(region, 'pat')
          }
          await core.catalog.refreshCatalog(region).catch(() => {})
          const status = await buildStatus({ force: true })
          return {
            ok: true,
            value: {
              ...status,
              verifiedUser: verified.userInfo?.name || verified.userInfo?.email || null,
            },
          }
        },
      },
      {
        path: '/api/qoder-m4/set-default',
        async handle(body) {
          const saved = await setDefaultM4({
            provider: typeof body.provider === 'string' ? body.provider : PROVIDER_ID,
            model: typeof body.model === 'string' ? body.model : M4_MODEL_ID,
            reasoningEffort: typeof body.reasoningEffort === 'string' ? body.reasoningEffort : 'xhigh',
          })
          return { ok: true, value: saved }
        },
      },
    ]

    const disposers = routes.map((route) =>
      registry.register({
        path: route.path,
        methods: ['POST'],
        requestBody: 'buffered',
        fetch: async (request) => {
          try {
            const body = await readJsonBody(request)
            const result = await route.handle(body)
            return jsonResponse(result, 200)
          } catch (error) {
            return jsonResponse(
              {
                ok: false,
                error: {
                  code: 'INTERNAL',
                  message: error instanceof Error ? error.message : String(error),
                },
              },
              200
            )
          }
        },
      })
    )
    ctx.effect(() => () => {
      for (const dispose of disposers) {
        try {
          dispose()
        } catch {}
      }
    }, 'qoder-m4: interactive RPC routes')
  }

  ctx.inject(['commands'], (cmdCtx) => {
    const commands = cmdCtx.commands
    if (!commands || typeof commands.register !== 'function') return

    const d1 = commands.register({
      definitionId: 'dsh-qoder-m4:m4',
      name: 'm4',
      description: '一键切换到 MiniMax-M4，并可设置思考深度或上下文 (用法: /m4 [low|medium|high|xhigh|max] [200k|400k|1m] | default | help)',
      input: { hint: '[low|medium|high|xhigh|max] [200k|400k|1m] | default | help' },
      async handler({ agent, rawInput }) {
        try {
          const tokens = String(rawInput || '')
            .trim()
            .toLowerCase()
            .split(/\s+/)
            .filter(Boolean)

          if (tokens.includes('help') || tokens.includes('?')) {
            return {
              kind: 'success',
              text: [
                '用法: /m4 [思考深度] [上下文] | default',
                '  思考深度: low | medium | high | xhigh | max',
                '  上下文档位: 200k | 400k | 1m',
                '  设为默认: /m4 default [思考深度]',
                '示例: /m4 xhigh 400k',
              ].join('\n'),
            }
          }

          const unknown = tokens.filter((t) => t !== 'default' && !VALID_EFFORTS.includes(t) && !VALID_TIERS[t])
          if (unknown.length > 0) {
            return {
              kind: 'error',
              text: `无法识别参数: ${unknown.join(', ')}。用法: /m4 [low|medium|high|xhigh|max] [200k|400k|1m] | default | help`,
            }
          }

          if (tokens.includes('default')) {
            const effort = tokens.find((t) => VALID_EFFORTS.includes(t)) || 'xhigh'
            await setDefaultM4({ reasoningEffort: effort })
            return {
              kind: 'success',
              text: `已将新会话默认模型设为 MiniMax-M4 (${M4_MODEL_ID}, reasoningEffort=${effort})。`,
            }
          }

          if (!core) return { kind: 'error', text: 'Qoder 插件尚未就绪。' }
          const effort = tokens.find((t) => VALID_EFFORTS.includes(t))
          const tierArg = tokens.find((t) => VALID_TIERS[t])
          const tierKey = tierArg ? VALID_TIERS[tierArg] : undefined

          const sessionId = agent?.session?.id
          const sc = ctx.get('sessionController')
          if (sc && typeof sc.selectModel === 'function' && sessionId) {
            await sc.selectModel({
              sessionId,
              provider: PROVIDER_ID,
              model: M4_MODEL_ID,
              ...(effort ? { reasoningEffort: effort } : {}),
            })
          } else if (agent?.model && typeof agent.model.select === 'function') {
            agent.model.select({
              provider: PROVIDER_ID,
              model: M4_MODEL_ID,
              ...(effort ? { reasoningEffort: effort } : {}),
            })
          }

          if (tierKey && sessionId) {
            const region = core.getConfig().region || 'global'
            try {
              core.adapter.setSessionTier(sessionId, M4_MODEL_ID, tierKey, region)
            } catch {}
          }

          const status = await buildStatus({ force: false }).catch(() => null)
          const rem = status?.quota?.userQuota?.remaining
          const tot = status?.quota?.userQuota?.total
          const quotaText = rem !== undefined ? ` | 剩余额度 ${rem}/${tot} credits` : ''
          return {
            kind: 'success',
            text: `当前会话已切换至 MiniMax-M4 (x0.16${effort ? ` · 思考=${effort}` : ''}${tierKey ? ` · 上下文=${tierKey}` : ''})${quotaText}。`,
          }
        } catch (err) {
          return { kind: 'error', text: `切换 MiniMax-M4 失败：${err instanceof Error ? err.message : String(err)}` }
        }
      },
    })

    const d2 = commands.register({
      definitionId: 'dsh-qoder-m4:qoder',
      name: 'qoder',
      description: '查看 Qoder 账户额度、刷新模型目录、切换区域或设 M4 默认 (用法: /qoder [status|quota|refresh|models|default-m4|region global|china])',
      input: { hint: 'status | quota | refresh | models | default-m4 | region global|china' },
      async handler({ rawInput }) {
        try {
          if (!core) return { kind: 'error', text: 'Qoder 插件尚未就绪。' }
          const raw = String(rawInput || '').trim().toLowerCase()
          const parts = raw.split(/\s+/).filter(Boolean)
          const sub = parts[0] || 'status'

          if (sub === 'region') {
            const target = parts[1]
            if (target !== 'global' && target !== 'china') {
              return { kind: 'error', text: '用法: /qoder region global 或 /qoder region china' }
            }
            await switchRegion(target)
            await core.catalog.refreshCatalog(target).catch(() => {})
            return { kind: 'success', text: `已将 Qoder 服务区域切换为 ${target === 'global' ? '国际版 (global)' : '中国区 (china)'}。` }
          }
          if (sub === 'default-m4' || sub === 'default') {
            const saved = await setDefaultM4({ reasoningEffort: 'xhigh' })
            return {
              kind: 'success',
              text: `已将新会话默认模型设为 MiniMax-M4 (${saved.model}, ${saved.reasoningEffort})。`,
            }
          }
          if (sub === 'refresh') {
            await core.catalog.refreshCatalog(core.getConfig().region || 'global')
          } else if (!['status', 'quota', 'models'].includes(sub)) {
            return {
              kind: 'error',
              text: `未知子命令: ${sub}。用法: /qoder [status|quota|refresh|models|default-m4|region global|china]`,
            }
          }

          const st = await buildStatus({ force: sub === 'refresh' || sub === 'quota' })
          if (sub === 'models') {
            const lines = st.models.map(
              (m, idx) =>
                `${idx + 1}. ${m.name} (${m.id}) · x${m.priceFactor ?? '?'} · ${Math.round((m.contextWindow || 0) / 1000)}K${m.enabled ? '' : ' [已禁用]'}`
            )
            return {
              kind: 'success',
              text: `Qoder (${st.region}) 共 ${st.models.length} 个模型：\n${lines.join('\n')}`,
            }
          }
          const uq = st.quota?.userQuota
          const add = st.quota?.addOnQuota
          const planName = st.plan?.planTierName || st.plan?.userType || 'unknown'
          const profile = st.auth.profile ? `${st.auth.profile.name} (${st.auth.profile.email || st.auth.profile.id})` : '未登录'
          const qLine = uq ? `${uq.remaining ?? '?'} / ${uq.total ?? '?'} ${uq.unit}` : '未获取到额度'
          const addLine = add && (add.total || add.remaining) ? ` + 加油包 ${add.remaining ?? '?'}/${add.total ?? '?'}` : ''
          return {
            kind: 'success',
            text: [
              `Qoder 状态 (${st.region} · transport=${st.modelTransport})`,
              `账号: ${profile} | 套餐: ${planName} | 鉴权: ${st.auth.tokenKind} (${st.auth.masked || '无'})`,
              `额度: ${qLine}${addLine}`,
              `MiniMax-M4: ${st.m4 ? `${st.m4.name} · x${st.m4.priceFactor ?? 0.16} · 默认=${st.defaultIsM4 ? '是' : '否'}` : '未加载'}`,
              `可用模型数: ${st.models.length} (执行 /qoder models 查看清单, /m4 一键切到 M4)`,
            ].join('\n'),
          }
        } catch (err) {
          return { kind: 'error', text: `执行失败：${err instanceof Error ? err.message : String(err)}` }
        }
      },
    })

    cmdCtx.effect(() => () => {
      d1?.()
      d2?.()
    })
  })
}
