import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Settings, Check } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'focus', label: 'FOCUS' },
  { id: 'arsenal', label: 'ARSENAL' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'lab', label: 'SEC LAB' },
  { id: 'certifications', label: 'CERTIFICATIONS' },
  { id: 'research', label: 'RESEARCH' },
  { id: 'education', label: 'EDUCATION' },
  { id: 'github', label: 'GITHUB' },
  { id: 'contact', label: 'CONTACT' },
];

export default function Navbar({ activeSection, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('webcv-theme') || 'obsidian');
  const settingsRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('webcv-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target)) {
        setSettingsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      const element = document.getElementById(id);
      if (element) {
        const navOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#0F1117]/95 backdrop-blur-lg border-b border-[#262B38] shadow-xl py-2.5' 
          : 'bg-[#0F1117]/85 backdrop-blur-md border-b border-[#262B38]/50 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[48px]">
          
          {/* Brand Logo & Telemetry Indicator */}
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
            className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none flex-shrink-0 mr-2 xl:mr-4 cursor-pointer"
            aria-label="Sanjam Bhardwaj Home"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#161922] border border-[#89B4FA]/40 flex items-center justify-center font-mono text-[#89B4FA] font-bold text-xs sm:text-sm group-hover:border-[#89B4FA] group-hover:shadow-[0_0_15px_rgba(137,180,250,0.4)] transition-all">
              SB_
            </div>
            <div className="flex flex-col">
              <span className="font-mono font-bold text-xs sm:text-sm tracking-wider text-[#F0F2F5] group-hover:text-[#89B4FA] transition-colors leading-tight whitespace-nowrap">
                SANJAM BHARDWAJ
              </span>
              <span className="font-mono text-[9px] sm:text-[10px] text-[#9BA3B4] tracking-widest flex items-center gap-1 mt-0.5 whitespace-nowrap">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#94E2D5] animate-pulse"></span>
                SEC_LAB // ONLINE
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (Strictly single line, zero text wrapping) */}
          <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`px-2 xl:px-2.5 2xl:px-3 py-1.5 text-[11px] xl:text-xs font-mono tracking-wider transition-all rounded-md cursor-pointer whitespace-nowrap flex-shrink-0 select-none ${
                    isActive
                      ? 'text-[#89B4FA] bg-[#89B4FA]/15 border border-[#89B4FA]/40 shadow-[0_0_10px_rgba(137,180,250,0.25)] font-semibold'
                      : 'text-[#9BA3B4] hover:text-[#F0F2F5] hover:bg-[#1C202C] border border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Theme Settings Gear (Top Right) */}
          <div className="relative flex items-center gap-2 ml-2" ref={settingsRef}>
            <button
              type="button"
              onClick={() => setSettingsOpen(!settingsOpen)}
              className="p-2 rounded-lg bg-[#161922] border border-[#262B38] text-[#9BA3B4] hover:text-[#F0F2F5] hover:border-[#89B4FA]/40 transition-all cursor-pointer"
              aria-label="Theme Settings"
              title="Theme Settings"
            >
              <Settings className={`w-4 h-4 transition-transform duration-300 ${settingsOpen ? 'rotate-45 text-[#89B4FA]' : ''}`} />
            </button>

            {settingsOpen && (
              <div className="absolute right-0 top-12 w-52 rounded-xl bg-[#161922]/95 backdrop-blur-xl border border-[#262B38] shadow-2xl p-2 z-50">
                <div className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-widest text-[#9BA3B4] border-b border-[#262B38]/60 mb-1">
                  Theme Palette
                </div>
                <button
                  type="button"
                  onClick={() => { setTheme('obsidian'); setSettingsOpen(false); }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                    theme === 'obsidian' ? 'bg-[#89B4FA]/15 text-[#F0F2F5]' : 'text-[#9BA3B4] hover:bg-[#1C202C] hover:text-[#F0F2F5]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#89B4FA] border border-white/20"></span>
                    Pastel Obsidian
                  </span>
                  {theme === 'obsidian' && <Check className="w-3.5 h-3.5 text-[#89B4FA]" />}
                </button>
                <button
                  type="button"
                  onClick={() => { setTheme('mocha'); setSettingsOpen(false); }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-mono transition-colors cursor-pointer mt-0.5 ${
                    theme === 'mocha' ? 'bg-[#89B4FA]/15 text-[#F0F2F5]' : 'text-[#9BA3B4] hover:bg-[#1C202C] hover:text-[#F0F2F5]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#D4A373] border border-white/20"></span>
                    Coffee / Mocha
                  </span>
                  {theme === 'mocha' && <Check className="w-3.5 h-3.5 text-[#89B4FA]" />}
                </button>
              </div>
            )}
          </div>

          {/* Mobile Drawer Trigger Button */}
          <div className="lg:hidden flex items-center flex-shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 sm:p-2.5 rounded-lg bg-[#161922] border border-[#262B38] text-[#9BA3B4] hover:text-[#89B4FA] hover:border-[#89B4FA]/40 focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0F1117]/98 border-b border-[#262B38] backdrop-blur-2xl px-5 pt-4 pb-6 space-y-2 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-1.5 pb-4 mb-3 border-b border-[#262B38]/70">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-3.5 py-2.5 text-xs font-mono tracking-wider rounded-lg transition-all flex items-center justify-between whitespace-nowrap ${
                    isActive
                      ? 'text-[#89B4FA] bg-[#89B4FA]/15 border border-[#89B4FA]/40 font-semibold'
                      : 'text-[#9BA3B4] hover:text-[#F0F2F5] hover:bg-[#1C202C]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#89B4FA]"></span>}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2 px-1 text-xs font-mono text-[#9BA3B4]">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#94E2D5] animate-pulse"></span>
              PORTFOLIO ACTIVE
            </span>
            <div className="flex gap-4">
              <a
                href="https://github.com/sudosanjam"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#89B4FA] hover:underline"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/sanjambhardwaj/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#89B4FA] hover:underline"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
