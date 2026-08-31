import React from 'react';
import { Terminal, Cpu, Radio, Shield, Activity, HardDrive, Wifi, Server, Check } from 'lucide-react';
import { securityLabData } from '../data/lab';
import HardwareMap from './HardwareMap';

export default function SecurityLab() {
  return (
    <section id="lab" className="py-20 bg-[#080A0F] border-t border-[#1F2937]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-6 w-1 bg-[#00D9FF] rounded-full"></div>
              <span className="font-mono text-xs text-[#00D9FF] tracking-widest uppercase font-semibold">06 // RESEARCH ENVIRONMENT</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#E6EDF3] tracking-tight">SECURITY LAB</h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#00E676]/10 border border-[#00E676]/30 text-xs font-mono text-[#00E676]">
              <span className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse"></span>
              <span>LAB STATUS: {securityLabData.status}</span>
            </div>
          </div>
        </div>

        {/* 4 Environment Quadrants */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          
          {/* Software Environment */}
          <div className="p-5 rounded-xl bg-[#0D1117] border border-[#1F2937] space-y-3 hover:border-[#00D9FF]/40 transition-all">
            <div className="flex items-center gap-2 pb-2 border-b border-[#1F2937]">
              <Terminal className="w-4 h-4 text-[#00D9FF]" />
              <h3 className="font-mono font-bold text-xs tracking-wider text-[#E6EDF3]">SOFTWARE ENVIRONMENT</h3>
            </div>
            <div className="space-y-1.5 text-xs font-mono text-[#8B949E]">
              {securityLabData.softwareEnvironment.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[#E6EDF3]">
                  <span className="w-1 h-1 rounded-full bg-[#00D9FF]"></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hardware */}
          <div className="p-5 rounded-xl bg-[#0D1117] border border-[#1F2937] space-y-3 hover:border-[#00D9FF]/40 transition-all">
            <div className="flex items-center gap-2 pb-2 border-b border-[#1F2937]">
              <Cpu className="w-4 h-4 text-[#00D9FF]" />
              <h3 className="font-mono font-bold text-xs tracking-wider text-[#E6EDF3]">HARDWARE LAB</h3>
            </div>
            <div className="space-y-1.5 text-xs font-mono text-[#8B949E]">
              {securityLabData.hardware.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[#E6EDF3]">
                  <span className="w-1 h-1 rounded-full bg-[#00E676]"></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Wireless Protocols */}
          <div className="p-5 rounded-xl bg-[#0D1117] border border-[#1F2937] space-y-3 hover:border-[#00D9FF]/40 transition-all">
            <div className="flex items-center gap-2 pb-2 border-b border-[#1F2937]">
              <Radio className="w-4 h-4 text-[#00D9FF]" />
              <h3 className="font-mono font-bold text-xs tracking-wider text-[#E6EDF3]">WIRELESS PROTOCOLS</h3>
            </div>
            <div className="space-y-1.5 text-xs font-mono text-[#8B949E]">
              {securityLabData.wireless.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[#E6EDF3]">
                  <span className="w-1 h-1 rounded-full bg-[#00D9FF]"></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Research Domains */}
          <div className="p-5 rounded-xl bg-[#0D1117] border border-[#1F2937] space-y-3 hover:border-[#00D9FF]/40 transition-all">
            <div className="flex items-center gap-2 pb-2 border-b border-[#1F2937]">
              <Shield className="w-4 h-4 text-[#00D9FF]" />
              <h3 className="font-mono font-bold text-xs tracking-wider text-[#E6EDF3]">RESEARCH DOMAINS</h3>
            </div>
            <div className="space-y-1.5 text-xs font-mono text-[#8B949E]">
              {securityLabData.researchDomains.slice(0, 5).map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[#E6EDF3]">
                  <span className="w-1 h-1 rounded-full bg-[#00E676]"></span>
                  <span>{item}</span>
                </div>
              ))}
              <div className="text-[10px] text-[#8B949E] italic pl-2.5">+ More active areas</div>
            </div>
          </div>

        </div>

        {/* Embedded Hardware Tree Visual */}
        <HardwareMap />

      </div>
    </section>
  );
}
