import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { blogOrigin, featuredSlugs, getBlogPosts } from '@/lib/hashnode'

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export default async function BlogPosts({ featured = false }: { featured?: boolean }) {
  const posts = await getBlogPosts()
  const selected = featured ? featuredSlugs.flatMap(slug => posts.filter(post => post.slug === slug)) : posts
  return (
    <section className="panel">
      <div className="panel-heading">
        {featured ? <h2>Featured posts</h2> : <h1>Blog</h1>}
        {featured && <Link className="text-link" href="/blog">All posts <span aria-hidden>→</span></Link>}
      </div>
      <div className="post-grid">
        {selected.map(post => (
          <a className="post-card" key={post.slug} href={blogOrigin + '/' + post.slug}>
            {post.cover && (
              // The publication's RSS feed supplies the original cover URL.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={post.cover} alt="" width="480" height="260" loading="lazy" />
            )}
            <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
            <div>{post.title} <ArrowUpRight size={14} aria-hidden /></div>
          </a>
        ))}
      </div>
    </section>
  )
}
