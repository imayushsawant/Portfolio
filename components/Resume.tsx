'use client'

import dynamic from 'next/dynamic'
import { ArrowUpRight, Download } from 'lucide-react'

const PDF_URL = '/resume.pdf'
const ResumeDocument = dynamic(() => import('./ResumeDocument'), {
  ssr: false,
  loading: () => <p className="p-4 text-sm" role="status">Loading résumé…</p>,
})

export default function Resume() {
  const actionClass = 'inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2 text-sm hover:bg-[var(--bg-hover)]'

  return (
    <section aria-labelledby="resume-heading" className="mt-4 max-w-[720px] rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-3 sm:p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 id="resume-heading" className="font-doto text-2xl">Résumé</h2>
        <div className="flex flex-wrap gap-2">
          <a href={PDF_URL} target="_blank" rel="noopener noreferrer" className={actionClass}>
            Open PDF <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href={PDF_URL} download className={actionClass}>
            Download PDF <Download size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <ResumeDocument url={PDF_URL} />
    </section>
  )
}
