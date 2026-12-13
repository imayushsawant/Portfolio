import { BookOpen, BriefcaseBusiness, FileText, Github, Linkedin } from 'lucide-react'

function XIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export const portfolioLinks = {
  github: { label: 'GitHub', href: 'https://github.com/imayushsawant', Icon: Github },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sawant-ayush/', Icon: Linkedin },
  x: { label: 'X', href: 'https://x.com/AyushSawant13', Icon: XIcon },
  blog: { label: 'Blog', href: 'https://blog.ayushsawant.dev', Icon: BookOpen },
  resume: { label: 'Resume', href: '/#resume', Icon: FileText },
  freelance: { label: 'Freelance', href: '/freelance', Icon: BriefcaseBusiness },
}
