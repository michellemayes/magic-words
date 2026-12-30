import { useRef } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { CONCEPT_COUNT } from './data/count'
import { withoutUserText } from './lib/analytics'
import { needsIndex, toHash, useRoute } from './lib/router'
import { useConceptIndex } from './lib/useConceptIndex'
import { useRouteAnnouncement } from './lib/useRouteAnnouncement'
import { SearchForm, type FormValue } from './components/SearchForm'
import { PluginPage } from './components/PluginPage'
import { McpInstall } from './components/McpInstall'
import { GitHubStar } from './components/GitHubStar'

const EMPTY: FormValue = { text: '', domains: [], intents: [] }

export default function App() {
  const [route, navigate] = useRoute()
  const main = useRef<HTMLElement>(null)
  const showsConcepts = needsIndex(route)
  const { index, failed } = useConceptIndex(showsConcepts)
  useRouteAnnouncement(route, main, !showsConcepts || failed || index !== null, index?.conceptName)

  const runSearch = (v: FormValue) =>
    navigate({ name: 'search', text: v.text, domains: v.domains, intents: v.intents })

  return (
    <div className="shell">
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          const target = main.current?.querySelector<HTMLElement>('h1') ?? main.current
          if (!target) return
          if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
          target.focus()
        }}
      >
        Skip to content
      </a>
      <header className="masthead">
        <a className="wordmark" href={toHash({ name: 'home' })}>
          <span className="glyph" aria-hidden="true">✦</span>
          <span>
            Magic <em>Words</em>
          </span>
        </a>
        <nav>
          <a
            className="navlink"
            href={toHash({ name: 'home' })}
            aria-current={route.name === 'home' || route.name === 'search' ? 'page' : undefined}
          >
            Search
          </a>
          <a
            className="navlink"
            href={toHash({ name: 'browse' })}
            aria-current={route.name === 'browse' ? 'page' : undefined}
          >
            Browse all
          </a>
          <a
            className="navlink"
            href={toHash({ name: 'plugin' })}
            aria-current={route.name === 'plugin' ? 'page' : undefined}
          >
            Plugin
          </a>
          <GitHubStar />
        </nav>
      </header>

      <main id="main" ref={main}>
        {route.name === 'home' && (
          <>
            <section className="hero">
              <h1>
                Describe the mess.
                <br />
                Get the <em>words that fix it.</em>
              </h1>
              <p className="lede">
                There is usually a named technique for what you are stuck on — and naming it is what
                gets Claude to actually do it. Tell us what is going on, in your own words, however
                many problems that turns out to be. You get the concept, the exact phrasing, and
                your own request with the phrasing folded into it.
              </p>
            </section>
            <SearchForm initial={EMPTY} onSubmit={runSearch} />

            {/*
              The landing page's second offer. Someone who has read this far has
              understood the idea, and the better version of the idea is the one
              where they never have to come back here — so the install goes on
              the front page rather than behind a nav item.
            */}
            <section className="pitch">
              <h2>
                <span className="callout-glyph" aria-hidden="true">
                  ✦
                </span>{' '}
                Or never come back here again
              </h2>
              <p>
                The same {CONCEPT_COUNT} concepts as an MCP server for Claude, Cursor, or any
                client. It reads the request you were going to send anyway, works out which named
                techniques it needs, and puts the phrasing in before the work starts.
              </p>
              <McpInstall />
              <p className="pitch-foot">
                Hosted needs nothing installed; local keeps everything on your machine.{' '}
                <a className="linkish" href={toHash({ name: 'plugin' })}>
                  Using Claude Code? Get the plugin →
                </a>
              </p>
            </section>
          </>
        )}

        {showsConcepts &&
          (index ? (
            <index.IndexView route={route} onSearch={runSearch} />
          ) : failed ? (
            <div className="empty">
              <h1 className="empty-title">The concept index did not load.</h1>
              <button className="ghost" onClick={() => window.location.reload()}>
                Reload
              </button>
            </div>
          ) : (
            <div className="empty index-loading" role="status">
              Loading concepts…
            </div>
          ))}

        {route.name === 'plugin' && <PluginPage />}
      </main>

      <footer className="foot">
        <p>
          <strong>{CONCEPT_COUNT}</strong> concepts, searched entirely in your browser — nothing
          you type is sent anywhere. Every entry names its origin so you can go read the source.
        </p>
        <p>
          Free to use. Missing a concept?{' '}
          <a href="https://github.com/michellemayes/magic-words">Add it on GitHub.</a>
        </p>
      </footer>
      <Analytics beforeSend={withoutUserText} />
    </div>
  )
}
