import { MotionConfig } from 'framer-motion';
import Background from './components/Background';
import Nav from './components/Nav';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import { PROFILE } from './data/profile';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Background />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="footer container">
        <span className="mono muted small">Designed & built by {PROFILE.name} · React · Node · Express · MongoDB</span>
        <a href="#home" className="mono small">Back to top ↑</a>
      </footer>
    </MotionConfig>
  );
}
