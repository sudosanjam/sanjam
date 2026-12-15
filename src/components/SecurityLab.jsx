import React from 'react';
import { Terminal, Cpu, Radio, Shield, Activity, HardDrive, Wifi, Server, Check } from 'lucide-react';
import { securityLabData } from '../data/lab';
import HardwareMap from './HardwareMap';

export default function SecurityLab() {
  return (
    <section id="lab" className="py-20 bg-[#0F1117] border-t border-[#262B38]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-6 w-1 bg-[#89B4FA] rounded-full"></div>
              <span className="font-mono text-xs text-[#89B4FA] tracking-widest uppercase font-semibold">06 // RESEARCH ENVIRONMENT</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F0F2F5] tracking-tight">SECURITY LAB</h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#94E2D5]/10 border border-[#94E2D5]/30 text-xs font-mono text-[#94E2D5]">
              <span className="w-2 h-2 rounded-full bg-[#94E2D5] animate-pulse"></span>
              <span>LAB STATUS: {securityLabData.status}</span>
            </div>
          </div>
        </div>

        {/* 4 Environment Quadrants */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          
          {/* Software Environment */}
          <div className="p-5 rounded-xl bg-[#161922] border border-[#262B38] space-y-3 hover:border-[#89B4FA]/40 transition-all">
            <div className="flex items-center gap-2 pb-2 border-b border-[#262B38]">
              <Terminal className="w-4 h-4 text-[#89B4FA]" />
              <h3 className="font-mono font-bold text-xs tracking-wider text-[#F0F2F5]">SOFTWARE ENVIRONMENT</h3>
            </div>
            <div className="space-y-1.5 text-xs font-mono text-[#9BA3B4]">
              {securityLabData.softwareEnvironment.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[#F0F2F5]">
                  <span className="w-1 h-1 rounded-full bg-[#89B4FA]"></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hardware */}
          <div className="p-5 rounded-xl bg-[#161922] border border-[#262B38] space-y-3 hover:border-[#89B4FA]/40 transition-all">
            <div className="flex items-center gap-2 pb-2 border-b border-[#262B38]">
              <Cpu className="w-4 h-4 text-[#89B4FA]" />
              <h3 className="font-mono font-bold text-xs tracking-wider text-[#F0F2F5]">HARDWARE LAB</h3>
            </div>
            <div className="space-y-1.5 text-xs font-mono text-[#9BA3B4]">
              {securityLabData.hardware.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[#F0F2F5]">
                  <span className="w-1 h-1 rounded-full bg-[#94E2D5]"></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Wireless Protocols */}
          <div className="p-5 rounded-xl bg-[#161922] border border-[#262B38] space-y-3 hover:border-[#89B4FA]/40 transition-all">
            <div className="flex items-center gap-2 pb-2 border-b border-[#262B38]">
              <Radio className="w-4 h-4 text-[#89B4FA]" />
              <h3 className="font-mono font-bold text-xs tracking-wider text-[#F0F2F5]">WIRELESS PROTOCOLS</h3>
            </div>
            <div className="space-y-1.5 text-xs font-mono text-[#9BA3B4]">
              {securityLabData.wireless.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[#F0F2F5]">
                  <span className="w-1 h-1 rounded-full bg-[#89B4FA]"></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Research Domains */}
          <div className="p-5 rounded-xl bg-[#161922] border border-[#262B38] space-y-3 hover:border-[#89B4FA]/40 transition-all">
            <div className="flex items-center gap-2 pb-2 border-b border-[#262B38]">
              <Shield className="w-4 h-4 text-[#89B4FA]" />
              <h3 className="font-mono font-bold text-xs tracking-wider text-[#F0F2F5]">RESEARCH DOMAINS</h3>
            </div>
            <div className="space-y-1.5 text-xs font-mono text-[#9BA3B4]">
              {securityLabData.researchDomains.slice(0, 5).map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[#F0F2F5]">
                  <span className="w-1 h-1 rounded-full bg-[#94E2D5]"></span>
                  <span>{item}</span>
                </div>
              ))}
              <div className="text-[10px] text-[#9BA3B4] italic pl-2.5">+ More active areas</div>
            </div>
          </div>

        </div>

        {/* Embedded Hardware Tree Visual */}
        <HardwareMap />

      </div>
    </section>
  );
}
