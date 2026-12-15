import React from 'react';
import { ExternalLink, FolderGit2, Star, GitFork, ShieldCheck } from 'lucide-react';
import { GithubIcon } from './Icons';

const FEATURED_REPOS = [
  {
    name: "LANShare",
    url: "https://github.com/sudosanjam/LANShare",
    description: "Fast, privacy-focused, zero-cloud local-network sharing utility for Windows and LAN devices with real-time WebSocket sync and system tray controls.",
    tech: ["Python", "FastAPI", "WebSockets", "SQLite (WAL)"],
    tag: "Local-First LAN",
    badge: "Latest"
  },
  {
    name: "Morphix",
    url: "https://github.com/sudosanjam/Morphix",
    description: "Universal offline file conversion, optimization, and document processing suite with PDF Dark Mode, Web GUI, and CLI.",
    tech: ["Python 3", "FastAPI", "Pillow", "pypdf"],
    tag: "Offline Suite",
    badge: "Web GUI & CLI"
  },
  {
    name: "Vault",
    url: "https://github.com/sudosanjam/Vault",
    description: "Local-first personal knowledge graph system storing notes as plaintext Markdown with YAML frontmatter and zero cloud dependencies.",
    tech: ["TypeScript", "React", "Python", "Markdown"],
    tag: "Knowledge Graph",
    badge: "Local-First"
  },
  {
    name: "wireless-analyzer",
    url: "https://github.com/sudosanjam/wireless-analyzer",
    description: "Kali Linux-first passive wireless signal observation & environmental analysis platform featuring a 100% offline-first local web dashboard.",
    tech: ["Python 3.11+", "Kali Linux", "Wi-Fi 802.11"],
    tag: "Wireless Platform",
    badge: "New Release"
  },
  {
    name: "Alpha",
    url: "https://github.com/sudosanjam/Alpha",
    description: "Termux-native rootless wireless observation & environmental awareness platform for Android utilizing Termux:API and temporal contact tracking.",
    tech: ["Python 3.10+", "Android", "Termux:API", "802.11"],
    tag: "Rootless Wireless",
    badge: "Android Platform"
  },
  {
    name: "DeauthDetector",
    url: "https://github.com/sudosanjam/DeauthDetector",
    description: "Real-time 802.11 Deauth & Disassociation attack detector for Kali Linux powered by an Isolation Forest Machine Learning anomaly engine.",
    tech: ["Python", "Machine Learning", "802.11 Monitor Mode"],
    tag: "ML Sentinel",
    badge: "ML Defense"
  },
  {
    name: "tp-driver",
    url: "https://github.com/sudosanjam/tp-driver",
    description: "Automated driver and rolling kernel upgrade synchronization suite for TP-Link Archer T2U AC600 wireless adapters on Kali Linux & Debian.",
    tech: ["Bash", "DKMS", "Kernel Modules", "APT Hooks"],
    tag: "Driver Suite",
    badge: "1-Click Fix"
  },
  {
    name: "kali-setup",
    url: "https://github.com/sudosanjam/kali-setup",
    description: "Modular, battle-tested setup script designed to automate Kali Linux post-installation, developer environments, pivoting tooling, and security toolchains.",
    tech: ["Bash", "Kali Linux", "Docker", "Binary RE"],
    tag: "Post-Install",
    badge: "Modular CLI"
  },
  {
    name: "Kali-osint",
    url: "https://github.com/sudosanjam/Kali-osint",
    description: "Automated, PEP 668-compliant Open Source Intelligence installer & manager for Kali Linux with an interactive API Key Configuration Wizard.",
    tech: ["Python", "Bash", "OSINT", "PEP 668"],
    tag: "Recon & OSINT",
    badge: "2025–2026 Arsenal"
  },
  {
    name: "nethunter-rootless",
    url: "https://github.com/sudosanjam/nethunter-rootless",
    description: "Setup scripts and environment optimization utilities for deploying rootless Kali NetHunter inside PRoot containers on Android devices.",
    tech: ["Bash", "Kali NetHunter", "Android", "KeX GUI"],
    tag: "Mobile Pentesting",
    badge: "PRoot Desktop"
  },
  {
    name: "Termux-Setup",
    url: "https://github.com/sudosanjam/Termux-Setup",
    description: "Automated baseline installer configuring a complete, non-root workstation on Android for cybersecurity, scripting, and mobile development.",
    tech: ["Shell / Bash", "Linux", "C/C++ Toolchains", "proot-distro"],
    tag: "Mobile Linux",
    badge: "Non-Root Dev"
  }
];

