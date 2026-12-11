export interface SkillItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full Stack' | 'Frontend' | 'Team Lead';
  year: string;
  role: string;
  shortDescription: string;
  architectureHighlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  accentTone: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  relatedSkillIds: string[];
}

export interface JourneyItem {
  id: string;
  stage: string;
  date: string;
  title: string;
  text: string;
  skills: string[];
  status: 'done' | 'current' | 'upcoming';
}

export const PROFILE = {
  brand: 'darinhil',
  name: 'Tha Darinhil',
  role: 'Web Developer',
  location: 'Phnom Penh, Cambodia',
  availability: 'Open to Full-Time Roles',
  description:
    'I build clean interfaces, reliable REST APIs, and full-stack web apps that solve real problems.',
  educationSchool: 'Passerelles Numériques Cambodia',
  educationDegree: 'Associate Degree in Web Programming',
  educationPeriod: '2025 – Present',
  email: 'darinhil.tha@student.passerellesnumeriques.org',
  phone: '+(855) 96-889-3342',
  portfolioUrl: 'https://tha-darinhil.vercel.app',
  githubUrl: 'https://github.com/Darinhil',
  // Empty hides the LinkedIn links
  linkedinUrl: 'https://www.linkedin.com/in/darinhil-tha-55aa6a3a0/',
  // Empty hides the Telegram link in the footer portal
  telegramUrl: 'https://t.me/darinieltha_15',
  heroImage: '/src/assets/images/hero_developer_portrait_1796878046823.jpg',
  heroImageAlt: 'Portrait of Tha Darinhil, Web Developer in Phnom Penh, Cambodia',
  logoImage: '/src/assets/images/logo_avatar.webp',
};

