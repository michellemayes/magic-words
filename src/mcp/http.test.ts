import { describe, expect, it } from 'vitest'
import { handleMcp } from './http'

const HEADERS = { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }

const post = (body: unknown) =>
  handleMcp(new Request('https://example.test/mcp', { method: 'POST', headers: HEADERS, body: JSON.stringify(body) }))

describe('the MCP server over streamable HTTP', () => {
  it('initializes without a session', async () => {
    const res = await post({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'test', version: '0' } },
    })
    expect(res.status).toBe(200)
    expect(res.headers.get('mcp-session-id')).toBeNull()
    expect(res.headers.get('access-control-allow-origin')).toBe('*')
    const body = (await res.json()) as { result: Record<string, any> }
    expect(body.result.serverInfo.name).toBe('magic-words')
    expect(body.result.serverInfo.icons[0]).toMatchObject({ src: 'https://magic-words-xi.vercel.app/icon.svg', mimeType: 'image/svg+xml' })
  })

  it('answers a tool call on its own request', async () => {
    const res = await post({
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/call',
      params: { name: 'get_concept', arguments: { id: 'least-privilege' } },
    })
    const body = (await res.json()) as { result: Record<string, any> }
    expect(body.result.structuredContent.concept.id).toBe('least-privilege')
  })

  it('rejects GET, since there is no session to stream', async () => {
    const res = await handleMcp(new Request('https://example.test/mcp'))
    expect(res.status).toBe(405)
  })

  it('answers CORS preflight', async () => {
    const res = await handleMcp(new Request('https://example.test/mcp', { method: 'OPTIONS' }))
    expect(res.status).toBe(204)
    expect(res.headers.get('access-control-expose-headers')).toContain('Mcp-Session-Id')
  })
})
