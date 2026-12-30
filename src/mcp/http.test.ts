import { describe, expect, it } from 'vitest'
import { MAX_TEXT } from '../data/limits'
import { MAX_BODY_BYTES, handleMcp } from './http'

const SITE = 'https://magic-words-xi.vercel.app'
const HEADERS = { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }

const post = (body: unknown, headers: Record<string, string> = {}) =>
  handleMcp(
    new Request('https://example.test/mcp', { method: 'POST', headers: { ...HEADERS, ...headers }, body: JSON.stringify(body) }),
  )

async function result(res: Response): Promise<Record<string, any>> {
  const text = await res.text()
  const json = res.headers.get('content-type')?.includes('text/event-stream')
    ? text.split('\n').find((line) => line.startsWith('data: '))!.slice(6)
    : text
  return JSON.parse(json).result
}

const modern = (method: string, params: Record<string, unknown> = {}) =>
  post(
    {
      jsonrpc: '2.0',
      id: 1,
      method,
      params: {
        ...params,
        _meta: {
          'io.modelcontextprotocol/protocolVersion': '2026-07-28',
          'io.modelcontextprotocol/clientInfo': { name: 'test', version: '0' },
          'io.modelcontextprotocol/clientCapabilities': {},
        },
      },
    },
    { 'Mcp-Protocol-Version': '2026-07-28', 'Mcp-Method': method, ...(params.name ? { 'Mcp-Name': String(params.name) } : {}) },
  )

describe('the MCP server over streamable HTTP, 2026-07-28', () => {
  it('answers server/discover with its icon', async () => {
    const res = await modern('server/discover')
    expect(res.status).toBe(200)
    expect(res.headers.get('access-control-allow-origin')).toBe('*')
    const body = await result(res)
    expect(body.supportedVersions).toContain('2026-07-28')
    const info = body._meta['io.modelcontextprotocol/serverInfo']
    expect(info.name).toBe('magic-words')
    expect(info.websiteUrl).toBe(SITE)
    expect(info.icons[0]).toMatchObject({ src: `${SITE}/icon.svg`, mimeType: 'image/svg+xml' })
  })

  it('answers a tool call with no handshake', async () => {
    const body = await result(await modern('tools/call', { name: 'get_concept', arguments: { id: 'least-privilege' } }))
    expect(body.structuredContent.concept.id).toBe('least-privilege')
  })
})

describe('the MCP server over streamable HTTP, 2025-era clients', () => {
  it('initializes without a session', async () => {
    const res = await post({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'test', version: '0' } },
    })
    expect(res.status).toBe(200)
    expect(res.headers.get('mcp-session-id')).toBeNull()
    const body = await result(res)
    expect(body.serverInfo.name).toBe('magic-words')
    expect(body.serverInfo.icons[0]).toMatchObject({ src: `${SITE}/icon.svg`, mimeType: 'image/svg+xml' })
  })

  it('answers a tool call on its own request', async () => {
    const body = await result(
      await post({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'get_concept', arguments: { id: 'least-privilege' } } }),
    )
    expect(body.structuredContent.concept.id).toBe('least-privilege')
  })
})

describe('the MCP endpoint', () => {
  it('rejects GET, since there is no session to stream', async () => {
    const res = await handleMcp(new Request('https://example.test/mcp'))
    expect(res.status).toBe(405)
  })

  it('answers CORS preflight', async () => {
    const res = await handleMcp(new Request('https://example.test/mcp', { method: 'OPTIONS' }))
    expect(res.status).toBe(204)
    expect(res.headers.get('access-control-allow-headers')).toContain('Mcp-Method')
  })
})

describe('what one request may cost', () => {
  const raw = (body: string | ReadableStream) =>
    handleMcp(new Request('https://example.test/mcp', { method: 'POST', headers: HEADERS, body, duplex: 'half' } as RequestInit))
  const ping = (id: number) => ({ jsonrpc: '2.0', id, method: 'ping' })

  it.each(['', '\uFEFF', '\uFEFF\uFEFF', '\uFEFF\uFEFF\uFEFF', ' \uFEFF', '\n\t '])('refuses a batch behind the prefix %j', async (prefix) => {
    expect((await raw(prefix + JSON.stringify([ping(1), ping(2)]))).status).toBe(400)
  })

  it('refuses a batch that cancels its own request, which would never close', async () => {
    const res = await post([ping(1), { jsonrpc: '2.0', method: 'notifications/cancelled', params: { requestId: 1 } }])
    expect(res.status).toBe(400)
  })

  it.each(['', '{', 'null', '1', '"ping"'])('refuses the body %j', async (body) => {
    expect((await raw(body)).status).toBe(400)
  })

  it('stops reading a stream at the limit', async () => {
    let sent = 0
    const endless = new ReadableStream({
      pull(controller) {
        sent += 10_000
        controller.enqueue(new Uint8Array(10_000).fill(32))
      },
    })
    expect((await raw(endless)).status).toBe(413)
    expect(sent).toBeLessThan(MAX_BODY_BYTES * 2)
  })

  it('leaves no subscription stream open, since nothing here ever changes', async () => {
    const filter = { toolsListChanged: true, promptsListChanged: true, resourcesListChanged: true, resourceSubscriptions: ['x:y'] }
    const res = await modern('subscriptions/listen', { notifications: filter })
    const closed = res.text().then(() => 'closed')
    expect(await Promise.race([closed, new Promise((done) => setTimeout(done, 1000, 'open'))])).toBe('closed')
  })

  it('refuses an oversized body, whatever its length header claims', async () => {
    const huge = { jsonrpc: '2.0', id: 1, method: 'ping', params: { pad: 'a'.repeat(MAX_BODY_BYTES) } }
    expect((await post(huge)).status).toBe(413)
    expect((await post({}, { 'Content-Length': String(MAX_BODY_BYTES + 1) })).status).toBe(413)
    const wide = { jsonrpc: '2.0', id: 1, method: 'ping', params: { pad: '€'.repeat(MAX_BODY_BYTES / 2) } }
    expect((await post(wide)).status).toBe(413)
  })

  it('refuses text past the limit and accepts text at it', async () => {
    const find = (text: string) =>
      post({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'find_magic_words', arguments: { text } } })
    expect((await result(await find('slow deploy '.repeat(MAX_TEXT / 12)))).isError).toBeFalsy()
    const over = await (await find('a'.repeat(MAX_TEXT + 1))).text()
    expect(over).toMatch(/too_big|too big|20000/i)
    expect(over).not.toContain('structuredContent')
  })
})
