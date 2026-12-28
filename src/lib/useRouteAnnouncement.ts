import { useEffect, useRef } from 'react'
import type { Route } from './router'
import { routeTitle, type ConceptName } from './title'

/**
 * Client-side navigation keeps the old document title and leaves focus on a
 * button that no longer exists. After the first render, each route change sets
 * the title and, once the view has loaded, moves focus to its h1, which screen
 * reader users found the clearest cue in Gatsby and Fable Tech Labs' routing
 * study.
 */
export function useRouteAnnouncement(
  route: Route,
  main: React.RefObject<HTMLElement | null>,
  ready: boolean,
  conceptName?: ConceptName,
) {
  const announced = useRef(route)

  useEffect(() => {
    document.title = routeTitle(route, conceptName)
  }, [route, conceptName])

  useEffect(() => {
    if (!ready || announced.current === route) return
    announced.current = route
    const root = main.current
    if (!root) return
    const target = root.querySelector<HTMLElement>('h1') ?? root
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }, [route, main, ready])
}
