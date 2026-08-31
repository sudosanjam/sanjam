import React, { useState } from 'react';
import { ExternalLink, Info, Cpu, Shield, Radio, Terminal, AlertTriangle, Layers, X, ChevronRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects, projectFilters } from '../data/projects';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeFilter === "ALL"
    ? projects
    : projects.filter(p => p.categories.includes(activeFilter));

  return (
    <section id="projects" className="py-20 bg-[#080A0F] border-t border-[#1F2937]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-6 w-1 bg-[#00D9FF] rounded-full"></div>
              <span className="font-mono text-xs text-[#00D9FF] tracking-widest uppercase font-semibold">05 // TECHNICAL RESEARCH & BUILDS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#E6EDF3] tracking-tight">FEATURED SECURITY PROJECTS</h2>
          </div>
          
          <div className="text-xs font-mono text-[#8B949E] bg-[#0D1117] border border-[#1F2937] px-3 py-1.5 rounded-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00E676]"></span>
            <span>{projects.length} RESEARCH BUILDS & TOOLSETS</span>
          </div>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="mb-10 flex flex-wrap items-center gap-2 pb-2">
          {projectFilters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 rounded text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#00D9FF] text-[#080A0F] font-bold shadow-[0_0_12px_rgba(0,217,255,0.4)]'
                    : 'bg-[#0D1117] border border-[#1F2937] text-[#8B949E] hover:text-[#E6EDF3] hover:border-[#00D9FF]/40'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            return (
              <div 
                key={project.id}
                className="p-6 sm:p-7 rounded-xl bg-[#0D1117] border border-[#1F2937] hover:border-[#00D9FF]/50 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-[0_4px_25px_rgba(0,217,255,0.1)]"
              >
                <div className="space-y-4">
                  {/* Card Header: Category & Number */}
                  <div className="flex items-center justify-between pb-3 border-b border-[#1F2937]">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.categories.map((cat, i) => (
                        <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#111820] border border-[#1F2937] text-[#00D9FF]">
                          {cat}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-xs font-bold text-[#8B949E] group-hover:text-[#00D9FF] transition-colors">
                      PROJECT {project.num}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="font-mono font-bold text-lg text-[#E6EDF3] group-hover:text-[#00D9FF] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#8B949E] mt-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Responsible Use Notice */}
                  {project.responsibleUse && (
                    <div className="p-2.5 rounded bg-[#111820] border border-[#1F2937] flex items-start gap-2 text-[11px] font-mono text-[#8B949E]">
                      <Shield className="w-3.5 h-3.5 text-[#00E676] flex-shrink-0 mt-0.5" />
                      <span>{project.responsibleUse}</span>
                    </div>
                  )}

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="px-2.5 py-1 rounded text-xs font-mono bg-[#111820] border border-[#1F2937] text-[#E6EDF3]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-6 pt-4 border-t border-[#1F2937]/60 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#111820] border border-[#1F2937] text-xs font-mono text-[#E6EDF3] hover:text-[#00D9FF] hover:border-[#00D9FF]/40 transition-all cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5 text-[#00D9FF]" />
                    <span>DETAILS</span>
                  </button>

                  {project.hasGithub && project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#00D9FF]/10 border border-[#00D9FF]/40 text-xs font-mono text-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#080A0F] font-semibold transition-all"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>VIEW ON GITHUB →</span>
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-[#8B949E]">
                      Hardware Lab Prototype
                    </span>
                  )}
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom CTA to all GitHub work */}
        <div className="mt-12 p-6 rounded-xl bg-[#0D1117] border border-[#1F2937] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-mono font-bold text-sm text-[#E6EDF3]">Explore Complete Public Repositories</h4>
            <p className="text-xs text-[#8B949E]">Inspect shell scripts, OSINT tools, configurations and experimental repositories on GitHub.</p>
          </div>
          <a
            href="https://github.com/sudosanjam"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0D1117] border border-[#00D9FF]/50 text-xs font-mono text-[#00D9FF] hover:bg-[#00D9FF]/10 hover:border-[#00D9FF] transition-all font-semibold"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GITHUB: @sudosanjam →</span>
          </a>
        </div>

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080A0F]/80 backdrop-blur-md animate-in fade-in duration-150">
          <div className="relative w-full max-w-2xl bg-[#0D1117] border border-[#00D9FF]/40 rounded-xl p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#1F2937]">
              <div>
                <span className="font-mono text-xs text-[#00D9FF] font-semibold">PROJECT {selectedProject.num} SPECIFICATION</span>
                <h3 className="font-mono font-bold text-xl text-[#E6EDF3] mt-1">{selectedProject.title}</h3>
              </div>
              <button 
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-lg bg-[#111820] text-[#8B949E] hover:text-[#FF4D4D] hover:bg-[#FF4D4D]/10 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Overview */}
            <div className="space-y-2">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#00D9FF]">Technical Overview</h4>
              <p className="text-sm text-[#E6EDF3] leading-relaxed">
                {selectedProject.details?.overview || selectedProject.description}
              </p>
            </div>

            {/* Highlights */}
            {selectedProject.details?.highlights && (
              <div className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#00E676]">Research Highlights & Scope</h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#8B949E]">
                  {selectedProject.details.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-[#00D9FF] flex-shrink-0 mt-0.5" />
                      <span className="text-[#E6EDF3]">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Responsible Use */}
            <div className="p-3 rounded bg-[#111820] border border-[#1F2937] text-xs font-mono text-[#8B949E] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#FFB000] flex-shrink-0" />
              <span>{selectedProject.responsibleUse}</span>
            </div>

            {/* Technologies */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#8B949E] mb-2">Technologies Used</h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.technologies.map((t, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded bg-[#111820] border border-[#1F2937] text-xs font-mono text-[#00D9FF]">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-[#1F2937] flex items-center justify-between">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded bg-[#111820] border border-[#1F2937] text-xs font-mono text-[#8B949E] hover:text-[#E6EDF3] transition-colors"
              >
                Close Window
              </button>

              {selectedProject.hasGithub && selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#00D9FF] text-[#080A0F] font-mono font-bold text-xs hover:bg-[#00D9FF]/90 transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>Open GitHub Repository</span>
                </a>
              )}
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
