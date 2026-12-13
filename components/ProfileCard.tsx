import Image from 'next/image'
import { Code2, Mail, MapPin } from 'lucide-react'
import { portfolioLinks } from './PortfolioLinks'

const socials = [portfolioLinks.x, portfolioLinks.github, portfolioLinks.linkedin]

export default function ProfileCard() {
  return (
    <header className="profile-panel">
      <div className="identity">
        <Image className="profile-portrait" priority src="/avatar.jpeg" alt="Ayush Sawant" width={118} height={118} />
        <div className="identity-name">
          <h1>Ayush Sawant</h1>
          <p><a href={portfolioLinks.github.href}>@imayushsawant</a></p>
        </div>
      </div>
      <div className="profile-contacts">
        <ul aria-label="Contact details">
          <li><span><Code2 size={15} /></span> Software engineer</li>
          <li><span><MapPin size={15} /></span> India</li>
          <li><span><Mail size={15} /></span> <a href="mailto:ayushvsawant@gmail.com">ayushvsawant@gmail.com</a></li>
        </ul>
      </div>
      <div className="profile-socials">
        <span className="follow-note">
          Follow me
          <svg width="30" height="23" viewBox="0 0 30 23" fill="none" aria-hidden="true">
            <path d="M2 2c2 9 10 15 24 16m-6-5 6 5-7 3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <ul aria-label="Social links">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}><a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}><Icon size={17} /></a></li>
          ))}
        </ul>
      </div>
    </header>
  )
}
