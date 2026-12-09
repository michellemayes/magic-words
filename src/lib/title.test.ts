import { describe, expect, it } from 'vitest'
import { CONCEPTS } from '../data/concepts'
import { routeTitle, SITE_TITLE } from './title'

describe('page titles', () => {
  it('keeps the site title on the home page', () => {
    expect(routeTitle({ name: 'home' })).toBe(SITE_TITLE)
  })

  it('leads with what is on the page, then the site', () => {
    const c = CONCEPTS[0]
    expect(routeTitle({ name: 'concept', id: c.id })).toBe(`${c.name} — Magic Words`)
    expect(routeTitle({ name: 'browse' })).toBe('Browse all concepts — Magic Words')
    expect(routeTitle({ name: 'plugin' })).toBe('Claude Code plugin — Magic Words')
  })

  it('names a missing concept instead of echoing the raw id', () => {
    expect(routeTitle({ name: 'concept', id: 'nope' })).toBe('Concept not found — Magic Words')
  })

  it('quotes the search and shortens long rambles', () => {
    const route = { name: 'search' as const, domains: [], intents: [] }
    expect(routeTitle({ ...route, text: '  the plan   looks fine ' })).toBe(
      '“the plan looks fine” — Magic Words',
    )
    const long = routeTitle({ ...route, text: 'word '.repeat(40) })
    expect(long.length).toBeLessThan(80)
    expect(long).toMatch(/…” — Magic Words$/)
    expect(routeTitle({ ...route, text: '' })).toBe('Search results — Magic Words')
  })
})
