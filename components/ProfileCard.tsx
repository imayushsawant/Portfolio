import Image from 'next/image'
import { ArrowDownRight, MapPin } from 'lucide-react'
import { featuredProjects } from '@/lib/projects'
import LocalGreeting from './LocalGreeting'

export default function ProfileCard() {
  return (
    <header className="profile-panel">
      <div className="identity">
        <div>
          <p className="greeting"><span aria-hidden="true" /><LocalGreeting /></p>
          <h1>Ayush Sawant</h1>
          <p className="profile-meta"><a href="https://github.com/imayushsawant">@imayushsawant</a><span><MapPin size={13} /> India</span></p>
        </div>
        <div className="portrait-frame">
          <Image priority src="/avatar.jpeg" alt="Ayush Sawant" width={118} height={118} />
        </div>
      </div>
      <div className="intro">
        <p>I’m Ayush Sawant. I build web and mobile applications, from the interface to the services behind it.</p>
        <p>My work spans full-stack development, generative AI, and distributed systems.</p>
      </div>
      <nav className="project-index" aria-label="Jump to a featured project">
        {featuredProjects.map(project => <a key={project.id} href={'#' + project.id}>{project.title}<ArrowDownRight size={14} aria-hidden /></a>)}
      </nav>
    </header>
  )
}
