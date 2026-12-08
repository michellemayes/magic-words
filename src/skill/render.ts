/**
 * Plain-text renderings shared by the CLI and the MCP server, so a pick reads
 * the same whichever door it came through.
 */

import { CONCEPTS, getConcept } from '../data/concepts'
import { DOMAIN_LABELS } from '../data/types'
import type { Concept } from '../data/types'
import { allConcepts } from '../lib/search'
import type { Pick } from '../lib/triage'

export function wrap(text: string, width: number, indent: string): string {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    if (line && line.length + word.length + 1 > width) {
      lines.push(line)
      line = word
    } else {
      line = line ? `${line} ${word}` : word
    }
  }
  if (line) lines.push(line)
  return lines.map((l) => indent + l).join('\n')
}

export const WIDTH = 88

export function renderPick(pick: Pick, index: number): string {
  const c = pick.concept
  const out: string[] = []
  const flag = pick.confidence === 'strong' ? '' : '  [thin evidence — offer it, do not assume it]'
  out.push(`${index}. ${c.name}${flag}`)
  if (pick.fromWholeInput) out.push(`   from: the request as a whole`)
  else out.push(wrap(`from: "${pick.because}"`, WIDTH, '   '))
  out.push(wrap(c.oneLiner, WIDTH, '   '))
  out.push('')
  out.push(wrap(c.prompt, WIDTH, '   → '))
  out.push('')
  out.push(wrap(`why it works: ${c.why}`, WIDTH, '   '))
  if (c.watchOut) out.push(wrap(`watch out: ${c.watchOut}`, WIDTH, '   '))
  const alternatives = c.related.map(getConcept).filter(Boolean).slice(0, 3)
  if (alternatives.length) {
    out.push(wrap(`if that is not it: ${alternatives.map((a) => a!.name).join(', ')}`, WIDTH, '   '))
  }
  return out.join('\n')
}

export function renderConcept(id: string): string {
  const c = getConcept(id)
  if (!c) {
    const near = CONCEPTS.filter((x) => x.id.includes(id) || x.name.toLowerCase().includes(id.toLowerCase()))
    return `No concept with the id "${id}".${near.length ? `\nDid you mean: ${near.map((n) => n.id).join(', ')}` : ''}`
  }
  const out = [
    c.name,
    c.origin ? `${c.origin}${c.aka?.length ? ` · also called ${c.aka.join(', ')}` : ''}` : '',
    c.domains.map((d) => DOMAIN_LABELS[d]).join(' · '),
    '',
    wrap(c.oneLiner, WIDTH, ''),
    '',
    'The magic words:',
    wrap(c.prompt, WIDTH, '  '),
    '',
    wrap(`Why it works: ${c.why}`, WIDTH, ''),
  ]
  if (c.watchOut) out.push(wrap(`Watch out: ${c.watchOut}`, WIDTH, ''))
  for (const v of c.variants ?? []) {
    out.push('', `Variant — ${v.label}:`, wrap(v.prompt, WIDTH, '  '))
  }
  out.push('', `Use when: ${c.useWhen.join('; ')}`)
  out.push(`Related: ${c.related.join(', ')}`)
  return out.filter((l) => l !== undefined).join('\n')
}

/** Substring match on name, aliases, one-liner and tags, alphabetical. */
export function filterConcepts(filter = ''): Concept[] {
  const needle = filter.trim().toLowerCase()
  return allConcepts().filter(
    (c) =>
      !needle ||
      c.name.toLowerCase().includes(needle) ||
      c.oneLiner.toLowerCase().includes(needle) ||
      c.tags.some((t) => t.includes(needle)) ||
      (c.aka ?? []).some((a) => a.toLowerCase().includes(needle)),
  )
}
