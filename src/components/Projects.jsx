import React, { useState } from 'react';
import { ExternalLink, Info, Cpu, Shield, Radio, Terminal, AlertTriangle, Layers, X, ChevronRight, Maximize2, Image as ImageIcon, Sparkles } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects, projectFilters } from '../data/projects';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  const filteredProjects = activeFilter === "ALL"
    ? projects
    : projects.filter(p => p.categories.includes(activeFilter));

  const projectsWithImages = filteredProjects.filter(p => Boolean(p.imagePreview));
  const projectsWithoutImages = filteredProjects.filter(p => !Boolean(p.imagePreview));

  const getWindowHeader = (project) => {
    if (project.id === "proj-lanshare") return "192.168.1.56:8080 // LANSHARE";
    if (project.id === "proj-morphix") return "morphix // ALL-IN-ONE STUDIO (EMERALD)";
    if (project.id === "proj-vault") return "vault // KNOWLEDGE GRAPH";
    if (project.id === "proj-01") return "127.0.0.1:8000 // WIRELESS-ANALYZER";
    if (project.id === "proj-02") return "alpha // TERMUX WIRELESS OBSERVATION (ROOTLESS)";
    if (project.id === "proj-03") return "tp-driver.sh --status // ADAPTER DIAGNOSTICS";
    if (project.id === "proj-04") return "./kali-setup.sh --help // CLI FLAGS";
    if (project.id === "proj-05") return "termux-setup // NON-ROOT SUITE";
    if (project.id === "proj-06") return "PHYSICAL PROTOTYPE // ESP32 DUAL-ANTENNA RF";
    return "CONSOLE PREVIEW";
  };

  const renderProjectCard = (project, hasImage) => (
    <div 
      key={project.id}
      className={`p-6 sm:p-7 rounded-xl bg-[#161922] border border-[#262B38] hover:border-[#89B4FA]/50 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-[0_4px_25px_rgba(137,180,250,0.1)] ${
        !hasImage ? 'hover:bg-[#0f141c]' : ''
      }`}
    >
      <div className="space-y-4">
        {/* Card Header: Category & Number */}
        <div className="flex items-center justify-between pb-3 border-b border-[#262B38]">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.categories.map((cat, i) => (
              <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#1C202C] border border-[#262B38] text-[#89B4FA]">
                {cat}
              </span>
            ))}
          </div>
          <span className="font-mono text-xs font-bold text-[#9BA3B4] group-hover:text-[#89B4FA] transition-colors">
            PROJECT {project.num}
          </span>
        </div>

        {/* Title & Description */}
        <div>
          <h3 className="font-mono font-bold text-lg text-[#F0F2F5] group-hover:text-[#89B4FA] transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-[#9BA3B4] mt-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Visual Screenshot / Hardware Preview Frame if available */}
        {hasImage && (
          <div className="pt-1">
            <div 
              onClick={() => setLightboxImage({
                src: project.imagePreview,
                title: project.title,
                caption: project.imageCaption,
                num: project.num,
                type: project.imageType
              })}
              className="rounded-lg border border-[#262B38] bg-[#06080C] overflow-hidden group/img cursor-pointer hover:border-[#89B4FA]/60 transition-all relative"
            >
              {/* Terminal/Window Header Bar */}
              <div className="px-3 py-2 bg-[#1C202C] border-b border-[#262B38] flex items-center justify-between text-[11px] font-mono text-[#9BA3B4]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/80 inline-block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80 inline-block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/80 inline-block"></span>
                  <span className="ml-2 text-[10px] text-[#9BA3B4] font-medium tracking-tight truncate max-w-[180px] sm:max-w-[280px]">
                    {getWindowHeader(project)}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-[#89B4FA] group-hover/img:text-[#94E2D5] transition-colors">
                  <Maximize2 className="w-3 h-3" />
                  <span className="hidden sm:inline">EXPAND</span>
                </div>
              </div>

              {/* Image View */}
              <div className="relative overflow-hidden bg-black/60 aspect-[16/9] flex items-center justify-center p-1">
                <img 
                  src={project.imagePreview} 
                  alt={project.title}
                  className={`w-full h-full ${
                    project.imageType === 'hardware' 
                      ? 'object-cover object-center' 
                      : 'object-contain object-center'
                  } transition-transform duration-300 group-hover/img:scale-[1.02]`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1117]/80 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end p-2.5">
                  <span className="text-[10px] font-mono text-[#89B4FA] bg-[#0F1117]/90 px-2 py-0.5 rounded border border-[#89B4FA]/30 flex items-center gap-1">
                    <ImageIcon className="w-3 h-3" />
                    <span>Click to inspect high-resolution preview</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Responsible Use Notice */}
        {project.responsibleUse && (
          <div className="p-2.5 rounded bg-[#1C202C] border border-[#262B38] flex items-start gap-2 text-[11px] font-mono text-[#9BA3B4]">
            <Shield className="w-3.5 h-3.5 text-[#94E2D5] flex-shrink-0 mt-0.5" />
            <span>{project.responsibleUse}</span>
          </div>
        )}

        {/* Technology Badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.map((tech, tIdx) => (
            <span 
              key={tIdx} 
              className="px-2.5 py-1 rounded text-xs font-mono bg-[#1C202C] border border-[#262B38] text-[#F0F2F5]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="mt-6 pt-4 border-t border-[#262B38]/60 flex items-center justify-between gap-3">
        <button
          onClick={() => setSelectedProject(project)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#1C202C] border border-[#262B38] text-xs font-mono text-[#F0F2F5] hover:text-[#89B4FA] hover:border-[#89B4FA]/40 transition-all cursor-pointer"
        >
          <Info className="w-3.5 h-3.5 text-[#89B4FA]" />
          <span>DETAILS</span>
        </button>

        {project.hasGithub && project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#89B4FA]/10 border border-[#89B4FA]/40 text-xs font-mono text-[#89B4FA] hover:bg-[#89B4FA] hover:text-[#0F1117] font-semibold transition-all"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>VIEW ON GITHUB →</span>
          </a>
        ) : (
          <span className="text-[11px] font-mono text-[#9BA3B4]">
            Hardware Lab Prototype
          </span>
        )}
      </div>

    </div>
  );

  return (
    <section id="projects" className="py-20 bg-[#0F1117] border-t border-[#262B38]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-6 w-1 bg-[#89B4FA] rounded-full"></div>
              <span className="font-mono text-xs text-[#89B4FA] tracking-widest uppercase font-semibold">05 // TECHNICAL RESEARCH & BUILDS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F0F2F5] tracking-tight">FEATURED SECURITY PROJECTS</h2>
          </div>
          
          <div className="text-xs font-mono text-[#9BA3B4] bg-[#161922] border border-[#262B38] px-3 py-1.5 rounded-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#94E2D5]"></span>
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
                    ? 'bg-[#89B4FA] text-[#0F1117] font-bold shadow-[0_0_12px_rgba(137,180,250,0.4)]'
                    : 'bg-[#161922] border border-[#262B38] text-[#9BA3B4] hover:text-[#F0F2F5] hover:border-[#89B4FA]/40'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* SECTION 1: Featured Builds with Visual Previews (Top Grid) */}
        {projectsWithImages.length > 0 && (
          <div className="space-y-4 mb-10">
            {projectsWithoutImages.length > 0 && (
              <div className="flex items-center gap-2 pb-1 text-xs font-mono text-[#89B4FA]">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="font-semibold uppercase tracking-wider">FEATURED BUILDS & TELEMETRY PREVIEWS ({projectsWithImages.length})</span>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {projectsWithImages.map(project => renderProjectCard(project, true))}
            </div>
          </div>
        )}

        {/* SECTION 2: Security Research & Lab Protocols (Shifted Down Below) */}
        {projectsWithoutImages.length > 0 && (
          <div className="space-y-4">
            {projectsWithImages.length > 0 && (
              <div className="pt-6 border-t border-[#262B38]/80 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-[#9BA3B4]">
                  <Layers className="w-3.5 h-3.5 text-[#94E2D5]" />
                  <span className="font-semibold uppercase tracking-wider text-[#F0F2F5]">ADDITIONAL RESEARCH BUILDS & PROTOCOLS ({projectsWithoutImages.length})</span>
                </div>
                <span className="text-[11px] font-mono text-[#9BA3B4]">Hardware & Machine Learning Nodes</span>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {projectsWithoutImages.map(project => renderProjectCard(project, false))}
            </div>
          </div>
        )}

        {/* Bottom CTA to all GitHub work */}
        <div className="mt-12 p-6 rounded-xl bg-[#161922] border border-[#262B38] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-mono font-bold text-sm text-[#F0F2F5]">Explore Complete Public Repositories</h4>
            <p className="text-xs text-[#9BA3B4]">Inspect shell scripts, wireless telemetry tools, OSINT toolchains, and experimental repos on GitHub.</p>
          </div>
          <a
            href="https://github.com/sudosanjam"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#161922] border border-[#89B4FA]/50 text-xs font-mono text-[#89B4FA] hover:bg-[#89B4FA]/10 hover:border-[#89B4FA] transition-all font-semibold"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GITHUB: @sudosanjam →</span>
          </a>
        </div>

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1117]/85 backdrop-blur-md animate-in fade-in duration-150">
          <div className="relative w-full max-w-3xl bg-[#161922] border border-[#89B4FA]/40 rounded-xl p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#262B38]">
              <div>
                <span className="font-mono text-xs text-[#89B4FA] font-semibold">PROJECT {selectedProject.num} SPECIFICATION</span>
                <h3 className="font-mono font-bold text-xl text-[#F0F2F5] mt-1">{selectedProject.title}</h3>
              </div>
              <button 
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-lg bg-[#1C202C] text-[#9BA3B4] hover:text-[#FF4D4D] hover:bg-[#FF4D4D]/10 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Embedded Screenshot / Photo if available */}
            {selectedProject.imagePreview && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#89B4FA]">Visual Telemetry & Output</h4>
                  <span className="text-[10px] font-mono text-[#94E2D5] bg-[#94E2D5]/10 px-2 py-0.5 rounded border border-[#94E2D5]/30">
                    {selectedProject.imageType === 'hardware' ? 'PHYSICAL TESTBENCH' : 'LIVE CONSOLE / UI'}
                  </span>
                </div>
                <div 
                  onClick={() => setLightboxImage({
                    src: selectedProject.imagePreview,
                    title: selectedProject.title,
                    caption: selectedProject.imageCaption,
                    num: selectedProject.num,
                    type: selectedProject.imageType
                  })}
                  className="rounded-lg border border-[#262B38] bg-[#06080C] overflow-hidden cursor-pointer hover:border-[#89B4FA]/60 transition-all group"
                >
                  <div className="relative bg-black/60 max-h-72 flex items-center justify-center p-2">
                    <img 
                      src={selectedProject.imagePreview} 
                      alt={selectedProject.title}
                      className="max-h-64 w-auto object-contain rounded"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3 py-1.5 rounded bg-[#0F1117]/90 border border-[#89B4FA]/40 text-xs font-mono text-[#89B4FA] flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Click to view full screen</span>
                      </span>
                    </div>
                  </div>
                  {selectedProject.imageCaption && (
                    <div className="p-2.5 bg-[#1C202C] border-t border-[#262B38] text-[11px] font-mono text-[#9BA3B4] leading-snug">
                      {selectedProject.imageCaption}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Overview */}
            <div className="space-y-2">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#89B4FA]">Technical Overview</h4>
              <p className="text-sm text-[#F0F2F5] leading-relaxed">
                {selectedProject.details?.overview || selectedProject.description}
              </p>
            </div>

            {/* Highlights */}
            {selectedProject.details?.highlights && (
              <div className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#94E2D5]">Research Highlights & Scope</h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#9BA3B4]">
                  {selectedProject.details.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-[#89B4FA] flex-shrink-0 mt-0.5" />
                      <span className="text-[#F0F2F5]">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Responsible Use */}
            <div className="p-3 rounded bg-[#1C202C] border border-[#262B38] text-xs font-mono text-[#9BA3B4] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#FFB000] flex-shrink-0" />
              <span>{selectedProject.responsibleUse}</span>
            </div>

            {/* Technologies */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#9BA3B4] mb-2">Technologies Used</h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.technologies.map((t, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded bg-[#1C202C] border border-[#262B38] text-xs font-mono text-[#89B4FA]">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-[#262B38] flex items-center justify-between">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded bg-[#1C202C] border border-[#262B38] text-xs font-mono text-[#9BA3B4] hover:text-[#F0F2F5] transition-colors"
              >
                Close Window
              </button>

              {selectedProject.hasGithub && selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#89B4FA] text-[#0F1117] font-mono font-bold text-xs hover:bg-[#89B4FA]/90 transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>Open GitHub Repository</span>
                </a>
              )}
            </div>

          </div>
        </div>
      )}

      {/* High-Resolution Image Lightbox Modal */}
      {lightboxImage && (
        <div 
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-lg animate-in fade-in duration-200"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-[#161922] border border-[#89B4FA]/50 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(137,180,250,0.15)] flex flex-col max-h-[95vh]"
          >
            {/* Lightbox Topbar */}
            <div className="px-4 py-3 bg-[#1C202C] border-b border-[#262B38] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#89B4FA] font-bold">PROJECT {lightboxImage.num}</span>
                <span className="text-xs font-mono text-[#9BA3B4]">/</span>
                <span className="text-xs font-mono text-[#F0F2F5] font-semibold truncate max-w-[240px] sm:max-w-md">{lightboxImage.title}</span>
              </div>
              <button 
                onClick={() => setLightboxImage(null)}
                className="p-1 rounded-lg bg-[#0F1117] text-[#9BA3B4] hover:text-[#FF4D4D] hover:bg-[#FF4D4D]/10 transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Lightbox Main Image */}
            <div className="p-2 sm:p-4 bg-[#06080C] flex items-center justify-center overflow-auto max-h-[75vh]">
              <img 
                src={lightboxImage.src} 
                alt={lightboxImage.title}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded border border-[#262B38]/60 shadow-2xl"
              />
            </div>

            {/* Lightbox Caption */}
            {lightboxImage.caption && (
              <div className="p-3 sm:p-4 bg-[#1C202C] border-t border-[#262B38] flex items-start justify-between gap-4">
                <p className="text-xs font-mono text-[#9BA3B4] leading-relaxed">
                  <span className="text-[#94E2D5] font-semibold">TELEMETRY CAPTION:</span> {lightboxImage.caption}
                </p>
                <button
                  onClick={() => setLightboxImage(null)}
                  className="px-3 py-1 rounded bg-[#0F1117] border border-[#262B38] text-xs font-mono text-[#9BA3B4] hover:text-[#F0F2F5] flex-shrink-0"
                >
                  ESC / CLOSE
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </section>
  );
}
