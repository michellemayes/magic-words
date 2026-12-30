import { describe, expect, it } from 'vitest'
import { withoutUserText } from './analytics'
import { toHash } from './router'

const sent = (path: string) => withoutUserText({ type: 'pageview', url: `https://example.test${path}` }).url

describe('what analytics may send', () => {
  it('drops the search text from the reported URL', () => {
    const hash = toHash({ name: 'search', text: 'my boss is failing the audit', domains: ['security'], intents: [] })
    expect(sent(`/${hash}`)).toBe('https://example.test/#/search')
    expect(sent('/?q=secret#/search?q=secret')).toBe('https://example.test/#/search')
  })

  it('still tells pages apart', () => {
    expect(sent('/#/c/pre-mortem')).toBe('https://example.test/#/c/pre-mortem')
  })
})
