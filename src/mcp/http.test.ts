import { describe, expect, it } from 'vitest'
import { handleMcp } from './http'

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
