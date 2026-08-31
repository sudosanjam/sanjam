import React from 'react';
import { Shield, Terminal, Network, Cpu, CheckCircle2, Binary } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#080A0F] border-t border-[#1F2937]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="h-6 w-1 bg-[#00D9FF] rounded-full"></div>
          <span className="font-mono text-xs text-[#00D9FF] tracking-widest uppercase font-semibold">01 // PROFILE OVERVIEW</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#E6EDF3] tracking-tight">ABOUT ME</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Narrative Card */}
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-xl bg-[#0D1117] border border-[#1F2937] space-y-5 flex flex-col justify-between hover:border-[#00D9FF]/30 transition-all">
            <div className="space-y-4">
              <div className="font-mono text-xs text-[#00D9FF] flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                <span>SYSTEM_IDENTITY: SANJAM_BHARDWAJ</span>
              </div>
              
              <p className="text-base sm:text-lg text-[#E6EDF3] leading-relaxed">
                I am a cybersecurity-focused technology student with a strong interest in security engineering, networking, Linux and practical security research. My work spans security concepts, ethical hacking, vulnerability analysis, security automation, IoT security and hands-on experimentation with software and hardware.
              </p>
              
              <p className="text-sm sm:text-base text-[#8B949E] leading-relaxed">
                I enjoy understanding systems from the ground up — from Linux environments and network protocols to wireless technologies, security tooling and embedded devices.
              </p>
            </div>

            {/* Philosophy quote */}
            <div className="pt-4 border-t border-[#1F2937] flex items-center justify-between font-mono text-xs text-[#8B949E]">
              <span className="text-[#00E676] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#00E676]"></span>
                CORE DISCIPLINE: SYSTEMS & SECURITY
              </span>
              <span>NO SHORTCUTS</span>
            </div>
          </div>

          {/* Quick Pillar Breakdown Card */}
          <div className="lg:col-span-4 p-6 rounded-xl bg-[#0D1117] border border-[#1F2937] flex flex-col justify-between space-y-4 hover:border-[#00D9FF]/30 transition-all">
            <div className="space-y-3">
              <div className="font-mono text-xs text-[#00D9FF] flex items-center gap-2 pb-2 border-b border-[#1F2937]">
                <Shield className="w-4 h-4" />
                <span>CORE PILLARS</span>
              </div>
              
              <div className="space-y-2.5 text-xs font-mono text-[#E6EDF3]">
                <div className="p-2.5 rounded bg-[#111820] border border-[#1F2937] flex items-center justify-between">
                  <span>Cybersecurity & VAPT</span>
                  <span className="text-[#00D9FF]">Primary</span>
                </div>
                <div className="p-2.5 rounded bg-[#111820] border border-[#1F2937] flex items-center justify-between">
                  <span>Linux & Systems Administration</span>
                  <span className="text-[#00D9FF]">Primary</span>
                </div>
                <div className="p-2.5 rounded bg-[#111820] border border-[#1F2937] flex items-center justify-between">
                  <span>Computer Networking & Protocols</span>
                  <span className="text-[#00D9FF]">Primary</span>
                </div>
                <div className="p-2.5 rounded bg-[#111820] border border-[#1F2937] flex items-center justify-between">
                  <span>Hardware & Wireless Security</span>
                  <span className="text-[#00E676]">Research</span>
                </div>
                <div className="p-2.5 rounded bg-[#111820] border border-[#1F2937] flex items-center justify-between">
                  <span>Python & Bash Scripting</span>
                  <span className="text-[#8B949E]">Tooling</span>
                </div>
              </div>
            </div>

            <div className="text-[11px] font-mono text-[#8B949E] pt-2 border-t border-[#1F2937]">
              Security-driven exploration via hands-on labs.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
