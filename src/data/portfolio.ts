export interface SkillItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full Stack' | 'Frontend' | 'Team Lead';
  year: string;
  role: string;
  shortDescription: string;
  fullSummary: string;
  architectureHighlights: string[];
  deliverables: string[];
  impactMetric: string;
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

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export const PROFILE = {
  brand: 'darinhil',
  name: 'Tha Darinhil',
  role: 'Web Developer',
  location: 'Phnom Penh, Cambodia',
  availability: 'Open to Full-Time Roles',
  headline: 'Building digital experiences.',
  description:
    'Passionate about crafting clean user interfaces, dependable REST APIs, and full-stack web applications that solve real problems.',
  educationSchool: 'Passerelles Numériques Cambodia',
  educationDegree: 'Associate Degree in Web Programming',
  educationPeriod: '2025 – Present',
  email: 'darinhil.tha@student.passerellesnumeriques.org',
  phone: '+(855) 96-889-3342',
  portfolioUrl: 'https://tha-darinhil.vercel.app',
  githubUrl: 'https://github.com/Darinhil',
  // Empty hides the LinkedIn links; paste your real profile URL here to show them
  linkedinUrl: '',
  heroImage: '/src/assets/images/hero_developer_portrait_1796878046823.jpg',
  heroImageAlt: 'Portrait of Tha Darinhil, Web Developer in Phnom Penh, Cambodia',
  logoImage: '/src/assets/images/logo_avatar.webp',
  aboutImage: '/src/assets/images/about_studio_workspace_1796878048560.jpg',
  aboutImageAlt: 'Minimalist software development workspace in Phnom Penh, Cambodia',
};

