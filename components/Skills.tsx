
import React from 'react';
import { 
  Code2, 
  Layout, 
  Database, 
  Server, 
  Terminal, 
  Figma, 
  Github, 
  Cpu,
  Globe,
  Layers
} from 'lucide-react';
import { SKILL_GROUPS } from '../constants';

const IconMap: Record<string, any> = {
  Code2, Layout, Database, Server, Terminal, Figma, Github, Cpu, Globe, Layers
};

const Skills: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white">Tech Stack</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          I use a diverse set of modern technologies to build reliable and scalable software.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {SKILL_GROUPS.map((group) => (
          <div key={group.category} className="p-8 bg-dark-900 border border-slate-800 rounded-3xl hover:border-primary-500/30 transition-all group">
            <h3 className="text-xl font-bold text-white mb-8 border-b border-slate-800 pb-4 group-hover:text-primary-500 transition-colors">
              {group.category}
            </h3>
            <div className="space-y-6">
              {group.skills.map((skill) => {
                const IconComp = IconMap[skill.icon] || Code2;
                return (
                  <div key={skill.name} className="flex items-center gap-4 group/item">
                    <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 group-hover/item:text-primary-500 group-hover/item:bg-primary-500/10 transition-all">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-slate-300 font-medium group-hover/item:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
