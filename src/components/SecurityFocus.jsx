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
    <section id="focus" className="py-20 bg-[#0F1117] border-t border-[#262B38]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-6 w-1 bg-[#89B4FA] rounded-full"></div>
              <span className="font-mono text-xs text-[#89B4FA] tracking-widest uppercase font-semibold">02 // CORE DOMAINS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F0F2F5] tracking-tight">SECURITY FOCUS</h2>
          </div>
          <p className="text-xs sm:text-sm font-mono text-[#9BA3B4] max-w-md">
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
                className="p-6 rounded-xl bg-[#161922] border border-[#262B38] hover:border-[#89B4FA]/50 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-[0_4px_20px_rgba(137,180,250,0.08)]"
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-[#1C202C] border border-[#262B38] flex items-center justify-center text-[#89B4FA] group-hover:border-[#89B4FA]/40 group-hover:bg-[#89B4FA]/10 transition-all">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] text-[#9BA3B4] px-2 py-0.5 rounded bg-[#1C202C] border border-[#262B38]/80">
                      DOMAIN
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="font-mono font-bold text-base text-[#F0F2F5] group-hover:text-[#89B4FA] transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-xs text-[#9BA3B4] mt-1.5 leading-relaxed">
                      {area.description}
                    </p>
                  </div>

                  {/* Topic Chips */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {area.topics.map((topic, i) => (
                      <span 
                        key={i} 
                        className="px-2 py-1 rounded text-[11px] font-mono bg-[#1C202C] border border-[#262B38] text-[#F0F2F5] hover:border-[#89B4FA]/40 transition-colors"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[#262B38]/60 flex items-center justify-between text-[11px] font-mono text-[#9BA3B4]">
                  <span>{area.topics.length} Specializations</span>
                  <span className="text-[#89B4FA] group-hover:translate-x-0.5 transition-transform flex items-center">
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
