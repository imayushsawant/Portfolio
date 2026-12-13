'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { portfolioLinks } from './PortfolioLinks'
import Resume from './Resume'

const externalLinks = [portfolioLinks.github, portfolioLinks.linkedin, portfolioLinks.x, portfolioLinks.blog]
const { Icon: ResumeIcon } = portfolioLinks.resume
const { Icon: FreelanceIcon } = portfolioLinks.freelance
const iconClass = 'dock-icon !h-10 !w-10 !rounded-lg border border-[var(--border)] bg-[var(--bg-card)] aria-expanded:border-[var(--accent)] aria-expanded:text-[var(--accent)]'

export default function ProfileLinks() {
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    function syncResumeHash() {
      setExpanded(window.location.hash === '#resume')
    }

    syncResumeHash()
    window.addEventListener('hashchange', syncResumeHash)
    return () => window.removeEventListener('hashchange', syncResumeHash)
  }, [])

  function toggleResume() {
    if (expanded && window.location.hash === '#resume') {
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)
    }

    setExpanded(!expanded)
  }

  return (
    <div id="resume" className="scroll-mt-6 pt-2">
      <nav aria-label="Profile links" className="flex flex-wrap gap-2">
        {externalLinks.map(({ label, href, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={iconClass}>
            <Icon size={18} aria-hidden="true" />
            <span className="dock-tooltip z-10" aria-hidden="true">{label}</span>
          </a>
        ))}
        <button
          type="button"
          className={iconClass}
          aria-label={portfolioLinks.resume.label}
          aria-expanded={expanded}
          aria-controls="resume-preview"
          onClick={toggleResume}
        >
          <ResumeIcon size={18} aria-hidden="true" />
          <span className="dock-tooltip z-10" aria-hidden="true">{portfolioLinks.resume.label}</span>
        </button>
        <Link href={portfolioLinks.freelance.href} aria-label={portfolioLinks.freelance.label} className={iconClass}>
          <FreelanceIcon size={18} aria-hidden="true" />
          <span className="dock-tooltip z-10" aria-hidden="true">{portfolioLinks.freelance.label}</span>
        </Link>
      </nav>
      <div id="resume-preview" hidden={!expanded}>
        {expanded && <Resume />}
      </div>
    </div>
  )
}
