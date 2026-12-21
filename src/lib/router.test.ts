import { describe, expect, it } from 'vitest'
import { CONCEPTS } from '../data/concepts'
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
})
