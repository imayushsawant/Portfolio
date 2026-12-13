'use client'

import { useId, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ChevronDown, Maximize2 } from 'lucide-react'

type ProjectScreenshot = {
  src: string
  title: string
  caption: string
}

type Project = {
  title: string
  date: string
  logo: string
  description: string[]
  tech: string[]
  github?: string
  demo?: string
  npm?: string
  screenshots?: ProjectScreenshot[]
}

function ProjectScreenshots({ title, screenshots }: { title: string; screenshots: ProjectScreenshot[] }) {
  const [selected, setSelected] = useState(0)
  const screenshot = screenshots[selected]

  return (
    <div className="project-showcase">
      <div className="project-showcase-controls">
        <div className="project-showcase-steps" role="group" aria-label={`${title} screenshots`}>
          {screenshots.map((item, index) => (
            <button
              key={item.src}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {item.title}
            </button>
          ))}
        </div>
        <p aria-live="polite">{screenshot.caption}</p>
      </div>
      <a
        className="project-showcase-image"
        href={screenshot.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title}: ${screenshot.title} at full size (new tab)`}
      >
        <Image
          src={screenshot.src}
          alt={`${title}: ${screenshot.title}`}
          fill
          sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 920px) 65vw, 560px"
        />
        <span className="project-showcase-zoom" aria-hidden="true"><Maximize2 size={16} /></span>
      </a>
    </div>
  )
}

export default function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()

  return (
    <article className="project-item">
      <div className="project-header">
        <h3 className="project-info">
          <button
            type="button"
            className="project-toggle"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-controls={detailsId}
          >
            <span
            className={`project-logo ${
              project.title === 'Axon' ? 'p-0 overflow-hidden bg-black border-neutral-800' : ''
            }`}
            aria-hidden="true"
            >
            {project.logo.startsWith('/') ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.logo}
                alt=""
                className={
                  project.title === 'Axon'
                    ? 'w-full h-full object-cover rounded-[inherit]'
                    : 'w-8 h-8 object-contain'
                }
              />
            ) : (
              <span>{project.logo}</span>
            )}
            </span>
            <span>
              <span className="project-title">{project.title}</span>
              <span className="project-date">{project.date}</span>
            </span>
            <ChevronDown className="project-chevron" size={16} aria-hidden="true" />
          </button>
        </h3>

        {/* Action Icons */}
        <div className="project-actions">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action-btn"
              aria-label={`${project.title} GitHub`}
            >
              <Github size={18} />
            </a>
          )}
          {project.npm && (
            <a
              href={project.npm}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action-btn hover:text-[#CB3837]"
              aria-label={`${project.title} on npm`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z" />
              </svg>
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action-btn"
              aria-label={`${project.title} Live Demo`}
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      {/* Expandable Body */}
      <div id={detailsId}>
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              className="project-body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <div className="project-body-inner">
                <ul>
                  {project.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {project.screenshots && <ProjectScreenshots title={project.title} screenshots={project.screenshots} />}
    </article>
  )
}
