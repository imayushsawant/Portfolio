type TechItem = {
  name: string
  icon: string
  note: string
  invert?: boolean
}

// Languages
const LANGUAGES: TechItem[] = [
  { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg', note: 'Systems & DSA' },
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', note: 'Backend, scripting & AI' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg', note: 'Web & runtime scripting' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg', note: 'Type-safe full-stack' },
  { name: 'SQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg', note: 'Relational querying' },
]

// Frontend
const FRONTEND: TechItem[] = [
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg', note: 'Component UI library' },
  { name: 'React Native', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/reactnative/reactnative-original.svg', note: 'Cross-platform mobile' },
  { name: 'Expo', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/expo/expo-original.svg', note: 'React Native workflow', invert: true },
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg', note: 'Full-stack React framework', invert: true },
  { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg', note: 'Utility-first styling' },
  { name: 'Electron', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/electron/electron-original.svg', note: 'Desktop apps with web tech' },
]

// Backend
const BACKEND: TechItem[] = [
  { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg', note: 'Async Python APIs' },
  { name: 'Bun', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bun/bun-original.svg', note: 'Fast JS runtime & bundler' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg', note: 'Server-side JS runtime' },
  { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg', note: 'Minimal Node web APIs', invert: true },
  { name: 'Socket.IO', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg', note: 'Real-time WebSockets', invert: true },
]

// AI & agents
const AI: TechItem[] = [
  { name: 'LangChain', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/langchain.svg', note: 'LLM chains & tool orchestration', invert: true },
  { name: 'LangGraph', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/langgraph.svg', note: 'Stateful agent workflows', invert: true },
  { name: 'Pinecone', icon: 'https://cdn.jsdelivr.net/gh/gilbarbara/logos@main/logos/pinecone-icon.svg', note: 'Managed vector database', invert: true },
  { name: 'RAG', icon: 'https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/brain-circuit.svg', note: 'Retrieval-augmented generation', invert: true },
]

// Databases & Messaging
const DATABASES: TechItem[] = [
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg', note: 'Relational SQL database' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg', note: 'Document NoSQL store' },
  { name: 'Redis', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg', note: 'In-memory cache & store' },
  { name: 'Prisma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg', note: 'Type-safe Node ORM', invert: true },
  { name: 'Drizzle ORM', icon: 'https://images.opencollective.com/drizzle-orm/9405571/logo/256.png', note: 'Lightweight SQL ORM' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg', note: 'Relational SQL database' },
  { name: 'Apache Kafka', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg', note: 'Distributed event streaming', invert: true },
]

// Tools
const TOOLS: TechItem[] = [
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg', note: 'Distributed version control' },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg', note: 'Containerized environments' },
  { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg', note: 'API testing & debugging' },
  { name: 'Vercel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg', note: 'Frontend & edge hosting', invert: true },
  { name: 'Supabase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg', note: 'Postgres & auth platform' },
  { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg', note: 'Code hosting & CI/CD', invert: true },
]

const groups = [
  { title: 'Languages', tools: LANGUAGES },
  { title: 'Web & mobile', tools: FRONTEND },
  { title: 'Backend', tools: BACKEND },
  { title: 'Data & messaging', tools: DATABASES },
  { title: 'AI & agents', tools: AI },
  { title: 'Tools', tools: TOOLS },
]

export default function TechStack() {
  return (
    <section className="panel" id="stack">
      <div className="panel-heading"><h2>Stack</h2></div>
      <dl className="stack-list">
        {groups.map(group => (
          <div key={group.title}>
            <dt>{group.title}</dt>
            <dd>
              <ul className="tags">
                {group.tools.map(tool => (
                  <li key={tool.name} tabIndex={0}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tool.icon} alt="" width={16} height={16} loading="lazy" className={tool.invert ? 'invert-icon' : undefined} />
                    <span>{tool.name}</span>
                    <span className="stack-tooltip" role="tooltip">
                      <span className="stack-tooltip-prefix" aria-hidden="true">//</span>
                      {tool.note}
                    </span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
