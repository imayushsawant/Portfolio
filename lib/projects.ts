export type ProjectScreenshot = {
  src: string
  title: string
  caption: string
}

export type Project = {
  id: string
  title: string
  summary: string
  metric?: string
  evaluationReport?: string
  date?: string
  logo?: string
  description: string[]
  tech: string[]
  github: string
  upstream?: string
  demo?: string
  npm?: string
  screenshots?: ProjectScreenshot[]
}

export const projects: Project[] = [
  {
    id: 'atten-dance',
    title: 'Atten-Dance',
    summary: 'An attendance planner that shows students how many classes they can miss and what it takes to get back on track.',
    metric: '1,100+ attendance records by November 2026',
    date: '07.2026 — ∞',
    logo: '/atten-dance-logo.svg',
    description: [
      'Built and deployed a production attendance analytics platform with 15+ active users and 900+ attendance records in its first two months',
      'Designed normalized relational data models with PostgreSQL and Drizzle ORM',
      'Implemented Google OAuth via Better Auth for secure authentication',
      'Built attendance analytics, skip-limit calculations, recovery planning, and scenario-based attendance prediction',
    ],
    tech: ['React', 'TypeScript', 'Express.js', 'PostgreSQL', 'Drizzle ORM', 'Better Auth'],
    github: 'https://github.com/imayushsawant/atten-dance',
    demo: 'https://atten-dance.ayushsawant.dev/',
    screenshots: [
      { src: '/Attendance/03-dashboard-desktop.png', title: 'Attendance dashboard', caption: 'Review attendance by subject and spot courses that are approaching the minimum.' },
      { src: '/Attendance/06-scenario-simulator-desktop.png', title: 'Scenario simulator', caption: 'Try out classes you might attend or skip and see how each choice affects your attendance.' },
      { src: '/Attendance/05-calendar-desktop.png', title: 'Attendance calendar', caption: 'Check recorded attendance against the date of each class.' },
    ],
  },
  {
    id: 'polloye',
    title: 'Polloye',
    summary: 'A live quiz platform where players join from their phones and hosts see scores and answer breakdowns as the round unfolds.',
    metric: 'About 80 simultaneous players in one live session',
    date: '08.2026 — ∞',
    logo: '/polloye-logo-white.svg',
    description: [
      'Built and deployed a full-stack real-time quiz app supporting multi-user live sessions with timed questions and analytics',
      'Real-time WebSocket communication via Socket.IO with authenticated connections',
      'Deployed on Azure via Docker, PM2, and Caddy reverse proxy',
      'Live session management with timed questions, scoring, and post-quiz analytics',
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Socket.IO', 'Docker', 'Azure'],
    github: 'https://github.com/imayushsawant/polloye',
    demo: 'https://polloye.ayushsawant.dev/',
    screenshots: [
      { src: '/Polloye/05-desktop-host-analytics.png', title: 'Host analytics', caption: 'After a live round, see how the room answered each question.' },
      { src: '/Polloye/03-desktop-quiz-builder.png', title: 'Quiz builder', caption: 'Set the questions, answer choices, images, and time limits for a session.' },
      { src: '/Polloye/04-mobile-live-quiz.png', title: 'Live question', caption: 'Players submit an answer before the question timer runs out.' },
    ],
  },
  {
    id: 'axon',
    title: 'Axon',
    summary: 'A TypeScript SDK that routes prompts across OpenAI, Anthropic, and Gemini, with scoring and provider fallback.',
    metric: 'Axon selected the expected model tier on 74.31% of 218 prompts.',
    evaluationReport: 'https://github.com/imayushsawant/Axon/blob/main/eval_fresh_report.md',
    date: '09.2026 — ∞',
    logo: '/Axon-logo-initial.svg',
    description: [
      'TypeScript SDK/npm package for intelligent LLM request routing across OpenAI, Anthropic, and Google Gemini',
      'Two-stage classification pipeline: heuristic gating plus LLM-based prompt scoring',
      'Fallback handling for graceful degradation across providers',
      'Automated eval harness for measuring and optimizing routing accuracy',
      'Published to npm as axon-llmrouter',
    ],
    tech: ['TypeScript', 'Node.js', 'OpenAI', 'Anthropic', 'Google Gemini', 'npm'],
    github: 'https://github.com/imayushsawant/axon',
    npm: 'https://www.npmjs.com/package/axon-llmrouter',
  },
  {
    id: 'hound',
    title: 'Hound Web',
    summary: 'A job-search workspace that keeps applications, interview prep, documents, and follow-ups together.',
    date: '11.2026 — ∞',
    logo: '/logos/hound.svg',
    description: [
      'Built a job-search workspace for tracking applications, interview rounds, and follow-ups.',
      'Connected interview prep notes, checklists, and résumé attachments to individual applications.',
      'Built a public walkthrough with sample data and a signed-in workspace backed by Supabase.',
    ],
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Clerk', 'Cloudflare R2'],
    github: 'https://github.com/imayushsawant/Hound-Web',
    demo: 'https://hound.ayushsawant.dev/',
    screenshots: [
      { src: '/hound/hound-workspace-applications-desktop.png', title: 'Application tracker', caption: 'Filter applications by stage and open a role to see its history and next steps.' },
      { src: '/hound/hound-workspace-interview-prep-desktop.png', title: 'Interview prep', caption: 'Keep prep notes and checklists alongside the interview round they belong to.' },
      { src: '/hound/hound-workspace-overview-desktop.png', title: 'Workspace overview', caption: 'See which interviews, follow-ups, and job board check-ins are coming up.' },
    ],
  },
  {
    id: 'sentinel',
    title: 'Sentinel',
    summary: 'A security control plane that screens what an AI agent reads, checks what it tries to do, and shows which connected systems it can reach.',
    description: [
      'PromptShield flags suspicious input. ActionGate uses policy rules to allow, block, or hold proposed actions for human approval.',
      'BreachPath visualizes what a compromised agent could reach. A tamper-evident audit log records policy decisions.',
      'The demo uses simulated tools and data so decisions can be reviewed without triggering real actions.',
    ],
    tech: ['Python', 'FastAPI', 'SQLite', 'React', 'TypeScript', 'Cytoscape.js', 'Docker'],
    github: 'https://github.com/imayushsawant/sentinel',
    upstream: 'https://github.com/ayushpatil0810/sentinel',
  },
  {
    id: 'nexconnect',
    title: 'NexConnect',
    summary: 'A professional networking platform with a social feed, job applications, business partnerships, and event ticketing.',
    description: [
      'Members can create professional profiles, connect with people, apply for jobs, and track applications.',
      'Companies can verify their work email or domain and use the marketplace and inbox to discuss partnership proposals.',
      'Event organizers can register attendees, send tickets by email, and accept payments through Razorpay.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Better Auth', 'Razorpay', 'Nodemailer'],
    github: 'https://github.com/imayushsawant/nexconnect',
    upstream: 'https://github.com/hirexitsocial/nexconnect',
  },
]

const featuredIds = ['atten-dance', 'polloye', 'hound', 'axon']
export const featuredProjects = featuredIds.flatMap(id => projects.filter(project => project.id === id))
