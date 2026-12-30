import { describe, expect, it } from 'vitest'
import { CONCEPTS } from '../data/concepts'
import { MAX_TEXT } from '../data/limits'
import { conceptHref, parseHash, toHash, type Route } from './router'

describe('router hrefs', () => {
  it('round-trips every concept link back to its concept', () => {
    for (const c of CONCEPTS) {
      expect(parseHash(conceptHref(c.id))).toEqual({ name: 'concept', id: c.id })
    }
  })

  it('round-trips every page and a faceted search', () => {
    const routes: Route[] = [
      { name: 'home' },
      { name: 'browse' },
      { name: 'plugin' },
      { name: 'search', text: 'nobody is objecting & it ships Friday', domains: ['engineering'], intents: [] },
    ]
    for (const r of routes) expect(parseHash(toHash(r))).toEqual(r)
  })

  it('survives a malformed escape in a concept link', () => {
    expect(parseHash('#/c/%E0%A4%A')).toEqual({ name: 'concept', id: '%E0%A4%A' })
  })

  it('caps the text a link can make the page search', () => {
    const route = parseHash(`#/search?q=${'a'.repeat(MAX_TEXT * 2)}`)
    expect(route.name === 'search' && route.text.length).toBe(MAX_TEXT)
  })
})
