import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { CopyButton } from './CopyButton'
import { REPO } from './Install'

export const MCP_URL = 'https://magic-words-xi.vercel.app/mcp'

export const MCP_LOCAL_CONFIG = `{
  "mcpServers": {
    "magic-words": {
      "command": "npx",
      "args": ["-y", "github:${REPO}"]
    }
  }
}`

const TABS = [
  { id: 'hosted', label: 'Hosted', text: MCP_URL },
  { id: 'local', label: 'Local', text: MCP_LOCAL_CONFIG },
] as const

/** The MCP connection details: the hosted URL by default, local stdio one tab over. */
export function McpInstall() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const base = useId()
  const tab = TABS[active]

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (active + step + TABS.length) % TABS.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="code">
      <div className="code-head">
        <div className="tabs" role="tablist" aria-label="MCP server" onKeyDown={onKeyDown}>
          {TABS.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-${t.id}`}
              aria-selected={i === active}
              aria-controls={`${base}-panel`}
              tabIndex={i === active ? 0 : -1}
              className="tab"
              onClick={() => setActive(i)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <CopyButton key={tab.id} text={tab.text} label="Copy" />
      </div>
      <pre role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-${tab.id}`}>
        {tab.text}
      </pre>
    </div>
  )
}
