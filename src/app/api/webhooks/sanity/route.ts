import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

import { getServerEnvironment } from '@/lib/env/server'
import { resolveCacheTags } from '@/lib/sanity/cache-tags'

type WebhookPayload = {
  _type?: string
}

export async function POST(request: NextRequest) {
  const secret = getServerEnvironment().SANITY_REVALIDATE_SECRET

  if (!secret) {
    return NextResponse.json(
      { error: { code: 'WEBHOOK_NOT_CONFIGURED' } },
      { status: 503 },
    )
  }

  let parsed: Awaited<ReturnType<typeof parseBody<WebhookPayload>>>

  try {
    parsed = await parseBody<WebhookPayload>(request, secret)
  } catch {
    return NextResponse.json(
      { error: { code: 'MALFORMED_EVENT' } },
      { status: 400 },
    )
  }

  if (!parsed.isValidSignature) {
    return NextResponse.json(
      { error: { code: 'INVALID_SIGNATURE' } },
      { status: 401 },
    )
  }

  const tags = resolveCacheTags(parsed.body?._type)

  if (!tags) {
    return NextResponse.json({ ignored: true }, { status: 202 })
  }

  for (const tag of tags) {
    // 'max' expires the tag immediately (the legacy revalidateTag behaviour).
    revalidateTag(tag, 'max')
  }

  return NextResponse.json({ revalidated: [...tags] }, { status: 202 })
}
