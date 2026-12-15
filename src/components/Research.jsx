import React from 'react';
import { FileText, ShieldCheck, Award, BookOpen } from 'lucide-react';
import { researchPublications } from '../data/research';

export default function Research() {
  return (
    <section id="research" className="py-20 bg-[#0F1117] border-t border-[#262B38]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-6 w-1 bg-[#89B4FA] rounded-full"></div>
              <span className="font-mono text-xs text-[#89B4FA] tracking-widest uppercase font-semibold">08 // ACADEMIC WRITING</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F0F2F5] tracking-tight">RESEARCH & PUBLICATIONS</h2>
          </div>
          
          <div className="text-xs font-mono text-[#9BA3B4] bg-[#161922] border border-[#262B38] px-3 py-1.5 rounded-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#89B4FA]"></span>
            <span>PEER-REVIEWED & INDEXED RESEARCH</span>
          </div>
        </div>

        {/* Both Research Papers with Equal Visual Weightage */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {researchPublications.map((pub, index) => (
            <div 
              key={pub.id}
              className="p-6 sm:p-7 rounded-xl bg-[#161922] border border-[#262B38] hover:border-[#89B4FA]/50 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-[0_4px_25px_rgba(137,180,250,0.12)]"
            >
              <div className="space-y-4">
                
                {/* Header: Paper Index & Publisher Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#262B38]">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#89B4FA]">
                    <FileText className="w-4 h-4 text-[#89B4FA]" />
                    <span>PUBLICATION 0{index + 1}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#89B4FA]/10 border border-[#89B4FA]/30 text-[#89B4FA] font-mono text-xs font-semibold">
                    {pub.publisher}
                  </span>
                </div>

                {/* Title & Domain Tag */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-[#94E2D5] font-medium tracking-wider uppercase">
                    {pub.type}
                  </span>
                  <h3 className="font-mono font-bold text-lg sm:text-xl text-[#F0F2F5] group-hover:text-[#89B4FA] transition-colors leading-snug">
                    {pub.title}
                  </h3>
                  <p className="text-sm text-[#9BA3B4] leading-relaxed pt-1">
                    {pub.abstract}
                  </p>
                </div>

                {/* Research Focus Chips */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {pub.areas.map((area, idx) => (
                    <span 
                      key={idx} 
                      className="px-2.5 py-1 rounded text-xs font-mono bg-[#1C202C] border border-[#262B38] text-[#F0F2F5]"
                    >
                      #{area}
                    </span>
                  ))}
                </div>

              </div>

              {/* Status Footer */}
              <div className="mt-6 pt-4 border-t border-[#262B38]/70 flex items-center justify-between text-xs font-mono text-[#9BA3B4]">
                <span className="flex items-center gap-1.5 text-[#94E2D5] font-medium">
                  <ShieldCheck className="w-4 h-4" />
                  {pub.status}
                </span>
                <span className="px-2 py-0.5 rounded bg-[#1C202C] border border-[#262B38] text-[11px] text-[#9BA3B4]">
                  {pub.badge}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
