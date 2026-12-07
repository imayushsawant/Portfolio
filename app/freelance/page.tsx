'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ChevronDown, Download, Mail, Phone } from 'lucide-react'
import TopBar from '@/components/TopBar'
import BottomDock from '@/components/BottomDock'
import FooterLinks from '@/components/FooterLinks'
import ContactForm from '@/components/ContactForm'
import CurrencyToggle, { useFreelanceCurrency } from '@/components/FreelanceCurrency'
import { projects, services } from './data'
import type { ProjectScreenshot } from './data'

const button = 'inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-hover)] px-4 py-3 text-sm font-medium transition-colors hover:bg-[var(--bg-hover)]'
const card = 'rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 sm:p-6'
const copy = 'font-sans text-sm sm:text-base leading-relaxed text-[var(--text-dim)]'
const packageNames = services.map(service => service.name)

function Screenshot({ folder, image: [filename, caption], title }: { folder: string; image: ProjectScreenshot; title: string }) {
  const [failed, setFailed] = useState(false)
  const src = `/${folder}/${filename}`
  const description = `${title} ${caption}`
  return (
    <figure className="min-w-0">
      {failed ? <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5 text-xs text-[var(--text-dim)]">Preview unavailable</div> :
        <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${description}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={description} loading="lazy" decoding="async" onError={() => setFailed(true)} className="block w-full max-h-[480px] object-contain rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]" />
        </a>}
      <figcaption className="mt-2 text-xs text-[var(--text-dim)]">{caption}</figcaption>
    </figure>
  )
}

