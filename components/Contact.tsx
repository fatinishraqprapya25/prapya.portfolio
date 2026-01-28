
import React, { useState } from 'react';
import { Send, Mail, Github, Linkedin, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setTimeout(() => setIsSent(false), 5000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16">
        <div className="space-y-10">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">Let's Connect</h2>
            <p className="text-slate-400 leading-relaxed text-lg max-w-lg">
              Have a project in mind or just want to say hi? Feel free to reach out. I'm always open to discussing new opportunities and ideas.
            </p>
          </div>

          <div className="space-y-6">
            <a href="mailto:fatinishraq@example.com" className="flex items-center gap-4 p-4 rounded-2xl glass hover:bg-slate-800/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary-600/10 flex items-center justify-center text-primary-500 group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Email Me</p>
                <p className="text-white font-medium">dev.prapya@gmail.com</p>
              </div>
            </a>

            <div className="flex gap-4">
              <a href="https://github.com/fatinishraqprapya25" className="flex-1 flex items-center justify-center gap-3 p-4 rounded-2xl glass hover:bg-slate-800/50 transition-all group">
                <Github className="w-6 h-6 text-slate-400 group-hover:text-white" />
                <span className="text-slate-300 font-medium group-hover:text-white">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/fatin-ishraq-prapya-152108306/" className="flex-1 flex items-center justify-center gap-3 p-4 rounded-2xl glass hover:bg-slate-800/50 transition-all group">
                <Linkedin className="w-6 h-6 text-slate-400 group-hover:text-white" />
                <span className="text-slate-300 font-medium group-hover:text-white">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="bg-dark-900 border border-slate-800 p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-semibold text-slate-400">Full Name</label>
              <input
                id="name"
                type="text"
                required
                className="w-full px-5 py-4 bg-dark-950 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600/50 focus:border-primary-600 transition-all text-white"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-slate-400">Email Address</label>
              <input
                id="email"
                type="email"
                required
                className="w-full px-5 py-4 bg-dark-950 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600/50 focus:border-primary-600 transition-all text-white"
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-semibold text-slate-400">Your Message</label>
              <textarea
                id="message"
                required
                rows={4}
                className="w-full px-5 py-4 bg-dark-950 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600/50 focus:border-primary-600 transition-all text-white resize-none"
                placeholder="I'd like to talk about a project..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || isSent}
              className={`w-full group flex items-center justify-center gap-3 py-5 rounded-2xl font-bold text-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${isSent ? 'bg-green-600 text-white' : 'bg-primary-600 hover:bg-primary-500 text-white shadow-xl shadow-primary-500/20'
                }`}
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : isSent ? (
                'Message Sent Successfully!'
              ) : (
                <>
                  Send Message
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Decorative element inside the form card */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary-600/5 rounded-full blur-3xl pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
