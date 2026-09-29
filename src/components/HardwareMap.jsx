import React, { useState } from 'react';
import { Cpu, Radio, Usb, Wifi, Terminal, GitFork, ShieldCheck, Maximize2, X, Activity, HardDrive } from 'lucide-react';
import { securityLabData } from '../data/lab';

export default function HardwareMap() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="space-y-6">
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

        {/* Top Split: Topology Tree & Physical Testbench Photo Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Hardware Tree Visual Grid (Left 7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {securityLabData.hardwareTree.map((item, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-lg bg-[#111820] border border-[#1F2937] hover:border-[#00D9FF]/40 transition-all space-y-3 flex flex-col justify-between"
              >
                <div>
                  {/* Device Root Node */}
                  <div className="flex items-center justify-between pb-2 border-b border-[#1F2937]/50">
                    <div className="flex items-center gap-2 font-mono font-bold text-sm text-[#00D9FF]">
                      <Cpu className="w-4 h-4 text-[#00D9FF]" />
                      <span>{item.device}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#8B949E] px-2 py-0.5 rounded bg-[#0D1117] border border-[#1F2937]">
                      {item.badge}
                    </span>
                  </div>

                  {/* Tree Branches */}
                  <div className="pl-2 pt-2 space-y-2 border-l-2 border-[#1F2937] font-mono text-xs">
                    {item.interfaces.map((iface, iIdx) => (
                      <div key={iIdx} className="relative pl-3 py-0.5 group/branch">
                        <div className="absolute left-0 top-2.5 w-2 h-[1px] bg-[#1F2937] group-hover/branch:bg-[#00D9FF] transition-colors"></div>
                        
                        <div>
                          <span className="text-[#E6EDF3] font-semibold flex items-center gap-1.5 text-xs">
                            {iface.name.includes("BLE") || iface.name.includes("RF") ? (
                              <Radio className="w-3 h-3 text-[#00D9FF]" />
                            ) : iface.name.includes("Wi-Fi") ? (
                              <Wifi className="w-3 h-3 text-[#00D9FF]" />
                            ) : (
                              <Usb className="w-3 h-3 text-[#00E676]" />
                            )}
                            {iface.name}
                          </span>
                          <p className="text-[10px] text-[#8B949E] mt-0.5 leading-snug">
                            {iface.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#1F2937]/40 text-[10px] font-mono text-[#00E676] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E676]"></span>
                  <span>Bench Node Ready</span>
                </div>

              </div>
            ))}
          </div>

          {/* Physical RF Bench Photo Card (Right 5 cols) */}
          <div className="lg:col-span-5 p-4 rounded-lg bg-[#111820] border border-[#1F2937] hover:border-[#00D9FF]/40 transition-all flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-[#1F2937]/50">
                <div className="flex items-center gap-2 font-mono font-bold text-xs text-[#00E676]">
                  <Radio className="w-4 h-4 text-[#00E676]" />
                  <span>RF BENCH PROTOTYPE</span>
                </div>
                <span className="text-[10px] font-mono text-[#00D9FF] px-2 py-0.5 rounded bg-[#0D1117] border border-[#00D9FF]/30">
                  ESP32 + Dual SMA Array
                </span>
              </div>

              {/* Photo Frame */}
              <div 
                onClick={() => setLightboxOpen(true)}
                className="mt-3 relative rounded-lg border border-[#1F2937] bg-black/60 overflow-hidden group/pic cursor-pointer"
              >
                <div className="aspect-[4/3] flex items-center justify-center bg-black/80 overflow-hidden">
                  <img 
                    src="/images/rf-hardware-bench.jpg" 
                    alt="ESP32 RF Testbench Prototype"
                    className="w-full h-full object-cover object-center group-hover/pic:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover/pic:opacity-100 transition-opacity flex flex-col justify-end p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-[#E6EDF3] font-semibold">Dual SMA RF Testbench Node</span>
                    <span className="text-[10px] font-mono text-[#00D9FF] flex items-center gap-1 bg-[#080A0F]/80 px-2 py-0.5 rounded border border-[#00D9FF]/30">
                      <Maximize2 className="w-3 h-3" />
                      <span>INSPECT</span>
                    </span>
                  </div>
                  <p className="text-[10px] font-mono text-[#8B949E] mt-0.5 line-clamp-1">
                    ESP32-WROOM SoC · SMA High-Gain Antennas · Multi-Band RF
                  </p>
                </div>
              </div>

              {/* Bench Specs */}
              <div className="mt-3 space-y-1.5 text-[11px] font-mono text-[#8B949E]">
                <div className="flex items-center justify-between p-1.5 rounded bg-[#0D1117] border border-[#1F2937]">
                  <span className="text-[#E6EDF3]">Frequency Range:</span>
                  <span className="text-[#00D9FF]">2.4 GHz 802.11 / BLE / Sub-GHz</span>
                </div>
                <div className="flex items-center justify-between p-1.5 rounded bg-[#0D1117] border border-[#1F2937]">
                  <span className="text-[#E6EDF3]">Interfaces:</span>
                  <span className="text-[#00E676]">UART · SPI · I2C · Dual SMA</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#1F2937]/40 text-[10px] font-mono text-[#8B949E]">
              Controlled RF chamber & passive wireless packet capture node.
            </div>
          </div>

        </div>

        {/* Footer disclaimer */}
        <div className="pt-2 text-[11px] font-mono text-[#8B949E] flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[#00E676]" />
          <span>Hardware lab environments maintained for authorized security research, protocol analysis, and controlled experimentation.</span>
        </div>

      </div>

      {/* Lightbox Modal for Hardware Photo */}
      {lightboxOpen && (
        <div 
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-lg animate-in fade-in duration-200"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#0D1117] border border-[#00D9FF]/50 rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[95vh]"
          >
            <div className="px-4 py-3 bg-[#111820] border-b border-[#1F2937] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#00E676] font-bold">PHYSICAL LAB HARDWARE</span>
                <span className="text-xs font-mono text-[#8B949E]">/</span>
                <span className="text-xs font-mono text-[#E6EDF3] font-semibold">ESP32 Dual-Antenna RF Research Node</span>
              </div>
              <button 
                onClick={() => setLightboxOpen(false)}
                className="p-1 rounded-lg bg-[#080A0F] text-[#8B949E] hover:text-[#FF4D4D] hover:bg-[#FF4D4D]/10 transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 sm:p-4 bg-[#06080C] flex items-center justify-center overflow-auto max-h-[75vh]">
              <img 
                src="/images/rf-hardware-bench.jpg" 
                alt="ESP32 Dual-Antenna RF Research Node"
                className="max-h-[70vh] w-auto object-contain rounded border border-[#1F2937]/60"
              />
            </div>

            <div className="p-3 sm:p-4 bg-[#111820] border-t border-[#1F2937] flex items-start justify-between gap-4">
              <p className="text-xs font-mono text-[#8B949E] leading-relaxed">
                <span className="text-[#00D9FF] font-semibold">TESTBENCH TELEMETRY:</span> Physical bench prototype featuring dual high-gain SMA antenna arrays paired with ESP32-WROOM microcontroller boards for 2.4 GHz 802.11 management frame observation, BLE advertisement capture, and Sub-GHz RF telemetry.
              </p>
              <button
                onClick={() => setLightboxOpen(false)}
                className="px-3 py-1 rounded bg-[#080A0F] border border-[#1F2937] text-xs font-mono text-[#8B949E] hover:text-[#E6EDF3] flex-shrink-0"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
