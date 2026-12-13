import type { Metadata } from 'next'
import { JetBrains_Mono, Inter, Caveat } from 'next/font/google'
import '@fontsource-variable/doto'
import BottomDock from '@/components/BottomDock'
import SiteHeader from '@/components/SiteHeader'
import './globals.css'

// Primary monospace font
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

// Body text font
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

// Handwriting for the social links annotation.
const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-script',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ayush Sawant',
  description:
    'Ayush Sawant builds web and mobile applications and works with generative AI and distributed systems.',
  keywords: ['Ayush Sawant', 'Full Stack Developer', 'React', 'Next.js', 'TypeScript', 'Node.js', 'Socket.IO', 'Kafka', 'Redis', 'Portfolio'],
  authors: [{ name: 'Ayush Sawant' }],
  openGraph: {
    title: 'Ayush Sawant',
    description: 'Full-stack web and mobile development, generative AI, and distributed systems.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jetbrainsMono.variable} ${inter.variable} ${caveat.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const stored = localStorage.getItem('theme');
                if (stored === 'light') {
                  document.documentElement.classList.add('light');
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="font-mono antialiased overflow-x-hidden">
        <SiteHeader />
        <main>{children}</main>
        <BottomDock />
      </body>
    </html>
  )
}
