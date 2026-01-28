
import React from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

interface HeroProps {
  onViewProjects: () => void;
}

const Hero: React.FC<HeroProps> = ({ onViewProjects }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      <div className="max-w-6xl w-full text-center space-y-8 z-10">
        <div className="inline-block px-4 py-1.5 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-500 text-xs font-bold uppercase tracking-wider mb-4 animate-bounce">
          Available for new opportunities
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold text-white leading-[1.1] tracking-tight">
          I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-500 to-indigo-400 inline-block pb-2">Fatin Ishraq Prapya</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto leading-relaxed">
          A <span className="text-slate-100 font-medium">Full-Stack / MERN Developer</span> crafting high-performance digital experiences with precision and modern aesthetics.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
          <button
            onClick={onViewProjects}
            className="group flex items-center gap-2 px-8 py-4 rounded-full bg-primary-600 hover:bg-primary-500 text-white font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary-500/20"
          >
            View Projects
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="#contact"
            className="px-8 py-4 rounded-full border border-slate-700 hover:border-slate-500 text-white font-bold text-lg transition-all hover:bg-slate-800/50"
          >
            Contact Me
          </a>
        </div>

        <div className="flex items-center justify-center space-x-8 pt-12 text-slate-500">
          <a href="#" className="hover:text-white transition-colors"><Github className="w-6 h-6" /></a>
          <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-6 h-6" /></a>
          <a href="#" className="hover:text-white transition-colors"><Mail className="w-6 h-6" /></a>
        </div>
      </div>

      {/* Decorative Grid */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-dark-950 to-transparent z-0 opacity-50"></div>
    </div>
  );
};

export default Hero;
