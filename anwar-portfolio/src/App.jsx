import { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { scrollToSection } from './utils/scrollTo';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import SafeBoundary from './components/SafeBoundary';
import MolecularBackground from './components/MolecularBackground';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  // Honour a deep link like /#projects on first load (sections mount after the
  // browser's own hash jump, so we re-run it once React has rendered).
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (id) requestAnimationFrame(() => scrollToSection(id));
  }, []);

  return (
    <ThemeProvider>
      {/* Global animated molecular field — fixed, behind everything. Canvas 2D,
          so it works even where WebGL is disabled; SafeBoundary + the CSS dot
          texture on #molecular-bg cover the worst case. */}
      <div id="molecular-bg" aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <SafeBoundary>
          <MolecularBackground />
        </SafeBoundary>
      </div>

      <ScrollProgress />
      <Navbar />
      {/* Extra bottom space on mobile so the fixed bottom nav never covers content */}
      <div className="relative z-10 overflow-x-clip pb-24 lg:pb-0">
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Education />
          <Skills />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
