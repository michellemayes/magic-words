import type { BeforeSendEvent } from '@vercel/analytics/react'

export function withoutUserText(event: BeforeSendEvent): BeforeSendEvent {
  const url = new URL(event.url)
  url.search = ''
  url.hash = url.hash.split('?')[0]
  return { ...event, url: url.href }
}
