import { useMemo } from 'react'
import { getConcept } from './data/concepts'
import { triage } from './lib/triage'
import { conceptHref, type IndexRoute } from './lib/router'
import { ConceptCard } from './components/ConceptCard'
import { SearchForm, type FormValue } from './components/SearchForm'
import { Browse } from './components/Browse'
import { Spell } from './components/Spell'
import { Untangled } from './components/Untangled'

export { warmSemanticSpace } from './lib/search'

export const conceptName = (id: string) => getConcept(id)?.name

export function IndexView({
  route,
  onSearch,
}: {
  route: IndexRoute
  onSearch: (v: FormValue) => void
}) {
  const found = useMemo(() => {
    if (route.name !== 'search') return null
    return triage(route.text, { domains: route.domains, intents: route.intents, limit: 3 })
  }, [route])

  if (route.name === 'browse') return <Browse />
  if (route.name === 'concept') {
    return <ConceptPage id={route.id} onBack={() => window.history.back()} />
  }
  return (
    found && (
      <SearchResults
        query={route.text}
        found={found}
        initial={{ text: route.text, domains: route.domains, intents: route.intents }}
        onSubmit={onSearch}
      />
    )
  )
}

function SearchResults({
  query,
  found,
  initial,
  onSubmit,
}: {
  query: string
  found: ReturnType<typeof triage>
  initial: FormValue
  onSubmit: (v: FormValue) => void
}) {
  const { threads, picks, others } = found

  /**
   * With facets and no words there is nothing to attribute a pick to, so
   * `triage` declines to make any and the ranked list leads instead. The page
   * still needs a headline card, which is the top of that list.
   */
  const headline = picks[0]?.concept ?? others[0]?.concept
  const shownIds = new Set([...picks.map((p) => p.concept.id), headline?.id])
  const rest = others.filter((r) => !shownIds.has(r.concept.id))

  if (!headline) {
    return (
      <>
        <div className="empty">
          <h1 className="empty-title">Nothing in the index matches that yet.</h1>
          <p style={{ color: 'var(--text-faint)', fontSize: 14 }}>
            Try describing the symptom rather than the solution — “the plan looks fine and nobody
            is objecting” finds more than “risk framework”.
          </p>
        </div>
        <SearchForm initial={initial} onSubmit={onSubmit} />
      </>
    )
  }

  const lead = picks[0]

  return (
    <>
      <div className="results-head">
        <h1 className="echo">
          {query.trim() ? (
            <>
              For <strong>“{query.trim()}”</strong>
            </>
          ) : (
            <>Ranked by what you picked above.</>
          )}
        </h1>
      </div>

      <Untangled threads={threads} picks={picks} />

      <ConceptCard
        // Keyed on the concept so a new search remounts the card and the name
        // is conjured again; re-running the same search leaves it alone.
        key={headline.id}
        concept={headline}
        matchedTerms={lead && lead.confidence === 'strong' ? lead.matchedTerms : undefined}
        looseMatch={lead?.confidence === 'tentative'}
        eyebrow={threads.length > 1 ? 'The strongest of them' : 'Closest match'}
        conjure
      />

      <Spell key={`spell:${picks.map((p) => p.concept.id).join(',')}`} text={query} picks={picks} />

      {/*
        Only where there is no untangled list above. With one, these rows would
        be the third appearance of the same two concepts on one screen — named
        in the strands, quoted in the spell, and then listed again.
      */}
      {picks.length > 1 && threads.length < 2 && (
        <>
          <h2 className="section-label">The other words for this</h2>
          <div className="rows">
            {picks.slice(1).map((p) => (
              <a className="row" key={p.concept.id} href={conceptHref(p.concept.id)}>
                <p className="row-name">{p.concept.name}</p>
                <p className="row-line">{p.concept.oneLiner}</p>
                <div className="row-tags">
                  {p.concept.tags.slice(0, 3).map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </>
      )}

      {rest.length > 0 && (
        <>
          <h2 className="section-label">If none of those is it</h2>
          <div className="rows">
            {rest.slice(0, 5).map((r) => (
              <a className="row" key={r.concept.id} href={conceptHref(r.concept.id)}>
                <p className="row-name">{r.concept.name}</p>
                <p className="row-line">{r.concept.oneLiner}</p>
              </a>
            ))}
          </div>
        </>
      )}

      <h2 className="section-label">Not it? Adjust and search again</h2>
      <SearchForm initial={initial} onSubmit={onSubmit} showExamples={false} />
    </>
  )
}

function ConceptPage({
  id,
  onBack,
}: {
  id: string
  onBack: () => void
}) {
  const concept = getConcept(id)

  if (!concept) {
    return (
      <div className="empty">
        <h1 className="empty-title">No concept with the id “{id}”.</h1>
        <button className="ghost" onClick={onBack}>
          Go back
        </button>
      </div>
    )
  }

  return (
    <>
      <button className="back" onClick={onBack}>
        ← Back
      </button>
      <div style={{ height: 12 }} />
      <ConceptCard concept={concept} headingLevel={1} />
    </>
  )
}
