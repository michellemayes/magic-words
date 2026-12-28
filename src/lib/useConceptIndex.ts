import { useEffect, useState } from 'react'

type ConceptIndex = typeof import('../IndexView')

let pending: Promise<ConceptIndex> | undefined

function loadIndex(): Promise<ConceptIndex> {
  pending ??= import('../IndexView').catch((error) => {
    pending = undefined
    throw error
  })
  return pending
}

function whenIdle(task: () => void): () => void {
  if (window.requestIdleCallback) {
    const handle = window.requestIdleCallback(task, { timeout: 2000 })
    return () => window.cancelIdleCallback(handle)
  }
  const timer = window.setTimeout(task, 200)
  return () => window.clearTimeout(timer)
}

/**
 * The corpus is nearly all of the site's JavaScript, and the home page needs
 * none of it to paint. A route that shows concepts fetches it at once; any
 * other route fetches it in the first idle slot, so it is usually there before
 * the first search.
 */
export function useConceptIndex(needed: boolean) {
  const [index, setIndex] = useState<ConceptIndex | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (index) return
    let live = true
    const load = () => {
      loadIndex().then(
        (loaded) => live && setIndex(loaded),
        () => live && needed && setFailed(true),
      )
    }
    setFailed(false)
    const cancel = needed ? load() : whenIdle(load)
    return () => {
      live = false
      cancel?.()
    }
  }, [needed, index])

  useEffect(() => (index ? whenIdle(index.warmSemanticSpace) : undefined), [index])

  return { index, failed }
}
