import React from 'react';
import { ExternalLink, GitBranch, FolderGit2, Terminal, Code2, ShieldAlert } from 'lucide-react';
import { GithubIcon } from './Icons';

const FEATURED_REPOS = [
  {
    name: "Termux-Setup",
    url: "https://github.com/sudosanjam/Termux-Setup",
    description: "Automated configuration script and setup utilities for turning Termux on Android into a fully functional CLI security and dev workstation.",
    tech: ["Shell / Bash", "Linux", "Termux"],
    tag: "Mobile Linux"
  },
  {
    name: "Kali-osint",
    url: "https://github.com/sudosanjam/Kali-osint",
    description: "Open-source intelligence collection, passive reconnaissance helpers, and digital footprint aggregation tooling for Kali Linux.",
    tech: ["Python", "Bash", "OSINT"],
    tag: "Recon & OSINT"
  },
  {
    name: "nethunter-rootless",
    url: "https://github.com/sudosanjam/nethunter-rootless",
    description: "Setup scripts and environment optimization utilities for deploying rootless Kali NetHunter inside PRoot containers on Android devices.",
    tech: ["Bash", "Kali NetHunter", "Android"],
    tag: "Mobile Pentesting"
  }
];

export default function GithubSection() {
  return (
    <section id="github" className="py-20 bg-[#080A0F] border-t border-[#1F2937]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-6 w-1 bg-[#00D9FF] rounded-full"></div>
              <span className="font-mono text-xs text-[#00D9FF] tracking-widest uppercase font-semibold">10 // SOURCE CODE & SCRIPTS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#E6EDF3] tracking-tight">GITHUB & OPEN SOURCE</h2>
          </div>
          
          <a
            href="https://github.com/sudosanjam"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#00D9FF] text-[#080A0F] font-mono font-bold text-xs hover:bg-[#00D9FF]/90 transition-all shadow-[0_0_15px_rgba(0,217,255,0.25)]"
          >
            <GithubIcon className="w-4 h-4" />
            <span>VIEW ALL ON GITHUB →</span>
          </a>
        </div>

        {/* GitHub Profile Banner */}
        <div className="mb-8 p-6 rounded-xl bg-[#0D1117] border border-[#1F2937] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-[#00D9FF]/40 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#111820] border-2 border-[#00D9FF]/40 flex items-center justify-center text-[#00D9FF]">
              <GithubIcon className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-mono font-bold text-lg text-[#E6EDF3]">sudosanjam</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#00E676]/10 border border-[#00E676]/30 text-[#00E676]">
                  Public Profile
                </span>
              </div>
              <div className="text-xs text-[#00D9FF] font-mono">
                Cybersecurity enthusiast & IT student
              </div>
              <div className="text-xs text-[#8B949E] font-mono">
                Linux & Bash · Python · Networking & DBMS · Security Engineering
              </div>
            </div>
          </div>

          <a
            href="https://github.com/sudosanjam"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded bg-[#111820] border border-[#1F2937] text-xs font-mono text-[#E6EDF3] hover:text-[#00D9FF] hover:border-[#00D9FF]/50 transition-all flex items-center gap-2"
          >
            <span>github.com/sudosanjam</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Verified Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURED_REPOS.map((repo, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-xl bg-[#0D1117] border border-[#1F2937] hover:border-[#00D9FF]/50 transition-all duration-300 flex flex-col justify-between group shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-[#1F2937]">
                  <div className="flex items-center gap-2 font-mono font-bold text-sm text-[#00D9FF]">
                    <FolderGit2 className="w-4 h-4 text-[#00D9FF]" />
                    <span className="group-hover:underline">{repo.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#8B949E] px-2 py-0.5 rounded bg-[#111820]">
                    {repo.tag}
                  </span>
                </div>

                <p className="text-xs text-[#8B949E] leading-relaxed">
                  {repo.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {repo.tech.map((t, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#111820] border border-[#1F2937] text-[#E6EDF3]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#1F2937]/60">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-xs font-mono text-[#00D9FF] hover:underline"
                >
                  <span>Inspect repository</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
