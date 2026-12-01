import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Reveal, { SectionTitle } from '../components/Reveal';
import { EXPERIENCE } from '../data/profile';

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className="section container">
      <SectionTitle index="03" kicker="journey" title="Where I've worked & learned." />
      <div className="timeline" ref={ref}>
        <div className="timeline-line"><motion.div className="timeline-fill" style={{ height }} /></div>
        {EXPERIENCE.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.05} className="tl-item">
            <span className="tl-dot" />
            <div className="tl-card glass">
              <span className="mono accent small">{e.period}</span>
              <h3>{e.title}</h3>
              <span className="muted">{e.company}</span>
              <ul>
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              {e.clients && (
                <div className="clients">
                  {e.clients.map((c) => <span key={c} className="client">{c}</span>)}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
