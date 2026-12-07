import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Freelance Software Development | Ayush Sawant',
  description: 'I build websites, mobile apps, dashboards and custom business software. Explore my projects and service packages, and request a personalized quote.',
  alternates: { canonical: 'https://ayushsawant.dev/freelance' },
  openGraph: { title: 'Freelance Software Development | Ayush Sawant', description: 'Websites and business software, from idea to launch.', url: 'https://ayushsawant.dev/freelance', type: 'website' }
}
export default function FreelanceLayout({ children }: { children: React.ReactNode }) {
  return children
}
