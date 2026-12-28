import type { Route } from './router'

export const SITE_TITLE = 'Magic Words — the phrase that steers Claude'

const MAX_QUERY = 60

export type ConceptName = (id: string) => string | undefined

/** `conceptName` is absent until the concept index has loaded. */
export function routeTitle(route: Route, conceptName?: ConceptName): string {
  switch (route.name) {
    case 'home':
      return SITE_TITLE
    case 'browse':
      return 'Browse all concepts — Magic Words'
    case 'plugin':
      return 'Claude Code plugin — Magic Words'
    case 'concept': {
      if (!conceptName) return SITE_TITLE
      return `${conceptName(route.id) ?? 'Concept not found'} — Magic Words`
    }
    case 'search': {
      const q = route.text.trim().replace(/\s+/g, ' ')
      if (!q) return 'Search results — Magic Words'
      const short = q.length > MAX_QUERY ? `${q.slice(0, MAX_QUERY - 1).trimEnd()}…` : q
      return `“${short}” — Magic Words`
    }
  }
}
