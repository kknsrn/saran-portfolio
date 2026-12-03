export const PROFILE = {
  name: 'Saran B',
  role: 'Full Stack Developer',
  roles: ['Full Stack Developer', 'React Specialist', 'MERN Engineer', 'TypeScript Enthusiast'],
  location: 'Chennai, India',
  email: 'sarandevofficial07@gmail.com',
  github: 'https://github.com/kknsrn',
  linkedin: 'https://www.linkedin.com/in/saran-b-58b97420a/',
  resume: '/Saran_B_Resume.pdf',
  summary:
    'I build fast, reliable web apps end to end. For 4+ years at TCS I shipped React applications for Walmart, Starbucks and Future Generali — and today I design the whole stack: data models, APIs, real-time features, tests and deployment.',
  stats: [
    { value: '4+', label: 'Years of React' },
    { value: '5', label: 'Live MERN apps' },
    { value: '3', label: 'Enterprise clients' },
    { value: '50+', label: 'Automated tests' },
  ],
};

export const EXPERIENCE = [
  {
    period: 'Feb 2022 — Apr 2026',
    title: 'React Developer (Full Stack – MERN focus)',
    company: 'Tata Consultancy Services',
    points: [
      'Delivered scalable React apps for Walmart, Starbucks and Future Generali with modular, reusable components.',
      'Simplified complex state with Redux and Context API, stabilising data flows across modules.',
      'Integrated REST APIs with Spring Boot and MongoDB-backed services.',
      'Wrote unit, integration and functional tests with React Testing Library, Jest, JUnit 5 and Mockito, raising coverage to 70%+.',
      'Ran automated test suites on HyperExecute in CI and used SonarQube quality gates for static code analysis.',
      'Built responsive layouts with CSS3, Flexbox, Grid and SASS in an agile team.',
    ],
    clients: ['Walmart', 'Starbucks', 'Future Generali'],
  },
  {
    period: '2021',
    title: 'MERN Stack Development Certification',
    company: 'GUVI',
    points: ['Full-stack JavaScript: MongoDB, Express, React and Node.js.'],
  },
  {
    period: '2017 — 2021',
    title: 'B.E. Mechanical Engineering',
    company: 'Chennai Institute of Technology',
    points: ['Switched to software and taught myself web development alongside engineering.'],
  },
];

export const SKILLS = [
  { group: 'Frontend', items: ['React', 'TypeScript', 'JavaScript (ES6+)', 'Redux Toolkit', 'RTK Query', 'Context API', 'HTML5', 'CSS3 / SASS', 'Framer Motion', 'Vite'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Java (Spring Boot)', 'REST APIs', 'Socket.io', 'JWT Auth', 'RBAC', 'Zod'] },
  { group: 'Database', items: ['MongoDB', 'Mongoose', 'Aggregation pipelines', 'Indexing'] },
  { group: 'Testing & Quality', items: ['Jest', 'React Testing Library', 'JUnit 5', 'Mockito', 'Supertest', 'Vitest', 'SonarQube', 'HyperExecute'] },
  { group: 'DevOps & Tools', items: ['GitHub Actions', 'Render', 'MongoDB Atlas', 'Git'] },
];

// Fallback used if the API is asleep/unreachable, so the page never renders empty
export const FALLBACK_PROJECTS = [
  { slug: 'shopsphere', title: 'ShopSphere', tagline: 'E-commerce platform', emoji: '🛍️', accent: '#6366f1', category: 'fullstack', featured: true,
    description: 'A complete online store with product search, reviews, persistent cart, checkout and an admin dashboard with revenue and low-stock analytics.',
    highlights: ['Server-side price & GST calculation', 'Atomic stock reservation with rollback', 'Admin analytics via MongoDB aggregation'],
    tech: ['React', 'TypeScript', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    liveUrl: 'https://shopsphere-hr8y.onrender.com', repoUrl: 'https://github.com/kknsrn/shopsphere' },
  { slug: 'chatnest', title: 'ChatNest', tagline: 'Real-time chat app', emoji: '💬', accent: '#3b82f6', category: 'realtime', featured: true,
    description: 'Direct and group chat over JWT-authenticated WebSockets with typing indicators, online presence, read receipts and unread counts.',
    highlights: ['Socket events patch the RTK Query cache', 'Cursor-based message pagination', 'Multi-tab aware presence'],
    tech: ['React', 'TypeScript', 'Socket.io', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://chatnest-c3y1.onrender.com', repoUrl: 'https://github.com/kknsrn/chatnest' },
  { slug: 'hirehub', title: 'HireHub', tagline: 'Job portal', emoji: '💼', accent: '#14b8a6', category: 'fullstack', featured: true,
    description: 'Role-based job portal with candidate and employer dashboards, rich search filters, saved jobs and an applicant pipeline.',
    highlights: ['Candidate & employer roles', 'Unique compound index blocks duplicate applies', 'Applicant counts per status'],
    tech: ['React', 'TypeScript', 'RTK Query', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://hirehub-4rei.onrender.com', repoUrl: 'https://github.com/kknsrn/hirehub' },
  { slug: 'taskflow', title: 'TaskFlow', tagline: 'Kanban project management', emoji: '✅', accent: '#a855f7', category: 'fullstack',
    description: 'Team boards with drag-and-drop tasks, priorities, assignees, due dates, comments and a live activity feed.',
    highlights: ['Fractional ordering', 'Optimistic UI with rollback', 'Owner-only member management'],
    tech: ['React', 'TypeScript', 'RTK Query', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://taskflow-v81f.onrender.com', repoUrl: 'https://github.com/kknsrn/taskflow' },
  { slug: 'spendwise', title: 'SpendWise', tagline: 'Personal finance tracker', emoji: '💰', accent: '#22c55e', category: 'fullstack',
    description: 'Income and expense tracking with monthly budgets, category and trend charts, and secure CSV export.',
    highlights: ['Analytics with aggregation pipelines', 'Bulk-upsert budgets', 'CSV formula-injection protection'],
    tech: ['React', 'TypeScript', 'Recharts', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://spendwise-q0ma.onrender.com', repoUrl: 'https://github.com/kknsrn/spendwise' },
];
