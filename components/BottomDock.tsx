'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { FolderOpen, Home, Moon, Sun } from 'lucide-react'
import { portfolioLinks as links } from './PortfolioLinks'

const pages = [
  { href: '/', label: 'Home', Icon: Home },
  { href: '/projects', label: 'Projects', Icon: FolderOpen },
  links.blog,
  links.resume,
]

export default function BottomDock() {
  const pathname = usePathname()
  const router = useRouter()
  const [light, setLight] = useState(false)
  useEffect(() => setLight(document.documentElement.classList.contains('light')), [])

  useEffect(() => {
    if (pathname !== '/') return
    function followResumeBookmark() {
      if (window.location.hash === '#resume') router.replace('/resume')
    }
    followResumeBookmark()
    window.addEventListener('hashchange', followResumeBookmark)
    return () => window.removeEventListener('hashchange', followResumeBookmark)
  }, [pathname, router])

  function changeTheme() {
    const next = !light
    setLight(next)
    document.documentElement.classList.toggle('light', next)
    document.documentElement.classList.toggle('dark', !next)
    localStorage.setItem('theme', next ? 'light' : 'dark')
  }

  return (
    <nav className="bottom-dock" aria-label="Main navigation">
      <div className="dock-inner">
        {pages.map(({ label, href, Icon }) => (
          <Link className="dock-icon" key={href} href={href} aria-label={label} aria-current={pathname === href ? 'page' : undefined}>
            <Icon size={19} /><span className="dock-tooltip">{label}</span>
          </Link>
        ))}
        <span aria-hidden className="dock-divider" />
        {[links.freelance, links.github, links.linkedin, links.x].map(({ label, href, Icon }) => (
          <a className="dock-icon" key={href} href={href} aria-label={label} aria-current={pathname === href ? 'page' : undefined} {...(href.startsWith('https:') ? { target: '_blank', rel: 'noreferrer' } : {})}>
            <Icon size={18} /><span className="dock-tooltip">{label}</span>
          </a>
        ))}
        <button className="dock-icon" onClick={changeTheme} aria-label={'Switch to ' + (light ? 'dark' : 'light') + ' theme'}>
          {light ? <Moon size={18} /> : <Sun size={18} />}<span className="dock-tooltip">{light ? 'Dark theme' : 'Light theme'}</span>
        </button>
      </div>
    </nav>
  )
}
