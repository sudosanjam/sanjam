import React from 'react';
import { Briefcase, Calendar, Clock, CheckCircle2, ArrowUpRight, Shield, Radio, Cpu } from 'lucide-react';
import { experiences, experienceProgression } from '../data/experience';

export default function Experience({ onNavigateToProjects }) {
  return (
    <section id="experience" className="py-20 bg-[#0F1117] border-t border-[#262B38]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-6 w-1 bg-[#89B4FA] rounded-full"></div>
              <span className="font-mono text-xs text-[#89B4FA] tracking-widest uppercase font-semibold">04 // PROFESSIONAL TIMELINE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F0F2F5] tracking-tight">PROFESSIONAL EXPERIENCE</h2>
          </div>
          
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded bg-[#89B4FA]/10 border border-[#89B4FA]/30 text-[#89B4FA] font-mono text-xs">
              5 Cybersecurity Experiences
            </span>
            <span className="px-3 py-1 rounded bg-[#1C202C] border border-[#262B38] text-[#9BA3B4] font-mono text-xs">
              2020 → 2026
            </span>
          </div>
        </div>

        {/* Experience Progression Bar (Subtle & Visual) */}
        <div className="mb-12 p-4 sm:p-5 rounded-xl bg-[#161922] border border-[#262B38]">
          <div className="font-mono text-xs text-[#9BA3B4] mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#94E2D5]"></span>
            <span>EXPERIENCE PROGRESSION OVERVIEW</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {experienceProgression.map((item, idx) => (
              <div 
                key={idx} 
                className={`p-3 rounded-lg border text-xs font-mono flex flex-col justify-between ${
                  item.year === '2026'
                    ? 'bg-[#89B4FA]/10 border-[#89B4FA]/40 text-[#89B4FA]'
                    : 'bg-[#1C202C] border-[#262B38] text-[#9BA3B4]'
                }`}
              >
                <div className="flex items-center justify-between font-bold">
                  <span className={item.year === '2026' ? 'text-[#89B4FA]' : 'text-[#F0F2F5]'}>{item.year}</span>
                  {idx < experienceProgression.length - 1 && <span className="text-[#9BA3B4] hidden sm:inline">→</span>}
                </div>
                <div className="mt-1 font-semibold text-[#F0F2F5] line-clamp-1">{item.milestone}</div>
                <div className="text-[10px] text-[#9BA3B4] mt-0.5 line-clamp-1">{item.org}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-[#262B38] ml-4 sm:ml-8 pl-6 sm:pl-8 space-y-10">
          {experiences.map((exp, idx) => {
            return (
              <div 
                key={exp.id} 
                className={`relative group ${exp.isMostRecent ? 'pt-0' : ''}`}
              >
                {/* Timeline node icon */}
                <div 
                  className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
                    exp.isMostRecent
                      ? 'bg-[#89B4FA] border-[#89B4FA] text-[#0F1117] shadow-[0_0_12px_rgba(137,180,250,0.6)]'
                      : 'bg-[#161922] border-[#262B38] text-[#9BA3B4] group-hover:border-[#89B4FA]/60 group-hover:text-[#89B4FA]'
                  }`}
                >
                  <Briefcase className="w-3 h-3" />
                </div>

                {/* Experience Card */}
                <div 
                  className={`p-6 sm:p-7 rounded-xl bg-[#161922] border transition-all duration-300 ${
                    exp.isMostRecent 
                      ? 'border-[#89B4FA]/60 shadow-[0_4px_25px_rgba(137,180,250,0.12)] bg-gradient-to-br from-[#161922] via-[#161922] to-[#1C202C]' 
                      : 'border-[#262B38] hover:border-[#89B4FA]/40'
                  }`}
                >
                  
                  {/* Card Header */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 pb-4 border-b border-[#262B38]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-mono font-bold text-lg text-[#F0F2F5] group-hover:text-[#89B4FA] transition-colors">
                          {exp.company}
                        </h3>
                        {exp.isMostRecent && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#89B4FA]/15 border border-[#89B4FA]/40 text-[#89B4FA] font-bold animate-pulse">
                            MOST RECENT
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#1C202C] border border-[#262B38] text-[#9BA3B4]">
                          {exp.type}
                        </span>
                      </div>
                      
                      <div className="text-sm font-semibold text-[#89B4FA] mt-1">
                        {exp.role}
                      </div>
                    </div>

                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 text-xs font-mono text-[#9BA3B4]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#89B4FA]" />
                        {exp.period}
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#94E2D5]" />
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  {/* Summary & Description */}
                  <p className="mt-4 text-sm text-[#F0F2F5] leading-relaxed">
                    "{exp.description}"
                  </p>

                  {/* Responsibilities */}
                  <div className="mt-4 space-y-2">
                    <div className="font-mono text-xs text-[#9BA3B4] tracking-wider uppercase">Key Security Responsibilities:</div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#9BA3B4]">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#94E2D5] flex-shrink-0 mt-0.5" />
                          <span className="text-[#F0F2F5]">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Hardware Connection highlight for Redinent */}
                  {exp.hardwareConnected && (
                    <div className="mt-4 p-3 rounded bg-[#1C202C] border border-[#89B4FA]/30 flex items-center justify-between text-xs font-mono">
                      <span className="text-[#89B4FA] flex items-center gap-1.5">
                        <Cpu className="w-4 h-4" />
                        Directly informs Hardware & IoT Security Research projects below
                      </span>
                      <button
                        onClick={() => {
                          const el = document.getElementById('projects');
                          el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="text-[#94E2D5] hover:underline flex items-center gap-1"
                      >
                        Inspect Projects →
                      </button>
                    </div>
                  )}

                  {/* Technology / Concept Tags */}
                  <div className="mt-5 pt-3 border-t border-[#262B38]/50 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#1C202C] border border-[#262B38] text-[#9BA3B4]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
