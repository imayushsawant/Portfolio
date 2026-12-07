export const projects = [
  {
    name: 'BrandSky', category: 'Brand & digital presence', folder: 'brandsky',
    description: 'I built a creative studio website that puts its work first and gives visitors a clear way to make an inquiry.',
    tags: ['Premium website', 'Service showcase', 'Responsive design'],
    benefits: ['Browse video and design samples in dedicated galleries.', 'Explain services clearly and guide visitors toward an inquiry.', 'Present the brand consistently on desktop and mobile.'],
    application: 'Ideal for agencies, creative businesses, professional services and personal brands.',
    url: 'https://brandsky.vercel.app',
    images: [['desktop-landing','Desktop introduction'],['mobile-landing','Mobile introduction'],['graphics','Graphics gallery'],['short-form','Video portfolio'],['services','Service showcase']]
  },
  {
    name: 'Atten-Dance', category: 'Management & analytics', folder: 'atten-dance',
    description: 'I built a platform that helps students track attendance, identify subjects at risk and plan upcoming classes.',
    tags: ['Management dashboard','Visual analytics','Scenario planning'],
    proof: '1,100+ attendance records, reported as of November 2026.',
    benefits: ['See important metrics at a glance.', 'Compare records through visual reports.', 'Explore future scenarios without changing saved records.'],
    application: 'Similar capabilities can support business dashboards, reporting portals and tracking systems.',
    url: 'https://canibunk.in',
    images: [['dashboard','Desktop dashboard'],['mobile-dashboard','Mobile dashboard'],['analytics','Performance breakdown'],['simulator','Scenario simulator'],['mobile-log','Mobile data entry']]
  },
  {
    name: 'Polloye', category: 'Interactive experiences', folder: 'polloye',
    description: 'I built a live quiz platform where audiences join on their phones, submit answers and see instant results.',
    tags: ['Live experiences','Audience engagement','Mobile-friendly'],
    proof: 'About 80 simultaneous participants in a reported real-world session.',
    benefits: ['Create quizzes with custom questions, images and timing.', 'Host a live session with a short joining code.', 'See response breakdowns and final rankings.'],
    application: 'Useful for training, events, audience polls and customer engagement.',
    images: [['desktop-landing','Public website'],['mobile-quiz','Live mobile quiz'],['builder','Quiz builder'],['host','Host response breakdown'],['standings','Final standings']]
  },
  {
    name: 'Hound Web', category: 'Workflow management', folder: 'hound',
    description: 'I built a centralized workspace for managing applications, interview schedules, documents and follow-ups.',
    tags: ['Workflow management','Centralized records','Responsive web app'],
    benefits: ['Track progress and see what needs attention.', 'Schedule interviews and save preparation notes.', 'Keep records, attachments and follow-ups together.'],
    application: 'Similar workflows can support client portals, customer records and internal operations.',
    url: 'https://hound.ayushsawant.dev',
    images: [['overview','Desktop workspace'],['mobile-overview','Mobile overview'],['landing','Public website'],['applications','Application management'],['interview-prep','Preparation notes']]
  }
] satisfies Array<{name:string;category:string;folder:string;description:string;tags:string[];benefits:string[];application:string;url?:string;proof?:string;images:string[][]}>

export const services = [
  { name:'Landing Page', usd:'$239+', inr:'₹22,000+', description:'Present your offer and make it easy for customers to contact you.', features:['Up to 8 custom sections','Responsive custom design and interactive elements','Contact forms, lead capture and social links','Basic SEO and website launch'], duration:'5-10 workdays', reviews:'1 checkpoint', revisions:'2 rounds' },
  { name:'Business Website', usd:'$479+', inr:'₹44,500+', description:'Give visitors a complete picture of your business.', features:['Up to 5 individually designed pages','Services, portfolio and testimonials','Location, contact details and inquiry forms','Mobile-friendly design, visitor analytics, basic SEO and launch'], duration:'10-20 workdays', reviews:'2 checkpoints', revisions:'3 rounds' },
  { name:'Full-Stack Web Application', usd:'$1,199+', inr:'₹1,11,000+', description:'Manage your daily operations with software built around your needs.', features:['Dashboards and user accounts','Records and reports','Internal tools and customer portals'], duration:'3-8+ weeks', reviews:'2 checkpoints', revisions:'3 rounds' },
  { name:'Mobile Application', usd:'$1,199+', inr:'₹1,11,000+', description:'Give customers or staff access to your services on the go.', features:['Android and iOS options','Sign-in and notifications','Backend and integrations as agreed'], duration:'4-10+ weeks', reviews:'2 checkpoints', revisions:'2 rounds' },
  { name:'Business AI & Automation', usd:'$399+', inr:'₹37,000+', description:'Spend less time on repetitive tasks.', features:['AI assistants and lead follow-ups','Document processing','Email and CRM automation'], duration:'1-5+ weeks', reviews:'1 checkpoint', revisions:'2 rounds' },
  { name:'Custom Software Solution', usd:null, inr:null, description:'Connect multiple products so they work as one.', features:['Website, mobile app and admin tools','Shared data and accounts','Custom integrations'], duration:'By scope', reviews:'By milestone', revisions:'By agreement' }
]
