import { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Expertise from './components/Expertise';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    // Reduce motion preference handling
    document.body.classList.remove('motion-reduce');
  }, []);

  return (
    <div className="min-h-screen bg-navy text-white font-sans antialiased">
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <Expertise />
      <Projects />
      <Certifications />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}