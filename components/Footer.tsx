
import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <a href="#" className="text-2xl font-display font-bold text-white">
            Prapya<span className="text-primary-500">.</span>
          </a>
          <p className="text-slate-500 text-sm mt-2">
            &copy; {currentYear} Fatin Ishraq Prapya. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2 text-slate-500 text-sm">
          Built with <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> using React & Tailwind
        </div>

        <div className="flex items-center space-x-6">
          {['Privacy Policy', 'Terms of Service', 'Resume'].map((item) => (
            <a key={item} href="#" className="text-slate-500 hover:text-white transition-colors text-sm">
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