export default function FreelancePage() {
  const { currency } = useFreelanceCurrency()
  return (
    <>
      <TopBar />
      <div className="page-container">
        <section className="py-14 sm:py-20 border-b border-[var(--border)]">
          <p className="text-xs uppercase tracking-widest text-[var(--accent)] mb-5">Independent software development</p>
          <h1 className="font-doto text-4xl sm:text-6xl font-semibold leading-tight tracking-tight">Websites and business software.</h1>
          <p className="bio-text mt-6 max-w-2xl">I build websites that help customers find you online and software that gives your team better tools to manage everyday work. From your first idea to launch.</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#contact" className={button + ' bg-[var(--text)] text-[var(--bg)] hover:opacity-90 hover:!bg-[var(--text)]'}>Discuss your project <ArrowUpRight size={17}/></a>
            <a href="/freelance-assets/portfolio.pdf" download className={button}><Download size={17}/> Download portfolio</a>
          </div>
        </section>
        <section id="work" className="scroll-mt-6">
          <h2 className="section-heading font-doto">Selected projects</h2>
          <p className={copy + ' mb-6'}>Explore the products I have built and see what similar solutions could do for your business.</p>
          <div className="space-y-5">
            {projects.map((project, i) => (
              <article key={project.folder} className={card}>
                <p className="text-xs text-[var(--accent)] uppercase tracking-wide mb-2">0{i + 1} / {project.category}</p>
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <h3 className="text-xl font-semibold">{project.name}</h3>
                  {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:underline">Visit website <ArrowUpRight size={14}/></a>}
                </div>
                <p className={copy + ' mt-3'}>{project.description}</p>
                <div className="flex flex-wrap gap-2 my-4">{project.tags.map(tag => <span key={tag} className="tech-tag">{tag}</span>)}</div>
                {project.proof && <p className="text-xs text-[var(--accent)] mb-4">{project.proof}</p>}
                <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-3 items-start">
                  {project.images.slice(0,2).map(img => <Screenshot key={img[0]} folder={project.folder} image={img} title={project.name}/>)}
                </div>
                <details className="group mt-5 border-t border-[var(--border)] pt-4">
                  <summary className="cursor-pointer flex items-center justify-between gap-2 text-sm font-medium list-none">Explore screenshots and features <ChevronDown size={18} className="group-open:rotate-180 transition-transform"/></summary>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                    {project.images.slice(2).map(img => <Screenshot key={img[0]} folder={project.folder} image={img} title={project.name}/>)}
                  </div>
                  <ul className={copy + ' list-disc pl-5 mt-5 space-y-2'}>{project.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
                  <p className={copy + ' mt-4'}>{project.application}</p>
                </details>
              </article>
            ))}
          </div>
        </section>
        <section id="services" className="scroll-mt-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="section-heading font-doto">Services & pricing</h2>
            <div className="mb-6"><CurrencyToggle/></div>
          </div>
          <p className={copy + ' mb-6'}>Choose a starting package or tell me what you need. All prices and quotes are negotiable.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {services.map(service => (
              <article key={service.name} className={card + ' flex flex-col'}>
                <h3 className="font-semibold text-lg">{service.name}</h3>
                <p className="text-[var(--accent)] text-2xl font-semibold mt-3">{service.usd ? (currency === 'USD' ? service.usd : service.inr) : 'Contact for quote'}</p>
                {service.usd && <p className="text-xs text-[var(--text-dim)] mt-1">Starting price</p>}
                <p className={copy + ' mt-4'}>{service.description}</p>
                <ul className={copy + ' list-disc pl-5 mt-3 mb-6 space-y-2'}>{service.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                <dl className="mt-auto grid gap-2 text-xs border-t border-[var(--border)] pt-4">
                  {Object.entries({'Estimated duration':service.duration,'Client reviews':service.reviews,'Revision rounds':service.revisions}).map(([label,value]) => <div key={label} className="flex justify-between gap-2"><dt className="text-[var(--text-dim)]">{label}</dt><dd className="text-right">{value}</dd></div>)}
                </dl>
                <a href="#contact" className={button + ' mt-5'}>Request a quote <ArrowUpRight size={15}/></a>
              </article>
            ))}
          </div>
          <p className={copy + ' mt-5'}>I agree on scope, cost and delivery dates with you before work begins. Hosting, domains and third-party service fees are not included.</p>
        </section>
        <section>
          <h2 className="section-heading font-doto">From idea to launch</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              ['Discover','I discuss your goals and what your users need.'],
              ['Define','We agree on scope, cost and delivery dates.'],
              ['Build','I build and test the product, with reviews along the way.'],
              ['Launch','I launch your product, hand it over and agree on support.']
            ].map(([title, description], i) => <div key={title} className={card}><span className="text-xs text-[var(--accent)]">0{i+1}</span><h3 className="font-semibold mt-2">{title}</h3><p className={copy + ' mt-2'}>{description}</p></div>)}
          </div>
        </section>
        <section>
          <h2 className="section-heading font-doto">Common questions</h2>
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {[
              ['Are prices fixed?','No. These are negotiable starting prices. I provide a personalized quote after we agree on the scope.'],
              ['Can I request a website and an app together?','Yes. I can scope a custom software solution with a shared backend, accounts and data.'],
              ['How long will my project take?','The package estimates are a starting point. I agree on a delivery schedule based on requirements and asset availability before work begins.'],
              ['How do revisions work?','Each package includes the listed review checkpoints and revision rounds. Additional work is agreed separately.'],
              ['Are hosting and domain charges included?','No. Hosting, domains and third-party service fees are separate. Handover and support arrangements are agreed before work begins.']
            ].map(([question, answer]) => <details key={question} className="group py-4"><summary className="flex justify-between items-center gap-3 cursor-pointer list-none text-sm font-medium">{question}<ChevronDown size={16} className="shrink-0 group-open:rotate-180"/></summary><p className={copy + ' mt-3'}>{answer}</p></details>)}
          </div>
        </section>
        <ContactForm packages={packageNames}/>
        <div className="flex flex-wrap gap-4 text-xs text-[var(--text-dim)]">
          <a href="tel:+918767903969" className="flex items-center gap-2 hover:text-[var(--accent)]"><Phone size={15}/> +91 8767903969</a>
          <a href="mailto:ayushvsawant@gmail.com" className="flex items-center gap-2 hover:text-[var(--accent)]"><Mail size={15}/> ayushvsawant@gmail.com</a>
          <Link href="/" className="hover:text-[var(--accent)]">Back to portfolio</Link>
        </div>
        <FooterLinks/>
      </div>
      <BottomDock/>
    </>
  )
}
