import { useEffect, useMemo, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { parseFrontmatter, splitList } from './lib/parseFrontmatter.js'
import { PEOPLE, splitEntries } from './lib/people.js'

// One-line project summary shown at the top of every page. Edit freely.
const PROJECT_SUMMARY =
  'Possible project ideas: ELEGANT lamp, 3D print painter, and smart blinds system.'

// Every markdown file in src/content is picked up automatically —
// just drop in weekN.md and it appears on the site. No registration,
// no build config, nothing else to touch.
const files = import.meta.glob('./content/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function weekNumber(path) {
  const match = path.match(/(\d+)/)
  return match ? parseInt(match[1], 10) : 0
}

const entries = Object.entries(files)
  .map(([path, raw]) => {
    const { data, content } = parseFrontmatter(raw)
    const num = weekNumber(path)
    const { preamble, entries: logs } = splitEntries(content)
    return {
      slug: `week-${num}`,
      num,
      title: data.title || `Week ${num}`,
      date: data.date || data.daterange || data.dates || '',
      members: splitList(data.members || data.author || data.authors),
      preamble,
      // Files stay in date order (easier to write); the page shows newest first.
      logs: logs.map((l, i) => ({ ...l, id: `week-${num}-entry-${i + 1}` })).reverse(),
    }
  })
  .sort((a, b) => b.num - a.num) // newest week first

function slugFromHash() {
  const hash = window.location.hash.replace('#', '')
  const week = entries.find((e) => e.slug === hash || e.logs.some((l) => l.id === hash))
  return week?.slug ?? null
}

function personFromUrl() {
  const name = new URLSearchParams(window.location.search).get('person')
  return PEOPLE.find((p) => p.toLowerCase() === name?.toLowerCase()) ?? null
}

// Weeks as seen by one person: their own entries plus shared and group ones.
function weeksFor(person) {
  if (!person) return entries
  return entries
    .map((e) => ({ ...e, preamble: '', logs: e.logs.filter((l) => l.people.includes(person)) }))
    .filter((e) => e.logs.length > 0)
}

const ALL_LOGS = entries.flatMap((e) => e.logs)
const countFor = (p) => ALL_LOGS.filter((l) => !p || l.people.includes(p)).length

export default function App() {
  const [person, setPerson] = useState(personFromUrl)
  const [activeSlug, setActiveSlug] = useState(() => slugFromHash() || entries[0]?.slug)
  const contentRef = useRef(null)
  const weeks = useMemo(() => weeksFor(person), [person])
  const groupCount = weeks.flatMap((w) => w.logs).filter((l) => l.isGroup).length

  // On first load, jump to the week or entry named in the URL hash (if any).
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  // Highlight whichever week is currently at the top of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (items) => {
        const visible = items
          .filter((i) => i.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length) setActiveSlug(visible[0].target.id)
      },
      { rootMargin: '-90px 0px -70% 0px' },
    )
    contentRef.current?.querySelectorAll('.entry-card').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [weeks])

  function selectPerson(p) {
    const url = new URL(window.location)
    if (p) url.searchParams.set('person', p.toLowerCase())
    else url.searchParams.delete('person')
    url.hash = ''
    history.replaceState(null, '', url)
    setPerson(p)
    setActiveSlug(weeksFor(p)[0]?.slug)
    window.scrollTo(0, 0)
  }

  function jumpTo(id, slug) {
    history.replaceState(null, '', `#${id}`)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActiveSlug(slug)
  }

  if (entries.length === 0) {
    return (
      <div className="empty-state">
        <h1>Design Log</h1>
        <p>
          No entries yet. Add a <code>week1.md</code> file to{' '}
          <code>src/content/</code> to get started.
        </p>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <span className="brand">Design Log</span>
          <span className="brand-sub">Mechatronics 2027 · Group 3 Capstone</span>
        </div>
      </header>

      <div className="intro">
        <p>{PROJECT_SUMMARY}</p>
        <div className="people" role="group" aria-label="Show entries by person">
          {[null, ...PEOPLE].map((p) => (
            <button
              key={p ?? 'all'}
              className={p === person ? 'person active' : 'person'}
              aria-pressed={p === person}
              onClick={() => selectPerson(p)}
            >
              {p ?? 'Everyone'} <span className="person-count">{countFor(p)}</span>
            </button>
          ))}
        </div>
        {person && (
          <p className="people-note" aria-live="polite">
            Showing {person}’s {countFor(person)} entries, including {groupCount} full group entries.
          </p>
        )}
      </div>

      <div className="layout">
        <nav className="sidebar">
          <ul>
            {weeks.map((e) => (
              <li key={e.slug}>
                <button
                  className={e.slug === activeSlug ? 'nav-item active' : 'nav-item'}
                  onClick={() => jumpTo(e.slug, e.slug)}
                >
                  {e.title}
                </button>
                {person && e.slug === activeSlug && (
                  <div className="nav-entries">
                    {e.logs.map((l) => (
                      <button key={l.id} className="nav-entry" onClick={() => jumpTo(l.id, e.slug)}>
                        {l.heading}
                      </button>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <main className="content" ref={contentRef}>
          {weeks.map((e) => (
            <article className="entry-card" id={e.slug} key={e.slug}>
              <div className="entry-header">
                <h1>{e.title}</h1>
                {(e.date || e.members.length > 0) && (
                  <div className="entry-meta">
                    {e.date && <span className="meta-date">{e.date}</span>}
                    {e.members.map((m) => {
                      const p = PEOPLE.find((name) => m.startsWith(name))
                      return p ? (
                        <button className="meta-pill" key={m} onClick={() => selectPerson(p)}>
                          {m}
                        </button>
                      ) : (
                        <span className="meta-pill" key={m}>
                          {m}
                        </span>
                      )
                    })}
                  </div>
                )}
              </div>
              <div className="markdown-body">
                {e.preamble && (
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{e.preamble}</ReactMarkdown>
                )}
                {e.logs.map((l) => (
                  <section className="log-entry" id={l.id} key={l.id}>
                    {l.isGroup && <span className="group-tag">Full group</span>}
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{l.markdown}</ReactMarkdown>
                  </section>
                ))}
              </div>
            </article>
          ))}
        </main>
      </div>
    </div>
  )
}
