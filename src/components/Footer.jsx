import React from 'react';
import { Shield, Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#080A0F] border-t border-[#1F2937] py-12 relative font-mono text-xs text-[#8B949E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#1F2937]/60">
          
          {/* Brand & Identity */}
          <div className="space-y-1.5 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="font-bold text-sm text-[#E6EDF3] tracking-wide">
                SANJAM BHARDWAJ
              </span>
              <span className="text-[#00D9FF]">•</span>
              <span className="text-[#00D9FF]">Cybersecurity Portfolio</span>
            </div>
            <div className="text-xs text-[#8B949E]">
              Cybersecurity · Security Engineering · Linux · Networking
            </div>
            <div className="text-xs text-[#00E676] italic pt-1">
              "Stay curious. Stay secure."
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/sudosanjam"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#0D1117] border border-[#1F2937] text-[#8B949E] hover:text-[#00D9FF] hover:border-[#00D9FF]/40 transition-all"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href="https://www.linkedin.com/in/sanjambhardwaj/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#0D1117] border border-[#1F2937] text-[#8B949E] hover:text-[#00D9FF] hover:border-[#00D9FF]/40 transition-all"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href="mailto:sanjambhardwaj3@gmail.com"
              className="p-2.5 rounded-lg bg-[#0D1117] border border-[#1F2937] text-[#8B949E] hover:text-[#00D9FF] hover:border-[#00D9FF]/40 transition-all"
              aria-label="Email Contact"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-lg bg-[#0D1117] border border-[#1F2937] text-[#8B949E] hover:text-[#00D9FF] hover:border-[#00D9FF]/40 transition-all ml-2"
              aria-label="Scroll to top"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Copyright & Architecture notice */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8B949E]/70 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Sanjam Bhardwaj. Designed & engineered with security-first principles.
          </div>
          <div>
            Built with React & Tailwind CSS
          </div>
        </div>

      </div>
    </footer>
  );
}
