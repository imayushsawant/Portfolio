'use client'

import { motion } from 'framer-motion'
import { Home, Download, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { portfolioLinks } from './PortfolioLinks'

const FOOTER_LINKS: { label: string; href: string; icon: ReactNode; download?: boolean }[] = [
  { label: 'Home', href: '/', icon: <Home size={20} /> },
  ...[
    portfolioLinks.freelance,
    portfolioLinks.resume,
    portfolioLinks.blog,
    portfolioLinks.github,
    portfolioLinks.linkedin,
    { ...portfolioLinks.x, label: 'X (Twitter)' },
  ].map(({ label, href, Icon }) => ({ label, href, icon: <Icon size={20} /> })),
  { label: 'Download CV', href: '/resume.pdf', icon: <Download size={20} />, download: true },
]

export default function FooterLinks() {
  return (
    <motion.section 
      className="pt-8 pb-12"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="section-heading font-doto">Explore</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6">
        {FOOTER_LINKS.map((link, i) => {
          const isExternal = link.href.startsWith('http')
          
          const CardContent = () => (
            <>
              <div className="flex justify-between items-start mb-4 text-[var(--text-dim)] group-hover:text-[var(--text)] transition-colors">
                {link.icon}
                {isExternal && <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100 transition-opacity" />}
              </div>
              <span className="font-mono text-sm font-medium text-[var(--text)]">{link.label}</span>
            </>
          )

          const wrapperClass = "group block p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-hover)] hover:border-[var(--border-hover)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"

          return (
            <a
              key={link.label}
              href={link.href}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              {...(link.download ? { download: true } : {})}
              className={wrapperClass}
            >
              <CardContent />
            </a>
          )
        })}
      </div>
    </motion.section>
  )
}
