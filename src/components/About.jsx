import React from 'react';
import { Shield, Terminal, Network, Cpu, CheckCircle2, Binary, Database, Code, Globe, Lock } from 'lucide-react';

const HIGHLIGHT_POINTS = [
  { icon: Shield, text: "Security Engineering, Ethical Hacking, Secure Systems & Applied Cryptography" },
  { icon: Terminal, text: "Linux administration, Bash automation, system utilities, logs, processes & permissions" },
  { icon: Network, text: "Computer Networks, TCP/IP, DNS, DHCP, HTTP/HTTPS, TLS & routing protocols" },
  { icon: Code, text: "Building security tools & automation scripts using Python and Bash" },
  { icon: Lock, text: "Threat Hunting, Digital Forensics, Incident Response & Malware Analysis" },
  { icon: Globe, text: "Packet analysis & network debugging using Wireshark and tcpdump" },
  { icon: Database, text: "Strong foundation in DBMS, SQL, and backend technologies" },
  { icon: Cpu, text: "Embedded systems & security-oriented hardware research using ESP32 & microcontrollers" }
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#0F1117] border-t border-[#262B38]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="h-6 w-1 bg-[#89B4FA] rounded-full"></div>
          <span className="font-mono text-xs text-[#89B4FA] tracking-widest uppercase font-semibold">01 // PROFILE OVERVIEW</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F0F2F5] tracking-tight">ABOUT ME</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Narrative Card */}
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-xl bg-[#161922] border border-[#262B38] space-y-6 flex flex-col justify-between hover:border-[#89B4FA]/30 transition-all">
            <div className="space-y-4">
              <div className="font-mono text-xs text-[#89B4FA] flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                <span>SYSTEM_IDENTITY: SANJAM_BHARDWAJ</span>
              </div>
              
              <p className="text-base sm:text-lg text-[#F0F2F5] leading-relaxed">
                I am a cybersecurity enthusiast and security engineering student with a deep passion for understanding, building, and securing complex digital systems. My technical focus spans practical offensive and defensive security, network protocol analysis, Linux environments, database architectures, and hardware security.
              </p>
              
              <p className="text-sm sm:text-base text-[#9BA3B4] leading-relaxed">
                I explore systems from the ground up — from Linux internals, kernel drivers, and network sockets to automated threat detection, machine-learning sentinels, and embedded microcontroller firmware.
              </p>
            </div>

            {/* Structured Highlight Facets */}
            <div className="pt-2">
              <div className="text-xs font-mono text-[#89B4FA] uppercase tracking-wider mb-3">Key Technical Focus Areas</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {HIGHLIGHT_POINTS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#1C202C] border border-[#262B38] text-xs font-mono text-[#F0F2F5]">
                      <Icon className="w-4 h-4 text-[#89B4FA] flex-shrink-0 mt-0.5" />
                      <span className="leading-snug">{item.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Philosophy quote */}
            <div className="pt-4 border-t border-[#262B38] flex items-center justify-between font-mono text-xs text-[#9BA3B4]">
              <span className="text-[#94E2D5] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#94E2D5]"></span>
                CORE DISCIPLINE: SYSTEMS, SECURITY & SOFTWARE
              </span>
              <span className="text-[#89B4FA]">NO SHORTCUTS</span>
            </div>
          </div>

          {/* Quick Pillar Breakdown Card */}
          <div className="lg:col-span-4 p-6 rounded-xl bg-[#161922] border border-[#262B38] flex flex-col justify-between space-y-4 hover:border-[#89B4FA]/30 transition-all">
            <div className="space-y-3">
              <div className="font-mono text-xs text-[#89B4FA] flex items-center gap-2 pb-2 border-b border-[#262B38]">
                <Shield className="w-4 h-4" />
                <span>CORE PILLARS</span>
              </div>
              
              <div className="space-y-2.5 text-xs font-mono text-[#F0F2F5]">
                <div className="p-2.5 rounded bg-[#1C202C] border border-[#262B38] flex items-center justify-between">
                  <span>Cybersecurity & VAPT</span>
                  <span className="text-[#89B4FA]">Primary</span>
                </div>
                <div className="p-2.5 rounded bg-[#1C202C] border border-[#262B38] flex items-center justify-between">
                  <span>Linux & System Administration</span>
                  <span className="text-[#89B4FA]">Primary</span>
                </div>
                <div className="p-2.5 rounded bg-[#1C202C] border border-[#262B38] flex items-center justify-between">
                  <span>Networking & Packet Inspection</span>
                  <span className="text-[#89B4FA]">Primary</span>
                </div>
                <div className="p-2.5 rounded bg-[#1C202C] border border-[#262B38] flex items-center justify-between">
                  <span>Python & Bash Automation</span>
                  <span className="text-[#94E2D5]">Engineering</span>
                </div>
                <div className="p-2.5 rounded bg-[#1C202C] border border-[#262B38] flex items-center justify-between">
                  <span>DBMS, SQL & Backend</span>
                  <span className="text-[#94E2D5]">Foundation</span>
                </div>
                <div className="p-2.5 rounded bg-[#1C202C] border border-[#262B38] flex items-center justify-between">
                  <span>Hardware & Wireless Security</span>
                  <span className="text-[#9BA3B4]">Research</span>
                </div>
                <div className="p-2.5 rounded bg-[#1C202C] border border-[#262B38] flex items-center justify-between">
                  <span>C / C++ / Java / JavaScript</span>
                  <span className="text-[#9BA3B4]">Languages</span>
                </div>
              </div>
            </div>

            <div className="text-[11px] font-mono text-[#9BA3B4] pt-2 border-t border-[#262B38]">
              Security-driven exploration via hands-on builds and labs.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