export default function GithubSection() {
  return (
    <section id="github" className="py-20 bg-[#0F1117] border-t border-[#262B38]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-6 w-1 bg-[#89B4FA] rounded-full"></div>
              <span className="font-mono text-xs text-[#89B4FA] tracking-widest uppercase font-semibold">10 // SOURCE CODE & SCRIPTS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F0F2F5] tracking-tight">GITHUB & OPEN SOURCE</h2>
          </div>
          
          <a
            href="https://github.com/sudosanjam"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#89B4FA] text-[#0F1117] font-mono font-bold text-xs hover:bg-[#89B4FA]/90 transition-all shadow-[0_0_15px_rgba(137,180,250,0.25)] cursor-pointer"
          >
            <GithubIcon className="w-4 h-4" />
            <span>VIEW ALL ON GITHUB →</span>
          </a>
        </div>

        {/* GitHub Profile Banner */}
        <div className="mb-8 p-6 rounded-xl bg-[#161922] border border-[#262B38] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-[#89B4FA]/40 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#1C202C] border-2 border-[#89B4FA]/40 flex items-center justify-center text-[#89B4FA]">
              <GithubIcon className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-mono font-bold text-lg text-[#F0F2F5]">sudosanjam</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#94E2D5]/10 border border-[#94E2D5]/30 text-[#94E2D5]">
                  Public Profile
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#89B4FA]/10 border border-[#89B4FA]/30 text-[#89B4FA]">
                  {FEATURED_REPOS.length} Repositories
                </span>
              </div>
              <div className="text-xs text-[#89B4FA] font-mono">
                Cybersecurity enthusiast & IT student | Security Engineering
              </div>
              <div className="text-xs text-[#9BA3B4] font-mono">
                Linux & Bash · Python · Networking & DBMS · Building, breaking & securing systems
              </div>
            </div>
          </div>

          <a
            href="https://github.com/sudosanjam"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded bg-[#1C202C] border border-[#262B38] text-xs font-mono text-[#F0F2F5] hover:text-[#89B4FA] hover:border-[#89B4FA]/50 transition-all flex items-center gap-2"
          >
            <span>github.com/sudosanjam</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Verified Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED_REPOS.map((repo, idx) => (
            <div 
              key={idx}
              className="p-5 sm:p-6 rounded-xl bg-[#161922] border border-[#262B38] hover:border-[#89B4FA]/50 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-[0_4px_20px_rgba(137,180,250,0.08)]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-[#262B38]">
                  <div className="flex items-center gap-2 font-mono font-bold text-sm text-[#89B4FA]">
                    <FolderGit2 className="w-4 h-4 text-[#89B4FA]" />
                    <span className="group-hover:underline">{repo.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#94E2D5] px-2 py-0.5 rounded bg-[#1C202C] border border-[#94E2D5]/30">
                    {repo.badge}
                  </span>
                </div>

                <p className="text-xs text-[#9BA3B4] leading-relaxed">
                  {repo.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {repo.tech.map((t, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#1C202C] border border-[#262B38] text-[#F0F2F5]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#262B38]/60 flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#9BA3B4]">{repo.tag}</span>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#89B4FA] hover:underline"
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
