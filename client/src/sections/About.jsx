import Reveal, { SectionTitle } from '../components/Reveal';

const MARQUEE = ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Redux Toolkit', 'Socket.io', 'Jest', 'JUnit 5', 'Mockito', 'SonarQube', 'JWT', 'GitHub Actions', 'Framer Motion', 'Vite'];

const PILLARS = [
  ['⚡', 'Performance first', 'Lean bundles, memoised rendering and server-side work where it belongs.'],
  ['🧪', 'Tested & typed', 'Jest, React Testing Library, JUnit 5 and Mockito, with SonarQube quality gates and CI on GitHub Actions.'],
  ['🔐', 'Secure by default', 'JWT auth, role-based access, validation with Zod, rate limiting and Helmet.'],
  ['🚀', 'Ships to prod', 'From MongoDB schema to a live URL — I own the whole delivery.'],
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} className="mono">{t} <span className="accent">✦</span></span>
          ))}
        </div>
      </div>
      <div className="container">
        <SectionTitle index="01" kicker="about me" title="Engineer who cares about the details." />
        <div className="about-grid">
          <Reveal className="about-text">
            <p>
              I started as a mechanical engineer and fell in love with building for the web. At <strong>Tata Consultancy Services</strong> I spent
              4+ years shipping React applications for <strong>Walmart</strong>, <strong>Starbucks</strong> and <strong>Future Generali</strong> — insurance
              journeys, event portals and learning platforms used by thousands of people.
            </p>
            <p>
              Today I work across the whole MERN stack: modelling data in MongoDB, designing REST and real-time APIs with Node and Express, and crafting
              fast, accessible interfaces in React and TypeScript. I also run workshops and mentor students who are starting their own developer journey.
            </p>
          </Reveal>
          <div className="pillars">
            {PILLARS.map(([icon, title, text], i) => (
              <Reveal key={title} delay={i * 0.08} className="pillar glass">
                <span className="pillar-icon">{icon}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
