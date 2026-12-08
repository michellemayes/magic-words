import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js'
import { CONCEPTS } from '../data/concepts'
import { createServer } from './server'

const client = new Client({ name: 'test', version: '0' })

beforeAll(async () => {
  const [a, b] = InMemoryTransport.createLinkedPair()
  await Promise.all([createServer().connect(a), client.connect(b)])
})

afterAll(() => client.close())

type Structured<T> = { structuredContent: T; content: { type: string; text: string }[]; isError?: boolean }
const call = async <T>(name: string, args: Record<string, unknown>) =>
  (await client.callTool({ name, arguments: args })) as unknown as Structured<T>

describe('the MCP server', () => {
  it('advertises read-only tools and the prompt', async () => {
    const { tools } = await client.listTools()
    expect(tools.map((t) => t.name).sort()).toEqual(['find_magic_words', 'get_concept', 'list_concepts'])
    for (const tool of tools) {
      expect(tool.annotations?.readOnlyHint, tool.name).toBe(true)
      expect(tool.outputSchema, tool.name).toBeDefined()
    }
    const { prompts } = await client.listPrompts()
    expect(prompts.map((p) => p.name)).toEqual(['magic-words'])
    expect(client.getInstructions()).toContain('find_magic_words')
  })

  it('finds the technique behind a symptom and composes the brief', async () => {
    const text = 'the plan looks solid and nobody is objecting before we commit real money'
    const result = await call<{ picks: { name: string; confidence: string }[]; composed: string }>(
      'find_magic_words',
      { text },
    )
    expect(result.structuredContent.picks.map((p) => p.name)).toContain('Pre-mortem')
    expect(result.structuredContent.composed.startsWith(text)).toBe(true)
    expect(result.structuredContent.composed).toContain('Pre-mortem')
    expect(result.content[0].text).toContain('Composed brief')
  })

  it('splits a ramble into separate problems', async () => {
    const result = await call<{ threads: string[]; picks: unknown[] }>('find_magic_words', {
      text: 'the outage happened again. also the write-up turned into a blame session, and I need an exec summary',
      limit: 5,
    })
    expect(result.structuredContent.threads.length).toBeGreaterThan(1)
    expect(result.structuredContent.picks.length).toBeGreaterThan(1)
  })

  it('returns one concept in full', async () => {
    const result = await call<{ concept: { id: string; prompt: string; related: string[] } }>('get_concept', {
      id: 'least-privilege',
    })
    expect(result.structuredContent.concept.id).toBe('least-privilege')
    expect(result.structuredContent.concept.prompt.length).toBeGreaterThan(100)
    expect(result.content[0].text).toContain('Least Privilege')
  })

  it('suggests near matches for an unknown id', async () => {
    const result = await call('get_concept', { id: 'premortem-x' })
    expect(result.isError).toBe(true)
    expect(result.content[0].text).toContain('No concept')
  })

  it('pages through the index', async () => {
    const first = await call<{ total: number; concepts: { id: string }[] }>('list_concepts', { limit: 10 })
    expect(first.structuredContent.total).toBe(CONCEPTS.length)
    expect(first.structuredContent.concepts).toHaveLength(10)
    const second = await call<{ concepts: { id: string }[] }>('list_concepts', { limit: 10, offset: 10 })
    expect(second.structuredContent.concepts[0].id).not.toBe(first.structuredContent.concepts[0].id)
    const games = await call<{ total: number }>('list_concepts', { domain: 'games', limit: 1 })
    expect(games.structuredContent.total).toBe(CONCEPTS.filter((c) => c.domains.includes('games')).length)
  })

  it('serves the prompt with the techniques folded in', async () => {
    const { messages } = await client.getPrompt({
      name: 'magic-words',
      arguments: { request: 'the plan looks solid and nobody is objecting before we commit real money' },
    })
    const text = (messages[0].content as { text: string }).text
    expect(text).toContain('Pre-mortem')
  })
})
