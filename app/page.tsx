import ProfileCard from '@/components/ProfileCard'
import GithubContributions from '@/components/GithubContributions'
import Projects from '@/components/Projects'
import BlogPosts from '@/components/BlogPosts'
import TechStack from '@/components/TechStack'
import ContactForm from '@/components/ContactForm'
import FooterLinks from '@/components/FooterLinks'
import LocalGreeting from '@/components/LocalGreeting'

export const revalidate = 3600

export default function Home() {
  return (
    <div className="drawing home-drawing">
      <ProfileCard />
      <section className="panel" aria-labelledby="about-heading">
        <div className="panel-heading"><h2 id="about-heading"><LocalGreeting /></h2></div>
        <ul className="intro">
          <li>I’m Ayush Sawant. I build web and mobile applications, from the interface to the services behind it.</li>
          <li>My work spans full-stack development, generative AI, and distributed systems.</li>
        </ul>
      </section>
      <GithubContributions />
      <Projects />
      <BlogPosts featured />
      <TechStack />
      <ContactForm />
      <FooterLinks />
    </div>
  )
}
