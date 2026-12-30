import { describe, expect, it } from 'vitest'
import { MAX_TEXT } from '../data/limits'
import { MAX_BATCH, MAX_BODY_BYTES, handleMcp } from './http'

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
  const list = (id: number) => ({ jsonrpc: '2.0', id, method: 'tools/call', params: { name: 'list_concepts', arguments: { limit: 200 } } })

  it('refuses a batch that would multiply one small request', async () => {
    expect((await post(Array.from({ length: MAX_BATCH + 1 }, (_, i) => list(i)))).status).toBe(400)
    expect((await post([list(1), list(2)])).status).toBe(200)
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
