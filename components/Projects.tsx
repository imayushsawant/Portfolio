import Link from 'next/link'
import { featuredProjects, projects } from '@/lib/projects'
import ProjectCard from './ProjectCard'

export default function Projects({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        {detailed ? <h1>Projects</h1> : <h2>Featured projects</h2>}
        {!detailed && <Link className="text-link" href="/projects">All projects <span aria-hidden>→</span></Link>}
      </div>
      {(detailed ? projects : featuredProjects).map(project => <ProjectCard key={project.id} project={project} detailed={detailed} />)}
    </section>
  )
}
