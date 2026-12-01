import { motion } from 'framer-motion';

export default function Reveal({ children, delay = 0, y = 28, className, as = 'div' }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}

export function SectionTitle({ index, kicker, title }) {
  return (
    <Reveal className="section-title">
      <span className="kicker mono">
        <span className="accent">{index}.</span> {kicker}
      </span>
      <h2>{title}</h2>
    </Reveal>
  );
}
