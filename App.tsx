
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import SkillsSection from './components/SkillsSection';
import AiAssistant from './components/AiAssistant';
import Contact from './components/Contact';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'projects', 'experience', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-50 selection:bg-blue-500/30">
      {/* Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px] animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] bg-indigo-900/20 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[30%] h-[30%] bg-blue-900/10 rounded-full blur-[120px] animate-blob animation-delay-4000"></div>
      </div>

      <Navbar activeSection={activeSection} />
      
      <main className="relative z-10">
        <section id="home">
          <Hero />
        </section>
        
        <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
          <Projects />
        </section>

        <section id="experience" className="py-24 px-6 md:px-12 bg-gray-900/10">
          <div className="max-w-7xl mx-auto">
            <Experience />
          </div>
        </section>

        <section id="skills" className="py-24 px-6 md:px-12 bg-gray-900/30">
          <div className="max-w-7xl mx-auto">
            <SkillsSection />
          </div>
        </section>

        <section id="contact" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
          <Contact />
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 text-center text-gray-500 text-sm">
        <div className="max-w-7xl mx-auto px-6">
          <p>© {new Date().getFullYear()} Hamdi Dhifaoui. Portfolio d'Ingénieur Informatique.</p>
        </div>
      </footer>

      {/* Floating AI Assistant */}
      <AiAssistant />
    </div>
  );
};

export default App;
