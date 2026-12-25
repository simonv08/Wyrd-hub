import { useState, useEffect } from 'react'
import './App.css'

const APPS = [
  {
    id: 'lists',
    name: 'Lists',
    description: 'Prioritized todos and grocery checklists in one place.',
    url: 'https://lists.justawyrdperson.dev',
    repo: 'https://github.com/simonv08/VerdiepingSoftwareToDoPrioritized',
    status: 'live',
    tag: 'Todo & Groceries',
  },
]

function GridIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="1.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ListIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <line x1="2" y1="3.5" x2="14" y2="3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="2" y1="12.5" x2="14" y2="12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function App() {
  const [view, setView] = useState(() => {
    return localStorage.getItem('wyrd-hub-view') === 'list' ? 'list' : 'tiles'
  })

  useEffect(() => {
    localStorage.setItem('wyrd-hub-view', view)
  }, [view])

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <h1>justawyrdperson.dev</h1>
          <p>Small quality-of-life tools, all in one place.</p>
        </div>

        <div className="view-toggle" role="group" aria-label="View mode">
          <button
            type="button"
            className={view === 'tiles' ? 'active' : ''}
            onClick={() => setView('tiles')}
            aria-pressed={view === 'tiles'}
          >
            <GridIcon />
            <span>Tiles</span>
          </button>
          <button
            type="button"
            className={view === 'list' ? 'active' : ''}
            onClick={() => setView('list')}
            aria-pressed={view === 'list'}
          >
            <ListIcon />
            <span>List</span>
          </button>
        </div>
      </header>

      <main className={`apps ${view}`}>
        {APPS.map((app) => {
          const isSoon = app.status === 'soon'
          return (
            <article
              key={app.id}
              className={`app-item ${isSoon ? 'is-soon' : ''} ${app.repo ? 'has-repo' : ''}`}
            >
              <a
                href={isSoon ? undefined : app.url}
                className="app-link"
                aria-disabled={isSoon}
              >
                <div className="app-main">
                  <div className="app-title-row">
                    <h2>{app.name}</h2>
                    <span className={`status-dot ${isSoon ? 'soon' : 'live'}`} />
                    {!isSoon && (
                      <span className="arrow">
                        <ArrowIcon />
                      </span>
                    )}
                  </div>
                  <p>{app.description}</p>
                </div>

                <div className="app-meta">
                  <span className="tag">{isSoon ? 'Soon' : app.tag}</span>
                </div>
              </a>
              {app.repo && (
                <a
                  className="repo-link"
                  href={app.repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`GitHub repository for ${app.name}`}
                >
                  <span>GitHub</span>
                  <ArrowIcon />
                </a>
              )}
            </article>
          )
        })}
      </main>
    </div>
  )
}