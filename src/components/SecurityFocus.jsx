import React from 'react';
import { Network, ShieldAlert, Terminal, Search, Cpu, Radio, ChevronRight } from 'lucide-react';
import { securityFocusAreas } from '../data/skills';

const iconMap = {
  Network: Network,
  ShieldAlert: ShieldAlert,
  Terminal: Terminal,
  Search: Search,
  Cpu: Cpu,
  Radio: Radio
};

export default function SecurityFocus() {
  return (
    <section id="focus" className="py-20 bg-[#080A0F] border-t border-[#1F2937]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-6 w-1 bg-[#00D9FF] rounded-full"></div>
              <span className="font-mono text-xs text-[#00D9FF] tracking-widest uppercase font-semibold">02 // CORE DOMAINS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#E6EDF3] tracking-tight">SECURITY FOCUS</h2>
          </div>
          <p className="text-xs sm:text-sm font-mono text-[#8B949E] max-w-md">
            Architected around practical security understanding, systems analysis, and offensive/defensive methodologies.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityFocusAreas.map((area) => {
            const IconComponent = iconMap[area.icon] || ShieldAlert;
            return (
              <div 
                key={area.id}
                className="p-6 rounded-xl bg-[#0D1117] border border-[#1F2937] hover:border-[#00D9FF]/50 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-[0_4px_20px_rgba(0,217,255,0.08)]"
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-[#111820] border border-[#1F2937] flex items-center justify-center text-[#00D9FF] group-hover:border-[#00D9FF]/40 group-hover:bg-[#00D9FF]/10 transition-all">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] text-[#8B949E] px-2 py-0.5 rounded bg-[#111820] border border-[#1F2937]/80">
                      DOMAIN
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="font-mono font-bold text-base text-[#E6EDF3] group-hover:text-[#00D9FF] transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-xs text-[#8B949E] mt-1.5 leading-relaxed">
                      {area.description}
                    </p>
                  </div>

                  {/* Topic Chips */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {area.topics.map((topic, i) => (
                      <span 
                        key={i} 
                        className="px-2 py-1 rounded text-[11px] font-mono bg-[#111820] border border-[#1F2937] text-[#E6EDF3] hover:border-[#00D9FF]/40 transition-colors"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[#1F2937]/60 flex items-center justify-between text-[11px] font-mono text-[#8B949E]">
                  <span>{area.topics.length} Specializations</span>
                  <span className="text-[#00D9FF] group-hover:translate-x-0.5 transition-transform flex items-center">
                    Active <ChevronRight className="w-3 h-3 ml-0.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
