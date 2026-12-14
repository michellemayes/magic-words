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

export async function handleMcp(request: Request): Promise<Response> {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS })
  if (request.method !== 'POST') {
    return withCors(
      Response.json(
        { jsonrpc: '2.0', error: { code: -32000, message: 'Method not allowed. This server is stateless: POST only.' }, id: null },
        { status: 405, headers: { Allow: 'POST, OPTIONS' } },
      ),
    )
  }
  return withCors(await handler.fetch(request))
}
