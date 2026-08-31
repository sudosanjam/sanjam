import React from 'react';
import { Cpu, Radio, Usb, Wifi, Terminal, GitFork, ShieldCheck } from 'lucide-react';
import { securityLabData } from '../data/lab';

export default function HardwareMap() {
  return (
    <div className="p-6 sm:p-7 rounded-xl bg-[#0D1117] border border-[#1F2937] space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#1F2937]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-[#111820] border border-[#00D9FF]/30 flex items-center justify-center text-[#00D9FF]">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-mono font-bold text-sm text-[#E6EDF3] tracking-wide">
              HARDWARE SECURITY LAB MAPPING
            </h3>
            <span className="text-[11px] font-mono text-[#8B949E]">
              Microcontroller & Interface Topology
            </span>
          </div>
        </div>

        <div className="text-[11px] font-mono text-[#00E676] bg-[#00E676]/10 border border-[#00E676]/30 px-2.5 py-1 rounded flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse"></span>
          PHYSICAL BENCH
        </div>
      </div>

      {/* Hardware Tree Visual Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {securityLabData.hardwareTree.map((item, idx) => (
          <div 
            key={idx}
            className="p-4 rounded-lg bg-[#111820] border border-[#1F2937] hover:border-[#00D9FF]/40 transition-all space-y-3"
          >
            {/* Device Root Node */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono font-bold text-sm text-[#00D9FF]">
                <Cpu className="w-4 h-4 text-[#00D9FF]" />
                <span>{item.device}</span>
              </div>
              <span className="text-[10px] font-mono text-[#8B949E] px-2 py-0.5 rounded bg-[#0D1117] border border-[#1F2937]">
                {item.badge}
              </span>
            </div>

            {/* Tree Branches */}
            <div className="pl-2 space-y-2 border-l-2 border-[#1F2937] font-mono text-xs">
              {item.interfaces.map((iface, iIdx) => {
                const isLast = iIdx === item.interfaces.length - 1;
                return (
                  <div key={iIdx} className="relative pl-4 py-1 group/branch">
                    {/* Branch connector line */}
                    <div className="absolute left-0 top-3 w-3 h-[1px] bg-[#1F2937] group-hover/branch:bg-[#00D9FF] transition-colors"></div>
                    
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[#E6EDF3] font-semibold flex items-center gap-1.5">
                          {iface.name.includes("BLE") || iface.name.includes("RF") ? (
                            <Radio className="w-3 h-3 text-[#00D9FF]" />
                          ) : iface.name.includes("Wi-Fi") ? (
                            <Wifi className="w-3 h-3 text-[#00D9FF]" />
                          ) : (
                            <Usb className="w-3 h-3 text-[#00E676]" />
                          )}
                          {iface.name}
                        </span>
                        <p className="text-[11px] text-[#8B949E] mt-0.5 leading-snug">
                          {iface.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        ))}
      </div>

      {/* Footer disclaimer */}
      <div className="pt-2 text-[11px] font-mono text-[#8B949E] flex items-center gap-2">
        <ShieldCheck className="w-3.5 h-3.5 text-[#00E676]" />
        <span>Hardware lab environments maintained for authorized security research, protocol analysis, and controlled experimentation.</span>
      </div>

    </div>
  );
}
