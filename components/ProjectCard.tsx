'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Maximize2 } from 'lucide-react'
import type { Project } from '@/lib/projects'

export default function ProjectCard({ project, detailed }: { project: Project; detailed: boolean }) {
  const [selected, setSelected] = useState(0)
  const [failedImages, setFailedImages] = useState<string[]>([])
  const slides = project.screenshots
  const slide = slides[selected]

  function step(by: number) {
    setSelected(index => (index + by + slides.length) % slides.length)
  }

  return (
    <article className="project-entry" id={project.id} aria-labelledby={project.id + '-title'}>
      <div className="project-copy">
        <div className="project-name">
          <Image src={project.logo} width={34} height={34} alt="" />
          <h3 id={project.id + '-title'}>{project.title}</h3>
        </div>
        {detailed && <small className="project-date">{project.date}</small>}
        <p>{project.summary}</p>
        {project.metric && <p className="project-metric">{project.metric}</p>}
        <ul className="tags" aria-label="Technology stack">{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
        <div className="project-links">
          <a href={project.github} target="_blank" rel="noreferrer"><Github size={15} /> Source</a>
          <a href={project.demo || project.npm} target="_blank" rel="noreferrer">{project.demo ? 'Live site' : 'npm'} <ArrowUpRight size={14} /></a>
        </div>
      </div>
      <figure className="project-gallery" aria-label={project.title + ' screenshots'}>
        <a className="slide-image" href={slide.src} target="_blank" rel="noreferrer" aria-label={'Enlarge ' + slide.title}>
          {failedImages.includes(slide.src) ? (
            <p className="slide-fallback">Open {slide.title.toLowerCase()}</p>
          ) : (
            <Image key={slide.src} src={slide.src} unoptimized fill alt={slide.title + ' in ' + project.title}
              loading={selected === 0 ? 'lazy' : 'eager'}
              onError={() => setFailedImages(images => [...images, slide.src])} />
          )}
          <span aria-hidden="true"><Maximize2 size={14} /></span>
        </a>
        <figcaption>
          <span aria-live="polite">{slide.title}</span>
          <div>
            <button type="button" aria-label={'Previous ' + project.title + ' screenshot'} onClick={() => step(-1)}><ChevronLeft size={17} /></button>
            <button type="button" aria-label={'Next ' + project.title + ' screenshot'} onClick={() => step(1)}><ChevronRight size={17} /></button>
          </div>
        </figcaption>
        {detailed && <p>{slide.caption}</p>}
      </figure>
      {detailed && <ul className="project-details">{project.description.map(detail => <li key={detail}>{detail}</li>)}</ul>}
    </article>
  )
}
