'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'

const PDF_URL = '/resume.pdf'
const ResumeDocument = dynamic(() => import('./ResumeDocument'), {
  ssr: false,
  loading: () => <p className="p-4 text-sm" role="status">Loading résumé…</p>,
})

export default function Resume() {
  const section = useRef<HTMLElement>(null)
  const [showPreview, setShowPreview] = useState(false)
  const actionClass = 'inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2 text-sm hover:bg-[var(--bg-hover)]'

  useEffect(() => {
    const element = section.current
    if (!element) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return

      setShowPreview(true)
      observer.disconnect()
    }, { rootMargin: '400px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={section} id="resume" aria-labelledby="resume-heading" className="scroll-mt-4 pt-4">
      <h2 id="resume-heading" className="section-heading font-doto">Résumé</h2>
      <div className="mb-4 flex flex-wrap gap-2">
        <a href={PDF_URL} target="_blank" rel="noopener noreferrer" className={actionClass}>
          Open PDF <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a href={PDF_URL} download className={actionClass}>
          Download PDF <Download size={16} aria-hidden="true" />
        </a>
      </div>
      {showPreview && <ResumeDocument url={PDF_URL} />}
    </section>
  )
}
