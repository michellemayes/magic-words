import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { warmSemanticSpace } from '../lib/search'
import { createServer } from './server'

const server = createServer()
server.server.oninitialized = () => setTimeout(warmSemanticSpace)
await server.connect(new StdioServerTransport())
