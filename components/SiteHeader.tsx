import { getBlogPosts, blogOrigin } from '@/lib/hashnode'
import { projects } from '@/lib/projects'
import HeaderControls from './HeaderControls'

export default async function SiteHeader() {
  const posts = await getBlogPosts()
  return <HeaderControls sections={[
    { name: 'Portfolio', entries: [
      { title: 'Home', href: '/', keywords: 'about Ayush Sawant bio introduction profile' },
      { title: 'Projects', href: '/projects', keywords: 'project experience work case studies apps' },
      { title: 'Blog', href: '/blog', keywords: 'articles writing Build Log' },
      { title: 'Resume', href: '/resume', keywords: 'CV PDF qualifications' },
      { title: 'Education · Dr. D. Y. Patil Institute of Technology', href: '/resume', keywords: 'college Pimpri Pune B.E. Artificial Intelligence Data Science degree coursework' },
      { title: 'GitHub contributions', href: '/#github-contributions', keywords: 'calendar activity commits open source' },
      { title: 'Stack', href: '/#stack', keywords: 'technologies skills React Native Expo generative AI distributed systems' },
      { title: 'Contact', href: '/#contact', keywords: 'inquiries email messages contact details' },
    ] },
    { name: 'Projects', entries: projects.map(project => ({
      title: project.title,
      href: '/projects#' + project.id,
      keywords: [project.id.replaceAll('-', ' '), project.summary, ...project.tech].join(' '),
    })) },
    { name: 'Blog posts', entries: posts.map(post => ({
      title: post.title,
      href: blogOrigin + '/' + post.slug,
    })) },
  ]} />
}
