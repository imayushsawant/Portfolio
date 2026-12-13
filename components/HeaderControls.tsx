'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Contrast, Github, Search, X } from 'lucide-react'

type Entry = { title: string; href: string; keywords?: string }
type Section = { name: string; entries: Entry[] }

export default function HeaderControls({ sections }: { sections: Section[] }) {
  const [light, setLight] = useState(false)
  const [query, setQuery] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  function openSearch() {
    if (dialog.current?.open) return
    setQuery('')
    dialog.current?.showModal()
    input.current?.focus()
  }

  function toggleTheme() {
    const next = !document.documentElement.classList.contains('light')
    document.documentElement.classList.toggle('light', next)
    document.documentElement.classList.toggle('dark', !next)
    setLight(next)
    try { localStorage.setItem('theme', next ? 'light' : 'dark') } catch { /* Apply the theme for this visit. */ }
  }

  useEffect(() => {
    setLight(document.documentElement.classList.contains('light'))
    function onShortcut(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.repeat) return
      const key = event.key.toLowerCase()
      if ((event.ctrlKey || event.metaKey) && !event.altKey && key === 'k') {
        event.preventDefault()
        openSearch()
        return
      }
      if (event.ctrlKey || event.metaKey || event.altKey || dialog.current?.open) return
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest('input, textarea, select'))) return
      if (key === 'd') toggleTheme()
      if (key === '/') { event.preventDefault(); openSearch() }
    }
    window.addEventListener('keydown', onShortcut)
    return () => window.removeEventListener('keydown', onShortcut)
  }, [])

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  const visible = sections.map(section => ({
    ...section,
    entries: section.entries.filter(entry => {
      const text = (entry.title + ' ' + (entry.keywords ?? '')).toLowerCase()
      return terms.every(term => text.includes(term))
    }),
  })).filter(section => section.entries.length)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="header-mark" aria-label="Ayush Sawant home"><span aria-hidden="true" /></Link>
        <div className="header-tools">
          <button ref={trigger} type="button" onClick={openSearch} aria-label="Search portfolio" aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K /">
            <Search size={17} /> <span className="search-label">Search</span> <kbd>Ctrl / ⌘ K</kbd>
          </button>
          <a href="https://github.com/imayushsawant/Portfolio" target="_blank" rel="noreferrer" aria-label="Portfolio source on GitHub" title="Portfolio source on GitHub">
            <Github size={18} />
          </a>
          <button type="button" onClick={toggleTheme} aria-keyshortcuts="D" aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} title={light ? 'Dark mode (D)' : 'Light mode (D)'}>
            <Contrast size={18} />
          </button>
        </div>
      </div>
      <dialog ref={dialog} className="portfolio-search" aria-label="Search portfolio" onClose={() => trigger.current?.focus()} onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }} onKeyDown={event => {
        if (event.key === 'Escape') {
          event.preventDefault()
          dialog.current?.close()
          return
        }
        if (!['ArrowDown', 'ArrowUp', 'Enter'].includes(event.key)) return
        const links = Array.from(event.currentTarget.querySelectorAll('a'))
        const current = links.findIndex(link => link === document.activeElement)
        if (event.key === 'Enter') {
          if (document.activeElement === input.current && links[0]) { event.preventDefault(); links[0].click() }
          return
        }
        event.preventDefault()
        if (event.key === 'ArrowUp' && current <= 0) { input.current?.focus(); return }
        links[current + (event.key === 'ArrowDown' ? 1 : -1)]?.focus()
      }}>
        <div className="search-content">
          <div className="search-field">
            <Search size={18} aria-hidden="true" />
            <input ref={input} type="search" aria-label="Search pages, projects and posts" placeholder="Search pages, projects and posts…" value={query} onChange={event => setQuery(event.target.value)} />
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close search"><X size={19} /></button>
          </div>
          <div className="search-results">
            {visible.length === 0 && <p role="status">No results.</p>}
            {visible.map(section => (
              <section key={section.name}>
                <h2>{section.name}</h2>
                <ul>
                  {section.entries.map(entry => (
                    <li key={entry.title}><Link href={entry.href} onClick={() => dialog.current?.close()}>{entry.title}<ArrowUpRight size={14} aria-hidden="true" /></Link></li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </dialog>
    </header>
  )
}
