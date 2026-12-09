export interface GuperSettings {
  guperHost: string
  apiKey: string
  apiToken: string
  organizationInterface: string
  storeId: string
  formId?: string
  formSource: string
}

const REQUIRED: Array<keyof GuperSettings> = [
  'guperHost',
  'apiKey',
  'apiToken',
  'organizationInterface',
]

/**
 * Le as configuracoes do app no admin da VTEX (settingsSchema do manifest.json).
 *
 * Nada aqui pode virar constante no codigo: host, credencial, interface e loja
 * mudam por cliente, e credencial em codigo versionado ja nos custou uma
 * rotacao de chave. Se faltar algo, falha com a lista do que faltou em vez de
 * sair chamando o host errado.
 */
export async function getGuperSettings(ctx: Context): Promise<GuperSettings> {
  const raw = await ctx.clients.apps.getAppSettings(
    process.env.VTEX_APP_ID as string
  )

  const missing = REQUIRED.filter((key) => !raw?.[key])

  if (missing.length > 0) {
    throw new Error(
      `Guper Rewards: configuracao incompleta no admin da VTEX. Faltando: ${missing.join(
        ', '
      )}`
    )
  }

  return {
    guperHost: String(raw.guperHost).replace(/^https?:\/\//, '').replace(/\/$/, ''),
    apiKey: String(raw.apiKey),
    apiToken: String(raw.apiToken),
    organizationInterface: String(raw.organizationInterface),
    storeId: String(raw.storeId ?? '1'),
    formId: raw.formId ? String(raw.formId) : undefined,
    formSource: String(raw.formSource ?? 'vtex'),
  }
}
