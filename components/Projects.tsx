
import React from 'react';
import { ExternalLink, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';

interface ProjectsProps {
  onProjectClick: (project: Project) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onProjectClick }) => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
            Selected <span className="text-primary-500">Works</span>
          </h2>
          <p className="text-slate-400 max-w-xl text-lg font-light leading-relaxed">
            From intuitive SaaS dashboards to deep AI integrations. Every project is a journey into solving complex problems with clean code.
          </p>
        </div>
        <div className="hidden md:block pb-2">
          <div className="px-6 py-2 rounded-full border border-white/10 text-slate-400 text-sm font-medium bg-white/5">
            3 Projects Showcased
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {PROJECTS.map((project) => (
          <div
            key={project.id}
            className="group relative cursor-pointer"
            onClick={() => onProjectClick(project)}
          >
            {/* Background Glow Effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-600 to-indigo-600 rounded-[2.5rem] opacity-0 group-hover:opacity-20 blur transition duration-500"></div>

            <div className="relative bg-dark-900 rounded-[2.5rem] overflow-hidden border border-white/5 group-hover:border-primary-500/30 transition-all duration-500 flex flex-col h-full shadow-2xl">

              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.thumbnail}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/10 to-transparent opacity-80"></div>

                {/* Float Action Button */}
                <div className="absolute top-6 right-6 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-full text-white">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>

              {/* Text Container */}
              <div className="p-10 pt-8 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary-400 border border-primary-500/20 bg-primary-500/5 px-2.5 py-1 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>

                <h3 className="text-3xl font-display font-bold text-white mb-4 group-hover:text-primary-400 transition-colors">
                  {project.name}
                </h3>

                <p className="text-slate-400 text-base leading-relaxed mb-8 flex-grow font-light">
                  {project.shortDescription}
                </p>

                <div className="flex items-center gap-3 text-white text-sm font-bold pt-6 border-t border-white/5">
                  <span className="group-hover:text-primary-500 transition-colors">Read Case Study</span>
                  <div className="w-8 h-[1px] bg-primary-500 group-hover:w-12 transition-all duration-500"></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
