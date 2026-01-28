
import React from 'react';
import { User, Target, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="relative aspect-square max-w-md mx-auto">
            <div className="absolute inset-0 bg-primary-600/20 rounded-3xl -rotate-6 scale-95 blur-sm"></div>
            <img
              src="https://media.licdn.com/dms/image/v2/D4E03AQHnmPrwi6qwlw/profile-displayphoto-scale_400_400/B4EZlI4fYDKQAg-/0/1757864393756?e=1771459200&v=beta&t=inqSoKlY86L7ta5kjdmSsxR33E3ugVBQUsQy5tkXFLc"
              alt="Fatin Ishraq Prapya"
              className="w-full h-full object-cover rounded-3xl relative z-10 shadow-2xl border-4 border-dark-800"
            />
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
              Passion for Building <span className="text-primary-500">Exceptional</span> Software
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed">
              I'm a software developer dedicated to crafting high-quality, scalable applications. With deep expertise in the MERN stack and modern frontend frameworks, I bridge the gap between complex business requirements and elegant technical solutions.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="flex gap-4 p-5 rounded-2xl glass hover:bg-slate-800/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary-600/10 flex items-center justify-center text-primary-500 flex-shrink-0">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Problem Solver</h3>
                <p className="text-slate-400 text-sm">I excel at breaking down complex challenges into manageable, efficient modules.</p>
              </div>
            </div>

            <div className="flex gap-4 p-5 rounded-2xl glass hover:bg-slate-800/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-indigo-600/10 flex items-center justify-center text-indigo-500 flex-shrink-0">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Modern Tech Stack</h3>
                <p className="text-slate-400 text-sm">Always staying current with the latest trends in the ecosystem to deliver modern solutions.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            {['JavaScript', 'TypeScript', 'React', 'Node.js', 'Next.js', 'Tailwind CSS', 'PostgreSQL', 'MongoDB'].map((skill) => (
              <span key={skill} className="px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 text-slate-300 text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
