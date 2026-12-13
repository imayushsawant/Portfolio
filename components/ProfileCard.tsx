import Image from 'next/image'
import { Clock3, Code2, Mail, MapPin, Phone } from 'lucide-react'
import { portfolioLinks } from './PortfolioLinks'
import IndiaTime from './IndiaTime'

const socials = [portfolioLinks.x, portfolioLinks.github, portfolioLinks.linkedin]

export default function ProfileCard() {
  return (
    <header className="profile-panel">
      <div className="profile-spacer" aria-hidden="true" />
      <div className="identity">
        <div className="profile-portrait-cell">
          <Image className="profile-portrait" priority src="/avatar.jpeg" alt="Ayush Sawant" width={118} height={118} />
        </div>
        <div className="identity-name">
          <h1>Ayush Sawant</h1>
          <p className="identity-title">Software Engineer</p>
        </div>
      </div>
      <div className="profile-separator" aria-hidden="true" />
      <section className="profile-contacts" aria-labelledby="profile-overview">
        <h2 className="sr-only" id="profile-overview">Overview</h2>
        <ul>
          <li><span className="profile-detail-icon"><Code2 size={15} aria-hidden="true" /></span><span>Software Engineer <a href={portfolioLinks.github.href}>@imayushsawant</a></span></li>
          <li><span className="profile-detail-icon"><MapPin size={15} aria-hidden="true" /></span> India</li>
          <li><span className="profile-detail-icon"><Mail size={15} aria-hidden="true" /></span> <a href="mailto:ayushvsawant@gmail.com">ayushvsawant@gmail.com</a></li>
        </ul>
        <ul>
          <li><span className="profile-detail-icon"><Clock3 size={15} aria-hidden="true" /></span> <IndiaTime /></li>
          <li><span className="profile-detail-icon"><Phone size={15} aria-hidden="true" /></span> <a href="tel:+918767903969">+91 8767903969</a></li>
        </ul>
      </section>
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
