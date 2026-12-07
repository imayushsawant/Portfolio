export type ProjectScreenshot = [filename: string, caption: string]

export const projects = [
  {
    name: 'BrandSky', category: 'Brand & digital presence', folder: 'brandsky',
    description: 'I built a creative studio website that puts its work first and gives visitors a clear way to make an inquiry.',
    tags: ['Premium website', 'Service showcase', 'Responsive design'],
    benefits: ['Browse video and design samples in dedicated galleries.', 'Explain services clearly and guide visitors toward an inquiry.', 'Present the brand consistently on desktop and mobile.'],
    application: 'Ideal for agencies, creative businesses, professional services and personal brands.',
    url: 'https://brandsky.vercel.app',
    images: [
      ['01-desktop-landing.png', 'Desktop introduction'],
      ['03-mobile-landing.png', 'Mobile introduction'],
      ['04-desktop-selected-work.png', 'Selected work'],
      ['05-mobile-selected-work.png', 'Selected work on mobile'],
      ['06-desktop-graphics-gallery.png', 'Graphics gallery'],
      ['10-mobile-graphics-gallery.png', 'Graphics gallery on mobile'],
      ['11-desktop-short-form-gallery.png', 'Video portfolio'],
      ['08-desktop-services.png', 'Service showcase'],
      ['07-mobile-navigation.png', 'Mobile navigation'],
      ['13-desktop-founder.png', 'Founder profile']
    ]
  },
  {
    name: 'Atten-Dance', category: 'Management & analytics', folder: 'Attendance',
    description: 'I built a platform that helps students track attendance, identify subjects at risk and plan upcoming classes.',
    tags: ['Management dashboard','Visual analytics','Scenario planning'],
    proof: '1,100+ attendance records, reported as of November 2026.',
    benefits: ['See important metrics at a glance.', 'Compare records through visual reports.', 'Explore future scenarios without changing saved records.'],
    application: 'Similar capabilities can support business dashboards, reporting portals and tracking systems.',
    url: 'https://canibunk.in',
    images: [
      ['03-dashboard-desktop.png', 'Desktop dashboard'],
      ['09-dashboard-mobile.png', 'Mobile dashboard'],
      ['04-analytics-desktop-dark.png', 'Performance breakdown'],
      ['05-calendar-desktop.png', 'Attendance calendar'],
      ['06-scenario-simulator-desktop.png', 'Scenario simulator'],
      ['10-log-attendance-mobile.png', 'Mobile attendance logging'],
      ['07-dashboard-tablet.png', 'Tablet dashboard'],
      ['01-landing-desktop.png', 'Desktop landing page'],
      ['02-landing-full-page-desktop.png', 'Full desktop landing page'],
      ['08-landing-mobile.png', 'Mobile landing page']
    ]
  },
  {
    name: 'Polloye', category: 'Interactive experiences', folder: 'Polloye',
    description: 'I built a live quiz platform where audiences join on their phones, submit answers and see instant results.',
    tags: ['Live experiences','Audience engagement','Mobile-friendly'],
    proof: 'About 80 simultaneous participants in a reported real-world session.',
    benefits: ['Create quizzes with custom questions, images and timing.', 'Host a live session with a short joining code.', 'See response breakdowns and final rankings.'],
    application: 'Useful for training, events, audience polls and customer engagement.',
    images: [
      ['01-desktop-landing.png', 'Public website'],
      ['04-mobile-live-quiz.png', 'Live mobile quiz'],
      ['03-desktop-quiz-builder.png', 'Quiz builder'],
      ['05-desktop-host-analytics.png', 'Host response breakdown'],
      ['06-mobile-final-standings.png', 'Final standings'],
      ['02-mobile-landing.png', 'Mobile landing page']
    ]
  },
  {
    name: 'Hound Web', category: 'Workflow management', folder: 'hound',
    description: 'I built a centralized workspace for managing applications, interview schedules, documents and follow-ups.',
    tags: ['Workflow management','Centralized records','Responsive web app'],
    benefits: ['Track progress and see what needs attention.', 'Schedule interviews and save preparation notes.', 'Keep records, attachments and follow-ups together.'],
    application: 'Similar workflows can support client portals, customer records and internal operations.',
    url: 'https://hound.ayushsawant.dev',
    images: [
      ['hound-workspace-overview-desktop.png', 'Desktop workspace'],
      ['hound-workspace-overview-mobile.png', 'Mobile overview'],
      ['hound-workspace-applications-desktop.png', 'Application management'],
      ['hound-workspace-applications-mobile.png', 'Application management on mobile'],
      ['hound-workspace-interview-prep-desktop.png', 'Preparation notes'],
      ['hound-workspace-interviews-mobile.png', 'Interview schedule on mobile'],
      ['hound-landing-desktop.png', 'Public website'],
      ['hound-landing-desktop-dark.png', 'Public website in dark mode'],
      ['hound-landing-full-page.png', 'Full desktop landing page'],
      ['hound-landing-mobile.png', 'Mobile landing page']
    ]
  }
] satisfies Array<{name:string;category:string;folder:string;description:string;tags:string[];benefits:string[];application:string;url?:string;proof?:string;images:ProjectScreenshot[]}>

export const services = [
  { name:'Landing Page', usd:'$239+', inr:'₹22,000+', description:'Present your offer and make it easy for customers to contact you.', features:['Up to 8 custom sections','Responsive custom design and interactive elements','Contact forms, lead capture and social links','Basic SEO and website launch'], duration:'5-10 workdays', reviews:'1 checkpoint', revisions:'2 rounds' },
  { name:'Business Website', usd:'$479+', inr:'₹44,500+', description:'Give visitors a complete picture of your business.', features:['Up to 5 individually designed pages','Services, portfolio and testimonials','Location, contact details and inquiry forms','Mobile-friendly design, visitor analytics, basic SEO and launch'], duration:'10-20 workdays', reviews:'2 checkpoints', revisions:'3 rounds' },
  { name:'Full-Stack Web Application', usd:'$1,199+', inr:'₹1,11,000+', description:'Manage your daily operations with software built around your needs.', features:['Dashboards and user accounts','Records and reports','Internal tools and customer portals'], duration:'3-8+ weeks', reviews:'2 checkpoints', revisions:'3 rounds' },
  { name:'Mobile Application', usd:'$1,199+', inr:'₹1,11,000+', description:'Give customers or staff access to your services on the go.', features:['Android and iOS options','Sign-in and notifications','Backend and integrations as agreed'], duration:'4-10+ weeks', reviews:'2 checkpoints', revisions:'2 rounds' },
  { name:'Business AI & Automation', usd:'$399+', inr:'₹37,000+', description:'Spend less time on repetitive tasks.', features:['AI assistants and lead follow-ups','Document processing','Email and CRM automation'], duration:'1-5+ weeks', reviews:'1 checkpoint', revisions:'2 rounds' },
  { name:'Custom Software Solution', usd:null, inr:null, description:'Connect multiple products so they work as one.', features:['Website, mobile app and admin tools','Shared data and accounts','Custom integrations'], duration:'By scope', reviews:'By milestone', revisions:'By agreement' }
]
