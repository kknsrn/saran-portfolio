import { motion } from 'framer-motion';
import Reveal, { SectionTitle } from '../components/Reveal';
import { SKILLS } from '../data/profile';

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <SectionTitle index="04" kicker="toolbox" title="Tech I use every day." />
      <div className="skills-grid">
        {SKILLS.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.08} className="skill-card glass">
            <h3><span className="mono accent">{`{ }`}</span> {g.group}</h3>
            <div className="skill-items">
              {g.items.map((s, i) => (
                <motion.span
                  key={s}
                  className="skill"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.04 }}
                  whileHover={{ y: -3 }}
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
