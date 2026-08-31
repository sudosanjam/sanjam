import React from 'react';
import { Mail, MessageSquare, Shield, Terminal, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-[#080A0F] border-t border-[#1F2937]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="h-6 w-1 bg-[#00D9FF] rounded-full"></div>
          <span className="font-mono text-xs text-[#00D9FF] tracking-widest uppercase font-semibold">11 // COMMUNICATIONS</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#E6EDF3] tracking-tight">LET'S CONNECT</h2>
        </div>

        {/* Contact Container */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#0D1117] border border-[#1F2937] space-y-8 relative overflow-hidden shadow-2xl">
          
          {/* Subtle Cyber Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00D9FF] to-transparent"></div>

          {/* Core Copy */}
          <div className="max-w-3xl space-y-4">
            <p className="text-base sm:text-lg text-[#E6EDF3] leading-relaxed">
              Interested in cybersecurity, security engineering, collaboration, research, or simply want to get in touch? Feel free to reach out.
            </p>
            
            <p className="text-sm text-[#8B949E] leading-relaxed border-l-2 border-[#00D9FF]/40 pl-4 py-1">
              Everything you need to know about my technical background, experience, projects and certifications is available throughout this portfolio. If you'd like a traditional CV, contact me directly and I'll be happy to provide one.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            
            {/* Email Button */}
            <a
              href="mailto:sanjambhardwaj3@gmail.com"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#00D9FF] text-[#080A0F] font-mono font-bold text-sm hover:bg-[#00D9FF]/90 shadow-[0_0_20px_rgba(0,217,255,0.3)] transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>EMAIL ME</span>
            </a>

            {/* LinkedIn Button */}
            <a
              href="https://www.linkedin.com/in/sanjambhardwaj/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#111820] border border-[#1F2937] text-[#E6EDF3] font-mono font-semibold text-sm hover:border-[#00D9FF]/50 hover:text-[#00D9FF] hover:bg-[#111820]/80 transition-all"
            >
              <LinkedinIcon className="w-4 h-4 text-[#00D9FF]" />
              <span>LINKEDIN</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8B949E]" />
            </a>

            {/* GitHub Button */}
            <a
              href="https://github.com/sudosanjam"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#111820] border border-[#1F2937] text-[#E6EDF3] font-mono font-semibold text-sm hover:border-[#00D9FF]/50 hover:text-[#00D9FF] hover:bg-[#111820]/80 transition-all"
            >
              <GithubIcon className="w-4 h-4 text-[#00D9FF]" />
              <span>GITHUB</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8B949E]" />
            </a>

          </div>

          {/* Operational Status Footer */}
          <div className="pt-6 border-t border-[#1F2937] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[#8B949E]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse"></span>
              <span className="text-[#E6EDF3]">COMMUNICATION CHANNELS OPEN</span>
            </div>
            <span>RESPONSE WINDOW: 24–48 HOURS</span>
          </div>

        </div>

      </div>
    </section>
  );
}
