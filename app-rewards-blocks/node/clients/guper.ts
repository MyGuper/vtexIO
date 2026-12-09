import type { AxiosInstance } from 'axios'
import axios from 'axios'

import type { GuperSettings } from '../settings'

/**
 * Cliente da API da Guper.
 *
 * Construido por request a partir das configuracoes do app (ver node/settings.ts),
 * e nao no carregamento do modulo: host e credencial sao do cliente que publicou
 * o app, nao do codigo.
 */
export class GuperApi {
  private api: AxiosInstance

  constructor(private settings: GuperSettings) {
    this.api = axios.create({
      baseURL: `https://${settings.guperHost}/api`,
      headers: {
        'x-guper-apikey': settings.apiKey,
        'x-guper-apisecret': settings.apiToken,
      },
    })
  }

  private async authHeaders() {
    const token = await this.api.get(`/connect/token`)

    return {
      'x-guper-authorization': token.data.accessToken as string,
    }
  }

  public async rewardByOrder(
    email: string,
    items?: Array<{ id: string; quantity: number; price: number; name: string }>
  ) {
    return this.api.post(
      `/loyalty/rewardByOrder`,
      {
        interface: this.settings.organizationInterface,
        storeId: this.settings.storeId,
        client: { email },
        ...(items && items.length > 0 ? { items } : {}),
      },
      { headers: await this.authHeaders() }
    )
  }

  public async listForm() {
    return this.api.get(`/register/datacapture/sid?p=1&e=100`, {
      headers: await this.authHeaders(),
    })
  }

  public async postForm(submissionKey: string, data: Record<string, any>) {
    return this.api.post(
      `/register/datacapture/submit/${submissionKey}`,
      { ...data },
      { headers: await this.authHeaders() }
    )
  }

  public async getForm(formId: string, source: string) {
    return this.api.get(`/register/datacapture/${formId}/render/${source}`, {
      headers: await this.authHeaders(),
    })
  }
}

export default GuperApi
