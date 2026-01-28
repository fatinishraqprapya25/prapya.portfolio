
import React, { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2, ChevronRight, Info, Lightbulb, Target } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  if (!project) return null;

  return (
    <div 
      className={`fixed inset-0 z-[100] transition-all duration-700 ease-in-out ${
        isOpen ? 'visible' : 'invisible'
      }`}
    >
      {/* Backdrop with sophisticated blur */}
      <div 
        className={`absolute inset-0 bg-dark-950/80 backdrop-blur-xl transition-opacity duration-700 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Main Container - Slides up from bottom */}
      <div 
        className={`absolute inset-x-0 bottom-0 top-12 md:top-20 bg-dark-900 border-t border-white/10 rounded-t-[3rem] shadow-2xl overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.22, 1, 0.36, 1)] ${
          isOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {/* Sticky Header for Close Button */}
        <div className="absolute top-8 right-8 z-[110]">
          <button 
            onClick={onClose}
            className="flex items-center justify-center p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white backdrop-blur-md transition-all hover:rotate-90 active:scale-90"
            aria-label="Close project view"
          >
            <X size={24} />
          </button>
        </div>

        <div className="h-full overflow-y-auto overflow-x-hidden scroll-smooth">
          {/* Top Hero Layout */}
          <div className="relative h-[40vh] md:h-[60vh] w-full">
            <img 
              src={project.thumbnail} 
              alt={project.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
              <div className="max-w-7xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/20 border border-primary-500/30 text-primary-400 text-xs font-bold uppercase tracking-widest mb-4">
                  Case Study <ChevronRight size={14} />
                </div>
                <h2 className="text-4xl md:text-7xl font-display font-extrabold text-white mb-6 tracking-tight leading-none">
                  {project.name}
                </h2>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="max-w-7xl mx-auto px-8 md:px-16 py-12 md:py-20">
            <div className="grid lg:grid-cols-[1fr_350px] gap-16 md:gap-24">
              
              {/* Left Column: Narrative Content */}
              <div className="space-y-16">
                <section className="space-y-6">
                  <div className="flex items-center gap-3 text-primary-500">
                    <Info size={24} />
                    <h3 className="text-2xl font-display font-bold text-white">Project Overview</h3>
                  </div>
                  <p className="text-xl text-slate-400 leading-relaxed font-light">
                    {project.fullDescription}
                  </p>
                </section>

                <div className="grid md:grid-cols-2 gap-12">
                  <section className="space-y-4">
                    <div className="flex items-center gap-3 text-rose-500">
                      <Target size={20} />
                      <h3 className="text-lg font-bold text-white uppercase tracking-wider">The Challenge</h3>
                    </div>
                    <p className="text-slate-400 leading-relaxed">
                      {project.problem}
                    </p>
                  </section>
                  
                  <section className="space-y-4">
                    <div className="flex items-center gap-3 text-emerald-500">
                      <Lightbulb size={20} />
                      <h3 className="text-lg font-bold text-white uppercase tracking-wider">The Solution</h3>
                    </div>
                    <p className="text-slate-400 leading-relaxed">
                      {project.solution}
                    </p>
                  </section>
                </div>

                <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                  <h3 className="text-xl font-bold text-white mb-8">Key Features & Functionality</h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {project.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-primary-500/20 flex items-center justify-center">
                          <CheckCircle2 size={14} className="text-primary-500" />
                        </div>
                        <span className="text-slate-300 leading-tight">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Meta Info Sidebar */}
              <aside className="space-y-12">
                <div className="space-y-8 p-8 rounded-3xl glass border border-white/5">
                  <section>
                    <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-6">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map(tech => (
                        <span key={tech} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-slate-300 text-sm font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </section>

                  <hr className="border-white/5" />

                  <div className="space-y-4">
                    <a 
                      href={project.liveLink} 
                      className="group flex items-center justify-between w-full p-4 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-primary-600/20"
                    >
                      <span className="flex items-center gap-2">
                        <ExternalLink size={18} />
                        Launch Project
                      </span>
                      <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a 
                      href={project.githubLink} 
                      className="flex items-center justify-center gap-2 w-full p-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-2xl transition-all"
                    >
                      <Github size={18} />
                      View Codebase
                    </a>
                  </div>
                </div>

                {/* Additional Call to Action */}
                <div className="p-8 rounded-3xl border border-dashed border-white/10 text-center space-y-4">
                  <p className="text-sm text-slate-500">Liked this project? Let's discuss how I can help you with your next venture.</p>
                  <a href="#contact" onClick={onClose} className="inline-block text-primary-500 font-bold hover:text-primary-400">Get in Touch →</a>
                </div>
              </aside>

            </div>
          </div>
          
          {/* Bottom Spacing */}
          <div className="h-20 w-full"></div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
