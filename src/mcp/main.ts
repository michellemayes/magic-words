import { realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { serveStdio } from '@modelcontextprotocol/server/stdio'
import { warmSemanticSpace } from '../lib/search'
import { createServer } from './server'

export { handleMcp } from './http'

// The same bundle backs the hosted endpoint, which imports it rather than running it.
const runDirectly = process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)

if (runDirectly) {
  serveStdio(() => createServer())
  setTimeout(warmSemanticSpace)
}