export const SKILLS: SkillItem[] = [
  { id: 'html5', name: 'HTML5', category: 'Frontend' },
  { id: 'css3', name: 'CSS3', category: 'Frontend' },
  { id: 'javascript', name: 'JavaScript', category: 'Frontend' },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend' },
  { id: 'vuejs', name: 'Vue.js', category: 'Frontend' },
  { id: 'reactjs', name: 'React.js', category: 'Frontend' },
  { id: 'tailwindcss', name: 'Tailwind CSS', category: 'Frontend' },
  { id: 'php', name: 'PHP', category: 'Backend' },
  { id: 'laravel', name: 'Laravel', category: 'Backend' },
  { id: 'nodejs', name: 'Node.js', category: 'Backend' },
  { id: 'mysql', name: 'MySQL', category: 'Database' },
  { id: 'redis', name: 'Redis', category: 'Database' },
  { id: 'git', name: 'Git & GitHub', category: 'Tools' },
  { id: 'postman', name: 'Postman', category: 'Tools' },
  { id: 'jira', name: 'Jira', category: 'Tools' },
  { id: 'figma', name: 'Figma', category: 'Tools' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fixit',
    title: 'FixIt',
    category: 'Frontend',
    year: 'Feb 2026',
    role: 'Frontend Developer',
    shortDescription:
      'Repair-services dashboard for finding reliable local repair experts by problem, category, and distance.',
    architectureHighlights: [
      'Built search by problem, such as \u201cleaking pipe\u201d or \u201cbroken screen\u201d, as the main entry point.',
      'Designed service categories for car repair, motorcycle, electrical, plumbing, home fixing, and custom requests.',
      'Created a local availability map with fixer cards showing rating, distance, and a Book Now action.',
    ],
    technologies: ['React.js', 'TypeScript', 'Vite'],
    image: '/src/assets/images/project_fixit.webp',
    imageAlt: 'FixIt dashboard with repair search, service categories, and a live map of nearby fixers',
    accentTone: '#18181B',
    liveUrl: 'https://fixter-app.vercel.app',
    githubUrl: 'https://github.com/Darinhil/Fixter-app',
  },
  {
    id: 'anime-shop',
    title: 'Anime Shop',
    category: 'Frontend',
    year: 'Oct 2025',
    role: 'Frontend Developer',
    shortDescription:
      'Mobile-first storefront for anime collectibles with a working cart, dark mode, and smooth animations.',
    architectureHighlights: [
      'Built a slide-out shopping cart with add and remove actions, a running total, and toast notifications.',
      'Added a dark mode toggle that detects the system preference and remembers the visitor\u2019s choice.',
      'Created reusable sections for the hero, promotions, categories, and featured products, with a responsive grid.',
    ],
    technologies: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript'],
    image: '/src/assets/images/project_anime_shop.webp',
    imageAlt: 'Best Anime Shop storefront showing popular categories and featured anime collectibles',
    accentTone: '#262626',
    liveUrl: 'https://web-design-project-alpha.vercel.app',
    githubUrl: 'https://github.com/Darinhil/WEB-DESIGN-PROJECT',
  },
  {
    id: 'uiux-masterclass',
    title: 'UI/UX Masterclass Notes',
    category: 'Frontend',
    year: 'Jul 2026',
    role: 'Frontend Developer',
    shortDescription:
      'Interactive A\u2013Z UI/UX design notes with playable widgets and lesson progress tracking.',
    architectureHighlights: [
      'Built nine lessons, each with a \u201cMark as Mastered\u201d action feeding a mastery progress bar.',
      'Embedded live, playable UI/UX widgets inside the notes so theory can be tried hands-on.',
      'Organized content into Learn, Tools, Laws, and Account sections with a mobile tab bar.',
    ],
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
    image: '/src/assets/images/project_uiux_notes.webp',
    imageAlt: 'UI/UX Masterclass Notes showing lesson progress and the A to Z interactive notes introduction',
    accentTone: '#1E3A8A',
    liveUrl: 'https://ui-ux-notes-darinhilhachi.vercel.app',
    githubUrl: 'https://github.com/Darinhil/ui_ux-masterclass-notes',
  },
  {
    id: 'event-registration-system',
    title: 'Event Registration System',
    category: 'Full Stack',
    year: 'Sep 2026',
    role: 'Team Lead & Full Stack Developer',
    shortDescription:
      'Event platform with attendee registration, personal QR passes, and staff check-in, built on Laravel 12 and Vue 3.',
    architectureHighlights: [
      'Issued each attendee a personal QR pass that doubles as their check-in credential and is never served publicly.',
      'Built role-based staff access: Master Admins see every event, other staff only the events they created.',
      'Rate limited sign-in, sign-up, and password changes, and covered auth, registration, and check-in with feature tests.',
    ],
    technologies: ['Laravel', 'PHP', 'Vue.js', 'Tailwind CSS'],
    image: '/src/assets/images/project_event_registration.webp',
    imageAlt: 'Event Registration System admin dashboard with total events, participants, registrations, and check-ins, an event status chart, and a staff sidebar',
    accentTone: '#1F2937',
    liveUrl: 'https://event.livelearncambodia.org/',
    githubUrl: 'https://github.com/Darinhil/event-registration-system',
  },
  {
    id: 'student-leave-management',
    title: 'Student Leave Management System',
    category: 'Full Stack',
    year: 'Jul 2026',
    role: 'Full Stack Developer',
    shortDescription:
      'Leave request and approval platform powered by RESTful CRUD APIs and responsive student history tracking.',
    architectureHighlights: [
      'Developed full CRUD workflows for managing student leave requests and configurable leave types.',
      'Built clean REST APIs for creating, updating, filtering, and retrieving leave records.',
      'Crafted responsive request submission pages and clear leave history tracking across devices.',
    ],
    technologies: ['Vue.js', 'Laravel', 'MySQL', 'REST APIs'],
    image: '/src/assets/images/project_student_system_1796878047332.jpg',
    imageAlt: 'Laptop displaying a structured student leave management interface on a clean oak desk',
    accentTone: '#292524',
  },
  {
    id: 'mr-fixer',
    title: 'Mr. Fixer',
    category: 'Full Stack',
    year: 'Apr 2026',
    role: 'Full Stack Developer & QA Tester',
    shortDescription:
      'Team-built booking platform for home repair services like plumbing, electrical, cleaning, and maintenance.',
    architectureHighlights: [
      'Implemented service booking features across React.js, Node.js, MySQL, and Redis.',
      'Served as both developer and QA tester—verifying edge cases and API responses via Postman.',
      'Collaborated seamlessly with teammates through Jira sprint boards, Figma specs, Git, and GitHub.',
    ],
    technologies: ['React.js', 'Node.js', 'MySQL', 'Redis'],
    image: '/src/assets/images/project_mr_fixer_cover.webp',
    imageAlt: 'Mr. Fixer title card: home repair service booking platform built with React.js, Node.js, MySQL, and Redis',
    accentTone: '#18181B',
    githubUrl: 'https://github.com/sokkeang168861-debug/VC1_Mr.Fixer',
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    category: 'Team Lead',
    year: 'Jan 2026',
    role: 'Team Lead & Frontend Developer',
    shortDescription:
      'Team-built daily spending tracker led from project planning and task distribution to clean JavaScript delivery.',
    architectureHighlights: [
      'Led the engineering team end-to-end using semantic HTML5, CSS3, and modular JavaScript.',
      'Managed project planning, timeline scoping, and milestone readiness.',
      'Distributed tasks clearly across teammates and maintained an organized Git workflow.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Git & GitHub'],
    image: '/src/assets/images/project_expense_tracker.webp',
    imageAlt: 'Income and Expense Tracker dashboard with balance, income, expense, and savings cards, category and monthly charts, and a sidebar for transactions, budgets, and savings goals',
    accentTone: '#262626',
    liveUrl: 'https://expense-tracker-indol-five-84.vercel.app/pages/login.html',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'frontend-development',
    number: '01',
    title: 'Frontend Development',
    description: 'Responsive, accessible interfaces with React, Vue, TypeScript, and Tailwind CSS.',
    relatedSkillIds: ['html5', 'css3', 'javascript', 'typescript', 'vuejs', 'reactjs', 'tailwindcss'],
  },
  {
    id: 'backend-apis',
    number: '02',
    title: 'Backend & APIs',
    description: 'REST APIs and server logic with Laravel and Node.js, backed by MySQL and Redis.',
    relatedSkillIds: ['php', 'laravel', 'nodejs', 'mysql', 'redis'],
  },
  {
    id: 'full-stack-applications',
    number: '03',
    title: 'Full-Stack Applications',
    description: 'End-to-end features, from database to dashboard, ready for real users.',
    relatedSkillIds: ['vuejs', 'reactjs', 'typescript', 'laravel', 'nodejs', 'mysql'],
  },
  {
    id: 'testing-teamwork',
    number: '04',
    title: 'Testing & Teamwork',
    description: 'API testing in Postman, Git code reviews, and sprint planning with Jira and Figma.',
    relatedSkillIds: ['postman', 'git', 'jira', 'figma'],
  },
];

