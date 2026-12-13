'use client'

import { useEffect, useRef, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

export default function ResumeDocument({ url }: { url: string }) {
  const container = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [pageCount, setPageCount] = useState(0)

  useEffect(() => {
    const element = container.current
    if (!element) return

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.floor(entry.contentRect.width))
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const loading = <p className="p-4 text-sm" role="status">Loading résumé…</p>
  const error = <p className="p-4 text-sm" role="status">The preview is unavailable. Use Open PDF or Download PDF above.</p>

  return (
    <div ref={container} className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-card)]">
      <Document
        file={url}
        onLoadSuccess={({ numPages }) => setPageCount(numPages)}
        loading={loading}
        error={error}
        className="space-y-2"
      >
        {width > 0 && Array.from({ length: pageCount }, (_, index) => (
          <Page key={index + 1} pageNumber={index + 1} width={width} loading={loading} error={error} />
        ))}
      </Document>
    </div>
  )
}
