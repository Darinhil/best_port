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
  githubUrl: 'https://github.com/darinhil',
  linkedinUrl: 'https://www.linkedin.com/in/tha-darinhil',
  heroImage: '/src/assets/images/hero_developer_portrait_1796878046823.jpg',
  heroImageAlt: 'Portrait of Tha Darinhil, Web Developer in Phnom Penh, Cambodia',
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
    id: 'student-leave-management',
    title: 'Student Leave Management System',
    category: 'Full Stack',
    year: 'July 2026',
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
    year: 'April 2026',
    role: 'Full Stack Developer & QA Tester',
    shortDescription:
      'Home repair service booking platform built with React.js, Node.js, MySQL, and Redis with full QA verification.',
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
    image: '/src/assets/images/project_delivery_system_1796878048601.jpg',
    imageAlt: 'Field service technician preparing tools and booking equipment in an urban courtyard',
    accentTone: '#18181B',
  },
  {
    id: 'event-registration-system',
    title: 'Event Registration System',
    category: 'Full Stack',
    year: '2025',
    role: 'Full Stack Developer',
    shortDescription:
      'Event sign-up platform featuring Vue.js organizer dashboard, Laravel REST APIs, and normalized MySQL schema.',
    fullSummary:
      'Architected an end-to-end event registration platform separating a reactive Vue.js client from a Laravel RESTful backend—preventing duplicate sign-ups and overbooking through relational integrity and real-time seat checks.',
    architectureHighlights: [
      'Architected clean separation between the reactive Vue.js frontend dashboard and Laravel RESTful service.',
      'Designed a normalized relational MySQL schema linking events, sessions, and registered participants.',
      'Implemented attendee validation, duplicate-entry protection, seat availability checks, and Tailwind filtering.',
    ],
    deliverables: ['Vue.js Organizer Dashboard', 'Laravel REST API', 'Normalized MySQL Schema', 'Seat Capacity Checks'],
    impactMetric: 'Prevented duplicate registrations with automated seat availability checks',
    technologies: ['Vue.js', 'Laravel', 'MySQL', 'Tailwind CSS'],
    image: '/src/assets/images/project_event_system_1796878046636.jpg',
    imageAlt: 'Digital conference check-in display in a modern sunlit architectural hall',
    accentTone: '#1F2937',
  },
  {
    id: 'anime-shop',
    title: 'Anime Shop',
    category: 'Frontend',
    year: 'Oct 2025',
    role: 'Frontend Developer',
    shortDescription:
      'Responsive anime merchandise storefront crafted with reusable UI components and modern Tailwind CSS.',
    fullSummary:
      'Designed and implemented a responsive e-commerce storefront for anime collectibles, emphasizing modular UI component reuse, crisp visual hierarchy, and adaptive layouts across mobile and desktop screens.',
    architectureHighlights: [
      'Created modular, reusable UI components for product cards, categories, and navigation.',
      'Developed responsive grid layouts ensuring smooth browsing across mobile, tablet, and desktop.',
      'Applied modern CSS and Tailwind CSS utility patterns for consistent spacing and interaction polish.',
    ],
    deliverables: ['Reusable UI Components', 'Responsive Product Grid', 'Tailwind Styling System'],
    impactMetric: 'Completed storefront build on schedule (September 2 – October 8, 2025)',
    technologies: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript'],
    image: '/src/assets/images/project_ecommerce_platform_1796878046284.jpg',
    imageAlt: 'Minimalist display of curated collectibles and merchandise on a stone pedestal',
    accentTone: '#262626',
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
    image: '/src/assets/images/about_studio_workspace_1796878048560.jpg',
    imageAlt: 'Minimalist software workspace in Phnom Penh used to plan and build the Expense Tracker',
    accentTone: '#262626',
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
      'I have built and collaborated on five practical web applications: a Student Leave Management System, the Mr. Fixer home repair booking platform, an Event Registration System, a responsive Anime Shop storefront, and a team-led Expense Tracker.',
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
  {
    id: 'faq-6',
    number: '06',
    question: 'How can we get in touch?',
    answer:
      'You can email me at darinhil.tha@student.passerellesnumeriques.org, reach me by phone at +(855) 96-889-3342, or send a quick message using the contact form below.',
  },
];
