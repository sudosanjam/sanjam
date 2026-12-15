import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SecurityFocus from './components/SecurityFocus';
import SecurityArsenal from './components/SecurityArsenal';
import Experience from './components/Experience';
import Projects from './components/Projects';
import SecurityLab from './components/SecurityLab';
import Certifications from './components/Certifications';
import Research from './components/Research';
import Education from './components/Education';
import GithubSection from './components/GithubSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

const SECTIONS = [
  'home',
  'about',
  'focus',
  'arsenal',
  'experience',
  'projects',
  'lab',
  'certifications',
  'research',
  'education',
  'github',
  'contact'
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Offset matches header height + breathing room
      const scrollPosition = window.scrollY + 140;
      
      // Bottom of the page special check
      if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 50) {
        setActiveSection('contact');
        return;
      }

      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const sectionId = SECTIONS[i];
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0F1117] text-[#F0F2F5] flex flex-col selection:bg-[#89B4FA]/20 selection:text-[#89B4FA]">
      {/* Fixed Sticky Header / Navigation */}
      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero onNavigate={navigateToSection} />
        <About />
        <SecurityFocus />
        <SecurityArsenal />
        <Experience onNavigateToProjects={() => navigateToSection('projects')} />
        <Projects />
        <SecurityLab />
        <Certifications />
        <Research />
        <Education />
        <GithubSection />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
