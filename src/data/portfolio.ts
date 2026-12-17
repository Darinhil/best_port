export interface SkillItem {
  id: string;
  name: string;
  category:
    | 'Frontend'
    | 'Backend'
    | 'Database'
    | 'Tools'
    | 'DevOps'
    | 'Design'
    | 'Management'
    | 'AI';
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
  // Full-page screenshot that scrolls by on hover; only for sites with more than one screen to show
  previewImage?: string;
  accentTone: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  // The tool group shown inside this card
  category: SkillItem['category'];
}

export interface JourneyItem {
  id: string;
  stage: string;
  date: string;
  title: string;
  text: string;
  skills: string[];
  // Organization for the stage (e.g. where the internship is); kept as-is in every language
  place?: string;
  status: 'done' | 'current' | 'upcoming';
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  quote: string;
  // Optional headshot in src/assets/images; without one the card shows their initials
  photo?: string;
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
  email: 'thadarinhil@gmail.com',
  phone: '+(855) 96-889-3342',
  portfolioUrl: 'https://darinhil-dev.vercel.app',
  githubUrl: 'https://github.com/Darinhil',
  // Empty hides the LinkedIn links
  linkedinUrl: 'https://www.linkedin.com/in/darinhil-tha-55aa6a3a0/',
  // Empty hides the Telegram link in the footer portal
  telegramUrl: 'https://t.me/darinieltha_15',
  heroImage: '/src/assets/images/profile_photo.webp',
  heroImageAlt: 'Tha Darinhil standing in front of an ancient Khmer stone statue in a museum',
  // Extra profile-card photos; the card fades between all of them
  heroImage2: '/src/assets/images/profile_photo_2.jpg',
  heroImage2Alt: 'Tha Darinhil in a light blue PN number 68 football jersey outside a sports field',
  heroImage3: '/src/assets/images/profile_photo_3.jpg',
  heroImage3Alt: 'Tha Darinhil in a black puffer jacket in the snow, with a black panther resting on his shoulders',
  heroImage4: '/src/assets/images/profile_photo_4.jpg',
  heroImage4Alt: 'Formal portrait of Tha Darinhil in a black suit, white shirt and black tie',
  logoImage: '/src/assets/images/logo_avatar.webp',
  // Path to a CV in /public (e.g. '/Tha-Darinhil-CV.pdf'); empty hides the Download CV button
  cvUrl: '/Tha-Darinhil-CV.pdf',
};

export const SKILLS: SkillItem[] = [
  { id: 'html5', name: 'HTML5', category: 'Frontend' },
  { id: 'css3', name: 'CSS3', category: 'Frontend' },
  { id: 'javascript', name: 'JavaScript', category: 'Frontend' },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend' },
  { id: 'vuejs', name: 'Vue.js', category: 'Frontend' },
  { id: 'reactjs', name: 'React.js', category: 'Frontend' },
  { id: 'tailwindcss', name: 'Tailwind CSS', category: 'Frontend' },
  { id: 'bootstrap', name: 'Bootstrap', category: 'Frontend' },
  { id: 'vite', name: 'Vite', category: 'Frontend' },
  { id: 'php', name: 'PHP', category: 'Backend' },
  { id: 'laravel', name: 'Laravel', category: 'Backend' },
  { id: 'nodejs', name: 'Node.js', category: 'Backend' },
  { id: 'express', name: 'Express.js', category: 'Backend' },
  { id: 'python', name: 'Python', category: 'Backend' },
  { id: 'rest-api', name: 'REST API', category: 'Backend' },
  { id: 'mysql', name: 'MySQL', category: 'Database' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'Database' },
  { id: 'sqlite', name: 'SQLite', category: 'Database' },
  { id: 'redis', name: 'Redis', category: 'Database' },
  { id: 'vscode', name: 'Visual Studio Code', category: 'Tools' },
  { id: 'git', name: 'Git', category: 'Tools' },
  { id: 'github', name: 'GitHub', category: 'Tools' },
  { id: 'gitlab', name: 'GitLab', category: 'Tools' },
  { id: 'postman', name: 'Postman', category: 'Tools' },
  { id: 'npm', name: 'npm', category: 'Tools' },
  { id: 'composer', name: 'Composer', category: 'Tools' },
  { id: 'aws-ec2', name: 'AWS EC2', category: 'DevOps' },
  { id: 'docker', name: 'Docker', category: 'DevOps' },
  { id: 'linux', name: 'Linux', category: 'DevOps' },
  { id: 'ubuntu', name: 'Ubuntu', category: 'DevOps' },
  { id: 'nginx', name: 'Nginx', category: 'DevOps' },
  { id: 'apache', name: 'Apache', category: 'DevOps' },
  { id: 'ssl', name: 'SSL', category: 'DevOps' },
  { id: 'dns', name: 'DNS', category: 'DevOps' },
  { id: 'figma', name: 'Figma', category: 'Design' },
  { id: 'canva', name: 'Canva', category: 'Design' },
  { id: 'photoshop', name: 'Adobe Photoshop', category: 'Design' },
  { id: 'figjam', name: 'FigJam', category: 'Design' },
  { id: 'jira', name: 'Jira', category: 'Management' },
  { id: 'trello', name: 'Trello', category: 'Management' },
  { id: 'notion', name: 'Notion', category: 'Management' },
  { id: 'chatgpt', name: 'ChatGPT', category: 'AI' },
  { id: 'copilot', name: 'GitHub Copilot', category: 'AI' },
];

export const PROJECTS: ProjectItem[] = [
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
    previewImage: '/src/assets/images/project_anime_shop_full.webp',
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
    previewImage: '/src/assets/images/project_uiux_notes_full.webp',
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
    technologies: ['Vue.js', 'Laravel', 'MySQL', 'REST API'],
    // Designed cover (no public demo to screenshot): title, stack, and a leave-calendar illustration
    image: '/src/assets/images/project_student_leave_cover.jpg',
    imageAlt: 'Cover for the Student Leave Management System, with a leave calendar marking approved and pending days',
    accentTone: '#0F2236',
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
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'GitHub'],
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
    category: 'Frontend',
  },
  {
    id: 'backend-apis',
    number: '02',
    title: 'Backend & APIs',
    category: 'Backend',
  },
  {
    id: 'databases',
    number: '03',
    title: 'Databases',
    category: 'Database',
  },
  {
    id: 'deployment-devops',
    number: '04',
    title: 'Deployment & DevOps',
    category: 'DevOps',
  },
  {
    id: 'development-tools',
    number: '05',
    title: 'Development Tools',
    category: 'Tools',
  },
  {
    id: 'ui-ux-design',
    number: '06',
    title: 'UI/UX & Design',
    category: 'Design',
  },
  {
    id: 'project-management',
    number: '07',
    title: 'Project Management',
    category: 'Management',
  },
  {
    id: 'ai-tools',
    number: '08',
    title: 'AI Tools',
    category: 'AI',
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
    title: 'Intern at Live & Learn Cambodia',
    text: 'Building with a professional team, and open to full-time roles.',
    skills: [],
    place: 'Live & Learn Cambodia',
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

// Real words from people I've worked with, added only with their permission; empty hides the section.
// Example entry:
// {
//   id: 'rady-y',
//   name: 'Rady Y',
//   role: 'WEP Coordinator',
//   organization: 'Passerelles Numériques Cambodia',
//   quote: 'Their exact words, one to three sentences.',
//   photo: '/src/assets/images/testimonial_rady.webp',
// },
export const TESTIMONIALS: TestimonialItem[] = [];
