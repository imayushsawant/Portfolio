import Image from 'next/image'
import { Code2, Mail, MapPin } from 'lucide-react'
import { portfolioLinks } from './PortfolioLinks'

const socials = [portfolioLinks.x, portfolioLinks.github, portfolioLinks.linkedin]

export default function ProfileCard() {
  return (
    <header className="profile-panel">
      <div className="identity">
        <svg className="identity-drawing" viewBox="0 0 800 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <pattern id="hero-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M0 0v6" stroke="currentColor" strokeOpacity=".42" />
            </pattern>
          </defs>
          <g fill="none" stroke="currentColor">
            <path d="M7 226 464-2M199 260 717 1M256 0 777 260M534 0 800 134" opacity=".4" strokeDasharray="4 5" />
            <path d="m375 105 159-80 247 123-160 80Z" />
            <path d="M375 105v20l246 123v-20m0 20 160-80v-20M434 105l100-50 187 93-100 50Z" />
            <path d="m456 105 78-39 164 82-77 39Z" opacity=".55" />
            <path d="m375 105 159-80 247 123-160 80Zm59 0 100-50 187 93-100 50Z" fill="url(#hero-hatch)" fillRule="evenodd" />
            <path d="M618 35v38m-19-19h38M788 220v22m-11-11h22M315 137v20m-10-10h20" />
          </g>
        </svg>
        <div className="portrait-frame">
          <Image priority src="/avatar.jpeg" alt="Ayush Sawant" width={118} height={118} />
        </div>
        <div className="identity-name">
          <h1>Ayush Sawant</h1>
          <p><a href={portfolioLinks.github.href}>@imayushsawant</a></p>
        </div>
      </div>
      <div className="drawing-hatch" aria-hidden="true" />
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
