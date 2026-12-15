import React from 'react';
import { Activity, ShieldAlert, Terminal, Crosshair, Code2, Cpu, Check, Terminal as PromptIcon } from 'lucide-react';
import { securityArsenal } from '../data/skills';

const iconMap = {
  Activity: Activity,
  ShieldAlert: ShieldAlert,
  Terminal: Terminal,
  Crosshair: Crosshair,
  Code2: Code2,
  Cpu: Cpu
};

export default function SecurityArsenal() {
  return (
    <section id="arsenal" className="py-20 bg-[#0F1117] border-t border-[#262B38]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-6 w-1 bg-[#89B4FA] rounded-full"></div>
              <span className="font-mono text-xs text-[#89B4FA] tracking-widest uppercase font-semibold">03 // TOOLING & ENVIRONMENT</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F0F2F5] tracking-tight">SECURITY ARSENAL</h2>
          </div>
          <div className="text-xs font-mono text-[#9BA3B4] bg-[#161922] border border-[#262B38] px-3 py-1.5 rounded-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#89B4FA]"></span>
            <span>HANDS-ON TOOLCHAIN & ENVIRONMENTS</span>
          </div>
        </div>

        {/* Grouped Arsenal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityArsenal.map((group, idx) => {
            const IconComponent = iconMap[group.icon] || Terminal;
            const isProgramming = group.category.includes("PROGRAMMING");

            return (
              <div 
                key={idx}
                className={`p-6 rounded-xl bg-[#161922] border transition-all duration-300 flex flex-col justify-between ${
                  isProgramming 
                    ? 'border-[#89B4FA]/40 shadow-[0_0_15px_rgba(137,180,250,0.08)] bg-gradient-to-b from-[#161922] to-[#1C202C]' 
                    : 'border-[#262B38] hover:border-[#89B4FA]/40'
                }`}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-[#262B38]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded bg-[#1C202C] border border-[#262B38] flex items-center justify-center text-[#89B4FA]">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <h3 className="font-mono font-bold text-sm tracking-wider text-[#F0F2F5]">
                        {group.category}
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono text-[#9BA3B4]">
                      {group.tools.length} UTILITIES
                    </span>
                  </div>

                  {/* Supporting capability note for programming */}
                  {group.note && (
                    <div className="mt-3 text-[11px] font-mono text-[#89B4FA] bg-[#89B4FA]/10 border border-[#89B4FA]/30 px-2.5 py-1 rounded">
                      ℹ {group.note}
                    </div>
                  )}

                  {/* Tool Badges */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.tools.map((tool, tIdx) => (
                      <div 
                        key={tIdx}
                        className="px-3 py-1.5 rounded-md bg-[#1C202C] border border-[#262B38] text-xs font-mono text-[#F0F2F5] hover:border-[#89B4FA]/50 hover:text-[#89B4FA] transition-all flex items-center gap-1.5 group/item"
                      >
                        <PromptIcon className="w-3 h-3 text-[#94E2D5] group-hover/item:text-[#89B4FA]" />
                        <span>{tool}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#262B38]/50 flex items-center justify-between text-[10px] font-mono text-[#9BA3B4]">
                  <span>VERIFIED CAPABILITY</span>
                  <span className="text-[#94E2D5] flex items-center gap-1">
                    <Check className="w-3 h-3" /> Operational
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
