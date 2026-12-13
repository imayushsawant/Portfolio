'use client'

import { motion } from 'framer-motion'
import { Home, Download } from 'lucide-react'
import { portfolioLinks } from './PortfolioLinks'

type DockItem = {
  label: string
  href: string
  icon: React.ReactNode
  download?: boolean
  onClick?: () => void
}

const DOCK_ITEMS: DockItem[] = [
  {
    label: 'Home',
    href: '/',
    icon: <Home size={20} />,
  },
  ...[
    portfolioLinks.freelance,
    portfolioLinks.resume,
    portfolioLinks.blog,
    portfolioLinks.github,
    portfolioLinks.linkedin,
    portfolioLinks.x,
  ].map(({ label, href, Icon }) => ({ label, href, icon: <Icon size={20} /> })),
  {
    label: 'Download CV',
    href: '/resume.pdf',
    icon: <Download size={20} />,
    download: true,
  },
]

export default function BottomDock() {
  return (
    <motion.div
      className="bottom-dock"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.9 }}
    >
      <div className="dock-inner max-w-[calc(100vw-12px)] !gap-1 !px-2 sm:!gap-2 sm:!px-5">
        {DOCK_ITEMS.map((item) => {
          const isExternal = item.href.startsWith('http') || item.href.startsWith('mailto:')
          const props: Record<string, unknown> = {
            className: 'dock-icon !w-[min(9.5vw,36px)] sm:!w-[42px]',
            'aria-label': item.label,
          }

          if (item.onClick) {
            return (
              <button
                key={item.label}
                {...props}
                onClick={item.onClick}
              >
                <span className="dock-tooltip">{item.label}</span>
                {item.icon}
              </button>
            )
          }

          return (
            <a
              key={item.label}
              href={item.href}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              {...(item.download ? { download: true } : {})}
              {...props}
            >
              <span className="dock-tooltip">{item.label}</span>
              {item.icon}
            </a>
          )
        })}
      </div>
    </motion.div>
  )
}
