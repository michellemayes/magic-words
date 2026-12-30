import { createMcpHandler } from '@modelcontextprotocol/server'
import { createServer } from './server'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers':
    'Content-Type, Accept, Mcp-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id, Last-Event-ID',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id',
}

function withCors(response: Response): Response {
  const headers = new Headers(response.headers)
  for (const [key, value] of Object.entries(CORS)) headers.set(key, value)
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers })
}

/**
 * Speaks MCP 2026-07-28 (per-request envelope, server/discover) and falls back
 * to stateless 2025-era serving for clients that still open with initialize.
 * Every request gets a fresh server; the index and latent space are
 * module-level, so a warm instance reuses them.
 */
const handler = createMcpHandler(() => createServer())

export const MAX_BODY_BYTES = 160_000

const refuse = (status: number, message: string, code = -32000, headers: Record<string, string> = {}) =>
  withCors(Response.json({ jsonrpc: '2.0', error: { code, message }, id: null }, { status, headers }))

async function readCapped(request: Request): Promise<string | null> {
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) return null
  if (!request.body) return ''
  const reader = request.body.getReader()
  const decoder = new TextDecoder()
  let size = 0
  let text = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) return text + decoder.decode()
    size += value.byteLength
    if (size > MAX_BODY_BYTES) {
      await reader.cancel()
      return null
    }
    text += decoder.decode(value, { stream: true })
  }
}

/**
 * The body is parsed once, here, and the parsed value is what the SDK serves:
 * a check on one reading of the bytes says nothing about another.
 *
 * Batches left the spec in 2025-06-18. They are refused because one request
 * would otherwise buy many calls, and because a batch that cancels its own
 * request leaves a stream that nothing closes.
 */
export async function handleMcp(request: Request): Promise<Response> {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS })
  if (request.method !== 'POST') {
    return refuse(405, 'Method not allowed. This server is stateless: POST only.', -32000, { Allow: 'POST, OPTIONS' })
  }

  const body = await readCapped(request)
  if (body === null) return refuse(413, 'Request body too large.')

  let message: unknown
  try {
    message = JSON.parse(body)
  } catch {
    return refuse(400, 'Parse error: the body is not JSON.', -32700)
  }
  if (typeof message !== 'object' || message === null || Array.isArray(message)) {
    return refuse(400, 'Send one JSON-RPC message per request; batches are not supported.', -32600)
  }

  const { url, headers, signal } = request
  return withCors(
    await handler.fetch(new Request(url, { method: 'POST', headers, body, signal }), { parsedBody: message }),
  )
}
