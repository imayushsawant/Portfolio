import Parser from 'rss-parser'
import archive from './blog-archive.json'

export const blogOrigin = 'https://blog.ayushsawant.dev'
export const featuredSlugs = [
  'building-polloye-architecture-decisions-and-the-bug-that-actually-taught-me-something',
  'keeping-promises-in-javascript-unlike-real-life',
  'how-a-browser-works-a-beginner-friendly-guide-to-browser-internals',
]

export type BlogPost = {
  slug: string
  title: string
  date: string
  cover: string | null
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  // Retain the older entries when they age out of the publication's RSS window.
  const posts = new Map<string, BlogPost>(archive.map(post => [post.slug, post]))
  try {
    const response = await fetch(blogOrigin + '/rss.xml', { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) })
    if (!response.ok) throw new Error('RSS returned ' + response.status)
    const feed = await new Parser().parseString(await response.text())
    for (const item of feed.items) {
      if (!item.link || !item.title || !item.isoDate) continue
      const url = new URL(item.link)
      if (url.origin !== blogOrigin) continue
      const slug = url.pathname.slice(1)
      posts.set(slug, { slug, title: item.title, date: item.isoDate, cover: item.enclosure?.url ?? null })
    }
  } catch (error) {
    console.warn('Using the saved blog archive.', error instanceof Error ? error.message : error)
  }
  return Array.from(posts.values()).sort((a, b) => b.date.localeCompare(a.date))
}