export const SKILLS: SkillItem[] = [
  { id: 'html5', name: 'HTML5', category: 'Frontend', summary: 'Semantic, accessible document structure and web standards' },
  { id: 'css3', name: 'CSS3', category: 'Frontend', summary: 'Responsive layouts, grid systems, and subtle motion' },
  { id: 'javascript', name: 'JavaScript', category: 'Frontend', summary: 'Interactive DOM logic and modern ES2024 workflows' },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend', summary: 'Strict type safety for maintainable web applications' },
  { id: 'vuejs', name: 'Vue.js', category: 'Frontend', summary: 'Reactive component interfaces and organizer dashboards' },
  { id: 'reactjs', name: 'React.js', category: 'Frontend', summary: 'Modular component architecture and stateful SPAs' },
  { id: 'tailwindcss', name: 'Tailwind CSS', category: 'Frontend', summary: 'Rapid responsive styling and consistent UI systems' },
  { id: 'php', name: 'PHP', category: 'Backend', summary: 'Server-side validation, business rules, and MVC patterns' },
  { id: 'laravel', name: 'Laravel', category: 'Backend', summary: 'RESTful APIs, database migrations, and clean controllers' },
  { id: 'nodejs', name: 'Node.js', category: 'Backend', summary: 'Scalable JavaScript backend services and API routing' },
  { id: 'mysql', name: 'MySQL', category: 'Database', summary: 'Normalized relational schemas, joins, and data integrity' },
  { id: 'redis', name: 'Redis', category: 'Database', summary: 'In-memory caching for faster API and booking lookups' },
  { id: 'git', name: 'Git & GitHub', category: 'Tools', summary: 'Feature branching, pull requests, and team code reviews' },
  { id: 'postman', name: 'Postman', category: 'Tools', summary: 'REST API verification, payload testing, and QA workflows' },
  { id: 'jira', name: 'Jira', category: 'Tools', summary: 'Sprint tracking, task distribution, and milestone planning' },
  { id: 'figma', name: 'Figma', category: 'Tools', summary: 'Design handoff, layout specs, and responsive prototyping' },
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
    fullSummary:
      'A repair-services dashboard where users describe what needs fixing, browse service categories, and see available repair experts on a live local map. Built with React and TypeScript.',
    architectureHighlights: [
      'Built search by problem, such as \u201cleaking pipe\u201d or \u201cbroken screen\u201d, as the main entry point.',
      'Designed service categories for car repair, motorcycle, electrical, plumbing, home fixing, and custom requests.',
      'Created a local availability map with fixer cards showing rating, distance, and a Book Now action.',
    ],
    deliverables: ['Problem Search', 'Service Categories', 'Live Availability Map', 'Fixer Booking Cards'],
    impactMetric: 'Live on Vercel: one dashboard to search a problem, pick a category, and find a nearby fixer',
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
    fullSummary:
      'A modern e-commerce website for anime collectibles with a clean, premium design. Built with HTML, Tailwind CSS, and vanilla JavaScript, with no build step, and designed mobile-first so it works equally well on phones and desktops.',
    architectureHighlights: [
      'Built a slide-out shopping cart with add and remove actions, a running total, and toast notifications.',
      'Added a dark mode toggle that detects the system preference and remembers the visitor\u2019s choice.',
      'Created reusable sections for the hero, promotions, categories, and featured products, with a responsive grid.',
    ],
    deliverables: ['Shopping Cart Sidebar', 'Dark Mode', 'Expandable Search', 'Responsive Product Grid'],
    impactMetric: 'Completed storefront build on schedule (September 2 – October 8, 2025)',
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
    fullSummary:
      'An interactive study app covering UI/UX design from A to Z. Each chapter pairs notes with live, playable UI/UX widgets, and learners mark chapters as mastered to track their progress.',
    architectureHighlights: [
      'Built nine lessons, each with a \u201cMark as Mastered\u201d action feeding a mastery progress bar.',
      'Embedded live, playable UI/UX widgets inside the notes so theory can be tried hands-on.',
      'Organized content into Learn, Tools, Laws, and Account sections with a mobile tab bar.',
    ],
    deliverables: ['9 Interactive Lessons', 'Mastery Progress Tracking', 'Playable UI Widgets', 'Mobile Tab Bar'],
    impactMetric: 'Live on Vercel: design theory turned into hands-on, trackable lessons',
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
    role: 'Full Stack Developer',
    shortDescription:
      'Event platform with attendee registration, personal QR passes, and staff check-in, built on Laravel 12 and Vue 3.',
    fullSummary:
      'A Laravel 12 REST API paired with a Vue 3 and Vite frontend. Attendees register for events and receive a personal QR pass, while staff manage events and check people in from a role-based admin workspace.',
    architectureHighlights: [
      'Issued each attendee a personal QR pass that doubles as their check-in credential and is never served publicly.',
      'Built role-based staff access: Master Admins see every event, other staff only the events they created.',
      'Rate limited sign-in, sign-up, and password changes, and covered auth, registration, and check-in with feature tests.',
    ],
    deliverables: ['QR Pass Registration', 'QR Check-in Scanning', 'Role-based Admin Workspace', 'Feature Test Suite'],
    impactMetric: 'Private QR passes for every attendee, with auth endpoints rate limited to 10 requests per minute per IP',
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
    fullSummary:
      'Engineered an academic leave request and approval application streamlining how students submit leave and how staff review records. Designed clean RESTful endpoints alongside responsive submission forms and real-time status history views.',
    architectureHighlights: [
      'Developed full CRUD workflows for managing student leave requests and configurable leave types.',
      'Built clean REST APIs for creating, updating, filtering, and retrieving leave records.',
      'Crafted responsive request submission pages and clear leave history tracking across devices.',
    ],
    deliverables: ['RESTful CRUD APIs', 'Leave Request Flow', 'Leave Types Management', 'Responsive History UI'],
    impactMetric: 'Shipped complete CRUD workflow & REST APIs (July 6 – July 31, 2026)',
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
    fullSummary:
      'Collaborated in an agile team to build and quality-test a home repair booking platform connecting customers with technicians. Contributed across React.js interfaces, Node.js APIs, MySQL persistence, and Redis caching while leading QA validation.',
    architectureHighlights: [
      'Implemented service booking features across React.js, Node.js, MySQL, and Redis.',
      'Served as both developer and QA tester—verifying edge cases and API responses via Postman.',
      'Collaborated seamlessly with teammates through Jira sprint boards, Figma specs, Git, and GitHub.',
    ],
    deliverables: ['Service Booking Flow', 'Node.js & Redis API', 'QA Test Suite', 'Agile Team Delivery'],
    impactMetric: 'Delivered & QA-tested across team sprint (March 15 – April 4, 2026)',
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
    fullSummary:
      'Led a student development team to plan, build, and ship a daily expense tracking web app using core HTML, CSS, and JavaScript—coordinating milestones, distributing tasks, and keeping code integration smooth.',
    architectureHighlights: [
      'Led the engineering team end-to-end using semantic HTML5, CSS3, and modular JavaScript.',
      'Managed project planning, timeline scoping, and milestone readiness.',
      'Distributed tasks clearly across teammates and maintained an organized Git workflow.',
    ],
    deliverables: ['Project Roadmap', 'Task Distribution', 'Interactive Spending UI', 'Team Workflow'],
    impactMetric: 'Delivered team milestone on schedule (January 3 – January 26, 2026)',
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
    description:
      'Building clean, responsive interfaces with Vue.js, React.js, TypeScript, and Tailwind CSS using reusable component patterns.',
    relatedSkillIds: ['html5', 'css3', 'javascript', 'typescript', 'vuejs', 'reactjs', 'tailwindcss'],
  },
  {
    id: 'backend-rest-apis',
    number: '02',
    title: 'Backend & REST APIs',
    description:
      'Designing structured server-side logic, CRUD workflows, and dependable REST APIs using PHP, Laravel, and Node.js.',
    relatedSkillIds: ['php', 'laravel', 'nodejs'],
  },
  {
    id: 'full-stack-engineering',
    number: '03',
    title: 'Full-Stack Applications',
    description:
      'Connecting reactive client dashboards to clean backend services—delivering end-to-end features ready for real users.',
    relatedSkillIds: ['vuejs', 'reactjs', 'typescript', 'laravel', 'nodejs', 'mysql'],
  },
  {
    id: 'database-caching',
    number: '04',
    title: 'Database & Redis Caching',
    description:
      'Structuring normalized relational schemas in MySQL and pairing them with Redis caching for fast, reliable lookups.',
    relatedSkillIds: ['mysql', 'redis', 'laravel', 'nodejs'],
  },
  {
    id: 'qa-api-testing',
    number: '05',
    title: 'QA & API Verification',
    description:
      'Testing edge cases, validating request payloads in Postman, and ensuring smooth, bug-free user journeys before release.',
    relatedSkillIds: ['postman', 'git', 'nodejs', 'laravel'],
  },
  {
    id: 'team-workflow',
    number: '06',
    title: 'Team Collaboration & Delivery',
    description:
      'Organizing tasks in Jira, translating Figma specs into code, and collaborating cleanly through Git reviews and sprint planning.',
    relatedSkillIds: ['git', 'jira', 'figma', 'postman'],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    number: '01',
    question: 'What is your background and technical focus?',
    answer:
      'I am currently pursuing an Associate Degree in Web Programming at Passerelles Numériques Cambodia (2025 – Present). My focus spans clean frontend interfaces with Vue.js, React.js, and Tailwind CSS alongside dependable REST APIs in Laravel and Node.js.',
  },
  {
    id: 'faq-2',
    number: '02',
    question: 'What kind of real projects have you built so far?',
    answer:
      'I have built and collaborated on seven web applications, including FixIt, a repair-services dashboard; an Anime Shop storefront; interactive UI/UX Masterclass Notes; a Student Leave Management System; an Event Registration System with QR check-in; the team-built Mr. Fixer booking platform; and a team-led Expense Tracker.',
  },
  {
    id: 'faq-3',
    number: '03',
    question: 'Which backend, database, and testing tools do you work with?',
    answer:
      'On the backend I work with PHP, Laravel, and Node.js, paired with MySQL for normalized relational schemas and Redis for fast caching. I verify endpoints with Postman and manage sprints using Git, GitHub, and Jira.',
  },
  {
    id: 'faq-4',
    number: '04',
    question: 'How do you collaborate in a team environment?',
    answer:
      'From leading task distribution on our Expense Tracker project to wearing both developer and QA tester hats on Mr. Fixer, I value clear communication, structured Git workflows, and helping teammates unblock tough bugs.',
  },
  {
    id: 'faq-5',
    number: '05',
    question: 'Are you open to full-time developer roles?',
    answer:
      'Yes. Based in Phnom Penh, Cambodia, I am actively open to full-time Web Developer and Full-Stack Developer roles where I can contribute clean code, learn from experienced engineers, and deliver impactful products.',
  },
];
