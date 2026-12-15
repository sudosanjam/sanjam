import React, { useState } from 'react';
import { Award, CheckCircle2, ChevronDown, ChevronUp, ExternalLink, ShieldCheck, GraduationCap, FileCheck } from 'lucide-react';
import { primaryCertifications, additionalTraining } from '../data/certifications';

export default function Certifications() {
  const [showAdditional, setShowAdditional] = useState(false);

  return (
    <section id="certifications" className="py-20 bg-[#0F1117] border-t border-[#262B38]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-6 w-1 bg-[#89B4FA] rounded-full"></div>
              <span className="font-mono text-xs text-[#89B4FA] tracking-widest uppercase font-semibold">07 // VERIFIED CREDENTIALS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F0F2F5] tracking-tight">CERTIFICATIONS & CREDENTIALS</h2>
          </div>
          
          <div className="text-xs font-mono text-[#9BA3B4] bg-[#161922] border border-[#262B38] px-3 py-1.5 rounded-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#89B4FA]"></span>
            <span>IIT, CISCO & EC-COUNCIL VERIFIED</span>
          </div>
        </div>

        {/* 4 Primary Credentials in 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {primaryCertifications.map((cert) => {
            const isEliteSilver = cert.badgeLevel.includes("Silver");
            const isElite = cert.badgeLevel.includes("Elite");

            return (
              <div 
                key={cert.id}
                className="p-6 sm:p-7 rounded-xl bg-[#161922] border border-[#262B38] hover:border-[#89B4FA]/50 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-[0_4px_25px_rgba(137,180,250,0.08)] relative overflow-hidden"
              >
                {/* Subtle top indicator bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#89B4FA]/40 to-transparent"></div>

                <div className="space-y-4">
                  {/* Card Header: Issuer & Badge */}
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#262B38]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-[#1C202C] border border-[#262B38] flex items-center justify-center text-[#89B4FA] group-hover:border-[#89B4FA]/40">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-mono text-xs font-bold text-[#89B4FA] uppercase tracking-wide">
                          {cert.issuer}
                        </div>
                        <div className="text-[11px] font-mono text-[#9BA3B4]">
                          {cert.type}
                        </div>
                      </div>
                    </div>

                    <span className={`px-2.5 py-1 rounded text-xs font-mono font-bold border ${
                      isEliteSilver 
                        ? 'bg-[#F0F2F5]/10 border-[#F0F2F5]/40 text-[#F0F2F5]'
                        : isElite 
                        ? 'bg-[#FFB000]/10 border-[#FFB000]/40 text-[#FFB000]' 
                        : 'bg-[#94E2D5]/10 border-[#94E2D5]/40 text-[#94E2D5]'
                    }`}>
                      ★ {cert.badgeLevel}
                    </span>
                  </div>

                  {/* Certification Name */}
                  <div>
                    <h3 className="font-mono font-bold text-lg text-[#F0F2F5] group-hover:text-[#89B4FA] transition-colors">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-[#9BA3B4] mt-2 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  {/* Category Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.categories.map((cat, i) => (
                      <span 
                        key={i} 
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#1C202C] border border-[#262B38] text-[#9BA3B4]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer status */}
                <div className="mt-5 pt-3 border-t border-[#262B38]/60 flex items-center justify-between text-[11px] font-mono text-[#9BA3B4]">
                  <span className="flex items-center gap-1 text-[#94E2D5]">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Academic Credential
                  </span>
                  <span className="text-[#9BA3B4]">CREDENTIAL {cert.num}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Expandable Section: Additional Training & Credentials */}
        <div className="rounded-xl bg-[#161922] border border-[#262B38] overflow-hidden">
          <button
            onClick={() => setShowAdditional(!showAdditional)}
            className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-[#1C202C] transition-colors focus:outline-none cursor-pointer"
            aria-expanded={showAdditional}
          >
            <div className="flex items-center gap-3">
              <GraduationCap className="w-5 h-5 text-[#89B4FA]" />
              <div>
                <h3 className="font-mono font-bold text-sm text-[#F0F2F5]">
                  Additional Training & Specialized Coursework
                </h3>
                <p className="text-xs text-[#9BA3B4]">
                  {additionalTraining.length} supplemental training programs, certifications, and security workshops
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-[#89B4FA]">
              <span>{showAdditional ? "Hide Additional" : "View All"}</span>
              {showAdditional ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </div>
          </button>

          {showAdditional && (
            <div className="p-4 sm:p-6 border-t border-[#262B38] bg-[#0F1117]/60 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in fade-in duration-200">
              {additionalTraining.map((item, idx) => (
                <div 
                  key={idx}
                  className="p-4 rounded-lg bg-[#1C202C] border border-[#262B38] space-y-2 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-[10px] text-[#89B4FA] uppercase tracking-wider block">
                      {item.issuer}
                    </span>
                    <h4 className="font-mono font-semibold text-xs text-[#F0F2F5] mt-1 leading-snug">
                      {item.title}
                    </h4>
                  </div>
                  <div className="pt-2 border-t border-[#262B38]/50 text-[11px] font-mono text-[#9BA3B4]">
                    Focus: <span className="text-[#F0F2F5]">{item.focus}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
