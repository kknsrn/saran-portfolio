import Project from '../models/Project.js';

export const PROJECTS = [
  {
    slug: 'shopsphere', order: 1, featured: true, emoji: '🛍️', accent: '#6366f1', category: 'fullstack',
    title: 'ShopSphere', tagline: 'E-commerce platform',
    description: 'A complete online store with product search, reviews, persistent cart, checkout and an admin dashboard with revenue and low-stock analytics.',
    highlights: ['Server-side price & GST calculation', 'Atomic stock reservation with rollback', 'Admin analytics via MongoDB aggregation'],
    tech: ['React', 'TypeScript', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    liveUrl: 'https://shopsphere-hr8y.onrender.com', repoUrl: 'https://github.com/kknsrn/shopsphere',
  },
  {
    slug: 'chatnest', order: 2, featured: true, emoji: '💬', accent: '#3b82f6', category: 'realtime',
    title: 'ChatNest', tagline: 'Real-time chat app',
    description: 'Direct and group chat over JWT-authenticated WebSockets with typing indicators, online presence, read receipts and unread counts.',
    highlights: ['Socket events patch the RTK Query cache', 'Cursor-based message pagination', 'Multi-tab aware presence'],
    tech: ['React', 'TypeScript', 'Socket.io', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://chatnest-c3y1.onrender.com', repoUrl: 'https://github.com/kknsrn/chatnest',
  },
  {
    slug: 'hirehub', order: 3, featured: true, emoji: '💼', accent: '#14b8a6', category: 'fullstack',
    title: 'HireHub', tagline: 'Job portal',
    description: 'Role-based job portal with candidate and employer dashboards, rich search filters, saved jobs and an applicant pipeline.',
    highlights: ['Candidate & employer roles', 'Unique compound index blocks duplicate applies', 'Applicant counts per status'],
    tech: ['React', 'TypeScript', 'RTK Query', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://hirehub-4rei.onrender.com', repoUrl: 'https://github.com/kknsrn/hirehub',
  },
  {
    slug: 'taskflow', order: 4, emoji: '✅', accent: '#a855f7', category: 'fullstack',
    title: 'TaskFlow', tagline: 'Kanban project management',
    description: 'Team boards with drag-and-drop tasks, priorities, assignees, due dates, comments and a live activity feed.',
    highlights: ['Fractional ordering', 'Optimistic UI with rollback', 'Owner-only member management'],
    tech: ['React', 'TypeScript', 'RTK Query', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://taskflow-v81f.onrender.com', repoUrl: 'https://github.com/kknsrn/taskflow',
  },
  {
    slug: 'spendwise', order: 5, emoji: '💰', accent: '#22c55e', category: 'fullstack',
    title: 'SpendWise', tagline: 'Personal finance tracker',
    description: 'Income and expense tracking with monthly budgets, category and trend charts, and secure CSV export.',
    highlights: ['Analytics with aggregation pipelines', 'Bulk-upsert budgets', 'CSV formula-injection protection'],
    tech: ['React', 'TypeScript', 'Recharts', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://spendwise-q0ma.onrender.com', repoUrl: 'https://github.com/kknsrn/spendwise',
  },
];

// Upsert by slug so editing this file and redeploying updates the live site
export async function seedProjects() {
  await Project.bulkWrite(
    PROJECTS.map((p) => ({ updateOne: { filter: { slug: p.slug }, update: { $set: p }, upsert: true } }))
  );
}
