import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { useTypewriter } from '../hooks/useHooks';

const CODE = [
  ['const', ' saran', ' = {'],
  ['  role', ': ', "'Full Stack Developer'", ','],
  ['  experience', ': ', "'4+ years'", ','],
  ['  stack', ': [', "'React'", ', ', "'Node'", ', ', "'MongoDB'", '],'],
  ['  clients', ': [', "'Walmart'", ', ', "'Starbucks'", '],'],
  ['  available', ': ', 'true', ','],
  ['};'],
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } } };
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };

function tokenClass(tok) {
  if (tok === 'const') return 'tk-key';
  if (tok.startsWith("'")) return 'tk-str';
  if (tok === 'true') return 'tk-bool';
  if (/^\s+\w+$/.test(tok) || tok === ' saran') return 'tk-prop';
  return 'tk-punc';
}

export default function Hero() {
  const role = useTypewriter(PROFILE.roles);

  return (
    <section id="home" className="hero container">
      <motion.div className="hero-copy" variants={container} initial="hidden" animate="show">
        <motion.span variants={item} className="status">
          <span className="dot" /> Available · Immediate joiner
        </motion.span>
        <motion.p variants={item} className="mono hello">Hi, my name is</motion.p>
        <motion.h1 variants={item} className="name">
          Saran <span className="gradient-text">B.</span>
        </motion.h1>
        <motion.h2 variants={item} className="role">
          I&apos;m a <span className="typed">{role}</span><span className="caret" />
        </motion.h2>
        <motion.p variants={item} className="lead">{PROFILE.summary}</motion.p>
        <motion.div variants={item} className="cta">
          <a href="#projects" className="btn btn-glow">View my work →</a>
          <a href={PROFILE.resume} className="btn btn-ghost" download>Download résumé</a>
        </motion.div>
        <motion.div variants={item} className="socials">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email"><MailIcon /></a>
          <span className="mono muted small">· {PROFILE.location}</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="terminal"
        initial={{ opacity: 0, y: 40, rotateX: 12 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="term-bar">
          <span className="r" /><span className="y" /><span className="g" />
          <span className="mono term-title">saran.js</span>
        </div>
        <pre className="mono term-body">
          {CODE.map((line, i) => (
            <motion.div key={i} className="code-line" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 + i * 0.12 }}>
              <span className="ln">{i + 1}</span>
              {line.map((tok, j) => <span key={j} className={tokenClass(tok)}>{tok}</span>)}
            </motion.div>
          ))}
          <motion.div className="code-line" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
            <span className="ln">8</span><span className="tk-com">{'// '}let&apos;s build something great 🚀</span>
          </motion.div>
        </pre>
      </motion.div>

      <motion.div className="stats" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 1.1 } } }}>
        {PROFILE.stats.map((s) => (
          <motion.div key={s.label} className="stat glass" variants={item}>
            <strong className="gradient-text">{s.value}</strong>
            <span>{s.label}</span>
          </motion.div>
        ))}
      </motion.div>

      <a href="#about" className="scroll-cue" aria-label="Scroll down"><span /></a>
    </section>
  );
}

export const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>
);
export const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" /></svg>
);
export const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);
