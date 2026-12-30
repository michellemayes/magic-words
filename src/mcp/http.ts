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
export const MAX_BATCH = 10

const refuse = (status: number, message: string, headers: Record<string, string> = {}) =>
  withCors(Response.json({ jsonrpc: '2.0', error: { code: -32000, message }, id: null }, { status, headers }))

const batchSize = (body: string): number => {
  if (!body.trimStart().startsWith('[')) return 1
  try {
    return (JSON.parse(body) as unknown[]).length
  } catch {
    return 1
  }
}

export async function handleMcp(request: Request): Promise<Response> {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS })
  if (request.method !== 'POST') {
    return refuse(405, 'Method not allowed. This server is stateless: POST only.', { Allow: 'POST, OPTIONS' })
  }
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) return refuse(413, 'Request body too large.')
  const body = await request.text()
  if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES) return refuse(413, 'Request body too large.')
  if (batchSize(body) > MAX_BATCH) return refuse(400, `A batch may hold at most ${MAX_BATCH} messages.`)
  return withCors(await handler.fetch(new Request(request.url, { method: 'POST', headers: request.headers, body })))
}
