import BlogPosts from '@/components/BlogPosts'

export const metadata = { title: 'Blog · Ayush Sawant' }
export const revalidate = 3600

export default function BlogPage() {
  return <div className="drawing route-page"><BlogPosts /></div>
}
