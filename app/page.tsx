import ProfileCard from '@/components/ProfileCard'
import GithubContributions from '@/components/GithubContributions'
import Projects from '@/components/Projects'
import BlogPosts from '@/components/BlogPosts'
import TechStack from '@/components/TechStack'
import ContactForm from '@/components/ContactForm'
import FooterLinks from '@/components/FooterLinks'

export const revalidate = 3600

export default function Home() {
  return (
    <div className="drawing">
      <ProfileCard />
      <GithubContributions />
      <Projects />
      <BlogPosts featured />
      <TechStack />
      <ContactForm />
      <FooterLinks />
    </div>
  )
}
