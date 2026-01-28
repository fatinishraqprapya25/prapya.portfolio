
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Project } from './types';

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    // Prevent scrolling when modal is open
    document.body.style.overflow = 'hidden';
  };

  const closeProject = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedProject(null);
      document.body.style.overflow = 'auto';
    }, 300); // Transition time
  };

  return (
    <div className="min-h-screen selection:bg-primary-500/30">
      <Navbar />
      
      <main>
        <section id="hero">
          <Hero onViewProjects={() => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          }} />
        </section>

        <section id="about" className="py-24 bg-dark-900/50">
          <About />
        </section>

        <section id="projects" className="py-24">
          <Projects onProjectClick={openProject} />
        </section>

        <section id="skills" className="py-24 bg-dark-900/50">
          <Skills />
        </section>

        <section id="contact" className="py-24">
          <Contact />
        </section>
      </main>

      <Footer />

      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          isOpen={isModalOpen} 
          onClose={closeProject} 
        />
      )}

      {/* Background decoration */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary-500/10 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute top-[40%] -right-[5%] w-[35%] h-[35%] bg-indigo-500/5 rounded-full blur-[100px] animate-pulse-slow delay-1000"></div>
      </div>
    </div>
  );
};

export default App;
