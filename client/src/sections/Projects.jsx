import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionTitle } from '../components/Reveal';
import { useProjects } from '../hooks/useHooks';
import { FALLBACK_PROJECTS } from '../data/profile';
import { GitHubIcon } from './Hero';

const FILTERS = [
  ['all', 'All'],
  ['featured', 'Featured'],
  ['realtime', 'Real-time'],
  ['fullstack', 'Full stack'],
];

export function filterProjects(projects, filter) {
  if (filter === 'all') return projects;
  if (filter === 'featured') return projects.filter((p) => p.featured);
  return projects.filter((p) => p.category === filter);
}

function ProjectCard({ p, index }) {
  const ref = useRef(null);
  // 3D tilt + spotlight that tracks the pointer
  function onMove(e) {
    const el = ref.current;
    if (!el || window.matchMedia('(hover: none)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 6}deg) rotateX(${(0.5 - y) * 6}deg)`;
  }
  function onLeave() {
    if (ref.current) ref.current.style.transform = '';
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className={`project ${p.featured && index === 0 ? 'wide' : ''}`}
    >
      <div ref={ref} className="project-inner" style={{ '--accent': p.accent }} onPointerMove={onMove} onPointerLeave={onLeave}>
        <div className="project-head">
          <span className="project-emoji" style={{ background: `${p.accent}22`, borderColor: `${p.accent}55` }}>{p.emoji}</span>
          <div>
            <h3>{p.title}</h3>
            <span className="mono muted small">{p.tagline}</span>
          </div>
          {p.featured && <span className="tag">Featured</span>}
        </div>
        <p className="project-desc">{p.description}</p>
        <ul className="highlights">
          {p.highlights?.map((h) => <li key={h}>{h}</li>)}
        </ul>
        <div className="tech">
          {p.tech.map((t) => <span key={t} className="mono">{t}</span>)}
        </div>
        <div className="project-links">
          <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-glow">Live demo ↗</a>
          <a href={p.repoUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-ghost"><GitHubIcon /> Code</a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const projects = useProjects(FALLBACK_PROJECTS);
  const [filter, setFilter] = useState('all');
  const visible = filterProjects(projects, filter);

  return (
    <section id="projects" className="section container">
      <SectionTitle index="02" kicker="selected work" title="Things I've built and shipped." />
      <p className="section-sub">Every project is live, open source, tested in CI and comes with demo logins — click through and try them.</p>
      <div className="filters" role="tablist">
        {FILTERS.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={filter === id} className={filter === id ? 'active' : ''} onClick={() => setFilter(id)}>
            {filter === id && <motion.span layoutId="filter-pill" className="pill" />}
            <span className="label">{label}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}
        </AnimatePresence>
      </motion.div>
      <p className="muted small center note">Hosted on free tier — first load may take ~30s while the server wakes up ☕</p>
    </section>
  );
}
