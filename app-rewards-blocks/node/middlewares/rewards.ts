import { GuperApi } from '../clients/guper'
import { getGuperSettings } from '../settings'

export async function rewards(ctx: Context, next: () => Promise<any>) {
  const {
    clients: { session },
    vtex: { sessionToken },
  } = ctx

  const sessionInfo = sessionToken
    ? await session.getSession(sessionToken, ['*'])
    : null

  const email = sessionInfo?.sessionData?.namespaces?.profile?.email?.value

  if (!email) {
    ctx.body = {}
    ctx.status = 401

    await next()

    return
  }

  const guper = new GuperApi(await getGuperSettings(ctx))
  const response = await guper.rewardByOrder(email, ctx.state.body)

  ctx.body = response.data
  ctx.status = 200

  await next()
}
