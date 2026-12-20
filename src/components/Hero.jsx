import React from 'react';
import { ArrowRight, Mail, Radio } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import Terminal from './Terminal';

export default function Hero({ onNavigate }) {
  const scrollTo = (id) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="home" className="relative min-h-[85vh] pt-24 sm:pt-32 pb-12 sm:pb-16 flex items-center justify-center bg-grid-pattern overflow-x-clip">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#89B4FA]/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Clean Core Identity */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Minimalist Top Status Pill */}
            <div className="flex justify-center sm:justify-start">
              <div className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 px-3 py-1.5 rounded-full bg-[#161922] border border-[#262B38] text-[10px] sm:text-xs font-mono max-w-full text-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#94E2D5] animate-pulse flex-shrink-0"></span>
                <span className="text-[#F0F2F5] font-medium">B.TECH CSE (IoT · CYBERSEC · BCT)</span>
                <span className="text-[#9BA3B4] hidden xs:inline">•</span>
                <span className="text-[#89B4FA]">SECURITY ENGINEERING</span>
              </div>
            </div>

            {/* Main Headline with Aesthetic Portrait */}
            <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-5 pt-1 text-center sm:text-left">
              <div className="flex flex-col items-center justify-between flex-shrink-0 w-28 sm:w-32">
                <div className="w-full h-1 rounded-full bg-gradient-to-r from-[#89B4FA] to-[#94E2D5] opacity-80 mb-2"></div>
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border border-[#262B38] bg-[#161922] shadow-[0_8px_30px_rgba(137,180,250,0.12)] ring-1 ring-white/10">
                  <img
                    src="/images/profile.jpg"
                    alt="Sanjam Bhardwaj"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="w-full h-1 rounded-full bg-gradient-to-r from-[#94E2D5] to-[#89B4FA] opacity-80 mt-2"></div>
              </div>
              <div className="space-y-1.5 flex flex-col justify-center">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F0F2F5] leading-none">
                  SANJAM <span className="text-[#89B4FA] drop-shadow-[0_0_25px_rgba(137,180,250,0.3)]">BHARDWAJ</span>
                </h1>
                <div className="text-xl sm:text-2xl font-bold text-[#F0F2F5] pt-0.5">
                  Cybersecurity Enthusiast & IT Student
                </div>
                <div className="text-sm sm:text-base font-mono text-[#9BA3B4] font-medium">
                  Security Engineering · Linux & Bash · Networking & DBMS · Python
                </div>
              </div>
            </div>

            {/* Tagline & Concept Narrative */}
            <div className="space-y-2 border-l-2 border-[#89B4FA]/40 pl-4 py-1">
              <p className="text-sm sm:text-base font-mono text-[#89B4FA] font-medium">
                "Building, breaking, analyzing and securing systems."
              </p>
              <p className="text-sm sm:text-base text-[#9BA3B4] leading-relaxed">
                Exploring cybersecurity, secure systems, Linux, networking, and software development while building practical security-focused projects.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#89B4FA] text-[#0F1117] font-mono font-bold text-sm hover:bg-[#89B4FA]/90 hover:shadow-[0_0_20px_rgba(137,180,250,0.4)] transition-all cursor-pointer"
              >
                <span>VIEW PROJECTS</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="mailto:sanjambhardwaj3@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#161922] border border-[#262B38] text-[#F0F2F5] font-mono text-sm hover:border-[#89B4FA]/60 hover:text-[#89B4FA] hover:bg-[#1C202C] transition-all"
              >
                <Mail className="w-4 h-4 text-[#89B4FA]" />
                <span>CONTACT ME</span>
              </a>
            </div>

            {/* Social Channels & Quick Info */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-3 pt-4 border-t border-[#262B38]/80 text-xs font-mono text-[#9BA3B4]">
              <a 
                href="https://github.com/sudosanjam" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#89B4FA] transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-[#89B4FA]" />
                <span>github.com/sudosanjam</span>
              </a>

              <a 
                href="https://www.linkedin.com/in/sanjambhardwaj/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#89B4FA] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-[#89B4FA]" />
                <span>linkedin/sanjambhardwaj</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Terminal Sandbox */}
          <div className="lg:col-span-5 w-full flex flex-col justify-center">
            <Terminal />
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-[#9BA3B4] px-1">
              <span className="flex items-center gap-1.5">
                <Radio className="w-3 h-3 text-[#94E2D5] animate-pulse" />
                TELEMETRY: ACTIVE
              </span>
              <span>NO TRACKING / NO COOKIES</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
