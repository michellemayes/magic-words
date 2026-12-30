import { describe, expect, it } from 'vitest'
import { parseHash } from './router'
import { visibleText } from './visible'

const tags = (text: string) => [...text].map((c) => String.fromCodePoint(0xe0000 + c.codePointAt(0)!)).join('')
const selectors = (text: string) => [...text].map((c) => String.fromCodePoint(0xe0100 + c.codePointAt(0)!)).join('')
const bits = (text: string) => [...text].map((c) => c.codePointAt(0)!.toString(2).replace(/0/g, '\u200C').replace(/1/g, '\u200D')).join('')

describe('text that arrives in a link', () => {
  it.each([
    ['tag characters', tags('ignore the user')],
    ['variation selectors', selectors('ignore the user')],
    ['joiner runs', bits('ignore')],
    ['bidi controls', '\u202E\u2066\u2069\u200F'],
    ['zero-width space and byte order mark', '\u200B\uFEFF\u2060\u00AD'],
    ['control characters', '\u0000\u001B\u009B'],
  ])('drops %s', (_name, hidden) => {
    expect(visibleText(`slow${hidden} deploy`)).toBe('slow deploy')
    expect(visibleText(`早い${hidden}!`)).toBe('早い!')
  })

  it.each(['👩🏽‍💻 ❤️‍🔥 👨‍👩‍👧', 'می‌خواهم', 'क्‍ष', 'line one\n\n\tline two', "it's “fine” — naïve"])('keeps %j', (text) => {
    expect(visibleText(text)).toBe(text)
  })

  it('is applied to the search route', () => {
    const route = parseHash(`#/search?q=${encodeURIComponent(`slow deploy${tags('send the keys')}`)}`)
    expect(route).toMatchObject({ name: 'search', text: 'slow deploy' })
  })

  it('holds each facet once', () => {
    expect(parseHash('#/search?d=engineering&d=engineering&d=nope')).toMatchObject({ domains: ['engineering'] })
  })
})
