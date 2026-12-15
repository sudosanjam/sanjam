import React from 'react';
import { GraduationCap, BookOpen, Check } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-20 bg-[#0F1117] border-t border-[#262B38]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-5 w-1 bg-[#89B4FA] rounded-full"></div>
          <span className="font-mono text-xs text-[#89B4FA] tracking-widest uppercase font-semibold">09 // ACADEMIC BACKGROUND</span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#F0F2F5] tracking-tight">EDUCATION</h2>
        </div>

        {/* Compact Education Card */}
        <div className="p-6 rounded-xl bg-[#161922] border border-[#262B38] hover:border-[#89B4FA]/30 transition-all">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            
            {/* Degree & University Details */}
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#1C202C] border border-[#262B38] flex items-center justify-center text-[#89B4FA] flex-shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-mono font-bold text-base sm:text-lg text-[#F0F2F5]">
                  Amity University
                </h3>
                <div className="text-xs sm:text-sm font-semibold text-[#89B4FA] mt-0.5">
                  B.Tech CSE — <span className="text-[#9BA3B4] font-normal">IoT · Cybersecurity · BCT</span>
                </div>
              </div>
            </div>

            {/* CGPA Badge */}
            <div className="flex items-center gap-3 self-start sm:self-auto">
              <div className="px-3.5 py-1.5 rounded-lg bg-[#1C202C] border border-[#89B4FA]/30 text-xs font-mono text-[#F0F2F5]">
                CGPA: <span className="font-bold text-[#89B4FA]">8.24</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
