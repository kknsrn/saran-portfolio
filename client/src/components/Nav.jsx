import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useActiveSection } from '../hooks/useHooks';
import { PROFILE } from '../data/profile';

const LINKS = [
  ['home', 'Home'],
  ['about', 'About'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
];
const IDS = LINKS.map(([id]) => id);

export default function Nav() {
  const active = useActiveSection(IDS);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <header className="nav-wrap">
        <nav className="nav">
          <a href="#home" className="logo" aria-label="Home">
            <span className="mono">&lt;</span>Saran<span className="accent">.</span><span className="mono">/&gt;</span>
          </a>
          <ul className={`nav-links ${open ? 'open' : ''}`}>
            {LINKS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
                  {active === id && <motion.span layoutId="pill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <span className="label">{label}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href={PROFILE.resume} className="btn btn-sm btn-glow hide-sm" download>Resume ↓</a>
          <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span />
          </button>
        </nav>
      </header>
    </>
  );
}