// Milestones follow the two-year PNC roadmap: four terms, two Virtual Company projects,
// an internship, and the state exam
export const JOURNEY: JourneyItem[] = [
  {
    id: 'start',
    stage: 'Start',
    date: '2025',
    title: 'Joined Passerelles Numériques Cambodia',
    text: 'Began a two-year Associate Degree in Web Programming.',
    skills: [],
    status: 'done',
  },
  {
    id: 'term-1',
    stage: 'Term 1',
    date: '2025',
    title: 'Foundations',
    text: 'Logic, UI design, and computer basics.',
    skills: ['Logic', 'UI Design'],
    status: 'done',
  },
  {
    id: 'term-2',
    stage: 'Term 2',
    date: 'Oct 2025',
    title: 'Web design and Git',
    text: 'Learned algorithms and web design, and built the Anime Shop storefront.',
    skills: ['Algorithms', 'HTML & CSS', 'Git'],
    status: 'done',
  },
  {
    id: 'term-3',
    stage: 'Term 3',
    date: 'Jan 2026',
    title: 'JavaScript, PHP, and databases',
    text: 'Led the Expense Tracker team project and learned project management.',
    skills: ['JavaScript', 'PHP', 'MySQL', 'Node.js'],
    status: 'done',
  },
  {
    id: 'vc1',
    stage: 'VC1',
    date: 'Mar – Apr 2026',
    title: 'Virtual Company 1: Mr. Fixer',
    text: 'Built and QA-tested a home repair booking platform in an agile team.',
    skills: ['React.js', 'Node.js', 'MySQL', 'Redis'],
    status: 'done',
  },
  {
    id: 'term-4',
    stage: 'Term 4',
    date: '2026',
    title: 'OOP, Laravel, and Vue',
    text: 'Moved on to object-oriented backends and reactive frontends.',
    skills: ['OOP', 'Laravel', 'Vue.js'],
    status: 'done',
  },
  {
    id: 'vc2',
    stage: 'VC2',
    date: 'Jul 2026',
    title: 'Virtual Company 2: Student Leave Management System',
    text: 'Built leave requests and approvals with Vue, Laravel, and REST APIs.',
    skills: ['Vue.js', 'Laravel', 'MySQL'],
    status: 'done',
  },
  {
    id: 'event-registration',
    stage: 'Project',
    date: 'Sep 2026',
    title: 'Shipped to production',
    text: 'Led the team that launched the Event Registration System with QR check-in for real events.',
    skills: ['Laravel', 'Vue.js'],
    status: 'done',
  },
  {
    id: 'internship',
    stage: 'Internship',
    date: 'Now',
    title: 'Working in a real company',
    text: 'Building with a professional team, and open to full-time roles.',
    skills: [],
    status: 'current',
  },
  {
    id: 'state-exam',
    stage: 'State Exam',
    date: '2027',
    title: 'Final state exam',
    text: 'OOP, databases, programming languages, and English.',
    skills: [],
    status: 'upcoming',
  },
  {
    id: 'finish',
    stage: 'Finish',
    date: '2027',
    title: 'Graduate',
    text: 'Complete the Associate Degree in Web Programming.',
    skills: [],
    status: 'upcoming',
  },
];
