import React from 'react';
import { GraduationCap, BookOpen, Check } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-20 bg-[#080A0F] border-t border-[#1F2937]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-5 w-1 bg-[#00D9FF] rounded-full"></div>
          <span className="font-mono text-xs text-[#00D9FF] tracking-widest uppercase font-semibold">09 // ACADEMIC BACKGROUND</span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#E6EDF3] tracking-tight">EDUCATION</h2>
        </div>

        {/* Compact Education Card */}
        <div className="p-6 rounded-xl bg-[#0D1117] border border-[#1F2937] hover:border-[#00D9FF]/30 transition-all">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            
            {/* Degree & University Details */}
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#111820] border border-[#1F2937] flex items-center justify-center text-[#00D9FF] flex-shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-mono font-bold text-base sm:text-lg text-[#E6EDF3]">
                  Amity University
                </h3>
                <div className="text-xs sm:text-sm font-semibold text-[#00D9FF] mt-0.5">
                  B.Tech CSE — <span className="text-[#8B949E] font-normal">IoT · Cybersecurity · BCT</span>
                </div>
              </div>
            </div>

            {/* CGPA Badge */}
            <div className="flex items-center gap-3 self-start sm:self-auto">
              <div className="px-3.5 py-1.5 rounded-lg bg-[#111820] border border-[#00D9FF]/30 text-xs font-mono text-[#E6EDF3]">
                CGPA: <span className="font-bold text-[#00D9FF]">8.24</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
