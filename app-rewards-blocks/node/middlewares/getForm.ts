import { GuperApi } from '../clients/guper'
import { getGuperSettings } from '../settings'

export async function getForm(ctx: Context, next: () => Promise<any>) {
  const settings = await getGuperSettings(ctx)

  if (!settings.formId) {
    ctx.body = {}
    ctx.status = 204

    await next()

    return
  }

  const guper = new GuperApi(settings)
  const response = await guper.getForm(settings.formId, settings.formSource)

  ctx.body = response.data
  ctx.status = 200

  await next()
}
