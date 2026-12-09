import { GuperApi } from '../clients/guper'
import { getGuperSettings } from '../settings'

export async function postForm(ctx: Context, next: () => Promise<any>) {
  const guper = new GuperApi(await getGuperSettings(ctx))

  const response = await guper.postForm(
    ctx.state.body.submissionKey,
    ctx.state.body.data
  )

  ctx.body = response.data
  ctx.status = 200

  await next()
}
