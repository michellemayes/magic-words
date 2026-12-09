import { useEffect, useRef } from 'react'
import type { Route } from './router'
import { routeTitle } from './title'

/**
 * Client-side navigation keeps the old document title and leaves focus on a
 * button that no longer exists. After the first render, each route change sets
 * the title and moves focus to the new view's h1, which screen reader users
 * found the clearest cue in Gatsby and Fable Tech Labs' routing study.
 */
export function useRouteAnnouncement(route: Route, main: React.RefObject<HTMLElement | null>) {
  const first = useRef(true)

  useEffect(() => {
    document.title = routeTitle(route)
    if (first.current) {
      first.current = false
      return
    }
    const root = main.current
    if (!root) return
    const target = root.querySelector<HTMLElement>('h1') ?? root
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }, [route, main])
}
