import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, RefreshCw } from 'lucide-react';

const INITIAL_OUTPUT = [
  { type: 'input', text: 'whoami' },
  { 
    type: 'output', 
    content: (
      <div className="space-y-2 text-xs sm:text-sm font-mono leading-relaxed">
        <div className="text-[#89B4FA] font-bold text-base">Sanjam Bhardwaj</div>
        <div className="text-[#9BA3B4]"><span className="text-[#F0F2F5] font-semibold">Role:</span> Cybersecurity Enthusiast & IT Student</div>
        <div className="text-[#9BA3B4]"><span className="text-[#F0F2F5] font-semibold">Focus:</span> Security Engineering · Linux & Bash · Networking & DBMS · Python Automation · Wireless Research</div>
        <div className="text-[#9BA3B4]"><span className="text-[#F0F2F5] font-semibold">Environment:</span> Kali Linux · Termux · Docker · ESP32 / RP2040 Hardware · 802.11 Wi-Fi Research</div>
        <div className="text-[#9BA3B4] flex items-center gap-2 pt-1">
          <span className="text-[#F0F2F5] font-semibold">Status:</span> 
          <span className="text-[#94E2D5] flex items-center gap-1.5 font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-[#94E2D5] animate-pulse"></span>
            BUILDING / SECURING / RESEARCHING
          </span>
        </div>
      </div>
    )
  }
];

export default function Terminal() {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState(INITIAL_OUTPUT);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [commandHistory, setCommandHistory] = useState(['whoami']);
  const terminalBodyRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll ONLY the inner terminal body, NEVER the outer window!
  const scrollToBottom = () => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleCommand = (cmd) => {
    const cleanCmd = cmd.trim().toLowerCase();
    if (!cleanCmd) return;

    // Add to command history
    setCommandHistory(prev => [...prev, cmd]);
    setHistoryIndex(-1);

    const newHistory = [...history, { type: 'input', text: cmd }];

    switch (cleanCmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          content: (
            <div className="space-y-2 text-xs sm:text-sm font-mono text-[#9BA3B4] leading-relaxed">
              <div className="text-[#89B4FA] font-semibold pb-1 border-b border-[#262B38]">Available Terminal Commands:</div>
              <div className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-x-2 gap-y-1.5 pt-1">
                <div><span className="text-[#94E2D5] font-bold">whoami</span></div>
                <div className="text-[#F0F2F5]">About me, primary focus and background</div>

                <div><span className="text-[#94E2D5] font-bold">skills</span></div>
                <div className="text-[#F0F2F5]">Security domains & technical arsenal breakdown</div>

                <div><span className="text-[#94E2D5] font-bold">projects</span></div>
                <div className="text-[#F0F2F5]">15 cybersecurity & local-first projects</div>

                <div><span className="text-[#94E2D5] font-bold">github</span></div>
                <div className="text-[#F0F2F5]">11 featured GitHub repositories & direct links</div>

                <div><span className="text-[#94E2D5] font-bold">experience</span></div>
                <div className="text-[#F0F2F5]">5 verified cybersecurity internships (2020–2026)</div>

                <div><span className="text-[#94E2D5] font-bold">lab</span></div>
                <div className="text-[#F0F2F5]">Security lab testbench & hardware topology</div>

                <div><span className="text-[#94E2D5] font-bold">certifications</span></div>
                <div className="text-[#F0F2F5]">IIT Bombay, IIT Indore, Cisco & EC-Council credentials</div>

                <div><span className="text-[#94E2D5] font-bold">research</span></div>
                <div className="text-[#F0F2F5]">IEEE & peer-reviewed academic publications</div>

                <div><span className="text-[#94E2D5] font-bold">education</span></div>
                <div className="text-[#F0F2F5]">Amity University B.Tech CSE details & CGPA</div>

                <div><span className="text-[#94E2D5] font-bold">contact</span></div>
                <div className="text-[#F0F2F5]">Email, LinkedIn, and direct inquiry channels</div>

                <div><span className="text-[#94E2D5] font-bold">clear</span></div>
                <div className="text-[#F0F2F5]">Clear all terminal output</div>
              </div>
            </div>
          )
        });
        break;

      case 'whoami':
        newHistory.push({
          type: 'output',
          content: (
            <div className="space-y-2 text-xs sm:text-sm font-mono leading-relaxed">
              <div className="text-[#89B4FA] font-bold text-base">Sanjam Bhardwaj</div>
              <div className="text-[#9BA3B4]"><span className="text-[#F0F2F5] font-semibold">Identity:</span> Cybersecurity Enthusiast & IT Student | Security Engineering</div>
              <div className="text-[#9BA3B4]"><span className="text-[#F0F2F5] font-semibold">Philosophy:</span> "Building, breaking, analyzing and securing systems."</div>
              <div className="text-[#9BA3B4]"><span className="text-[#F0F2F5] font-semibold">Core Areas:</span> Security Engineering · Networking & DBMS · Linux Administration · Ethical Hacking · Wireless & Hardware Security · Automation</div>
              <div className="text-[#9BA3B4]"><span className="text-[#F0F2F5] font-semibold">Tooling Stack:</span> Python, Bash, C/C++, Java, JavaScript, SQL, Docker, Kali Linux, Wireshark, Nmap, Burp Suite, VS Code, Postman</div>
              <div className="text-[#9BA3B4] flex items-center gap-2 pt-1">
                <span className="text-[#F0F2F5] font-semibold">Current State:</span> 
                <span className="text-[#94E2D5] flex items-center gap-1.5 font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#94E2D5] inline-block animate-pulse"></span>
                  ONLINE & EXPERIMENTING
                </span>
              </div>
            </div>
          )
        });
        break;

      case 'skills':
      case 'arsenal':
        newHistory.push({
          type: 'output',
          content: (
            <div className="text-xs sm:text-sm font-mono text-[#9BA3B4] space-y-2 leading-relaxed">
              <div className="text-[#89B4FA] font-semibold pb-1 border-b border-[#262B38]">Security Domains & Technical Arsenal:</div>
              <div className="space-y-1.5 text-xs">
                <div><span className="text-[#94E2D5] font-semibold">● NETWORKING:</span> TCP/IP, DNS & DHCP, HTTP/HTTPS, TLS, Routing Fundamentals, Packet Analysis, Nmap, Wireshark, tcpdump</div>
                <div><span className="text-[#94E2D5] font-semibold">● OFFENSIVE SECURITY:</span> Ethical Hacking, VAPT, Enumeration, Burp Suite, Metasploit, Gobuster, SQLMap, Hydra, NetHunter</div>
                <div><span className="text-[#94E2D5] font-semibold">● LINUX & SYSTEMS:</span> Kali Linux, Bash, grep, awk, sed, Docker, Process Management, System Logs, System Hardening</div>
                <div><span className="text-[#94E2D5] font-semibold">● SECURITY ANALYSIS:</span> Threat Hunting, SIEM, YARA Rules, Digital Forensics, Incident Response, Timeline Analysis, Malware Analysis</div>
                <div><span className="text-[#94E2D5] font-semibold">● PROGRAMMING & BACKEND:</span> Python, Bash, C, C++, Java, JavaScript, DBMS & SQL, Git & GitHub, DSA</div>
                <div><span className="text-[#94E2D5] font-semibold">● HARDWARE & WIRELESS:</span> ESP32, ESP8266, Arduino Pro Micro, Raspberry Pi Pico, BLE, Wi-Fi 802.11, RF</div>
              </div>
            </div>
          )
        });
        break;

      case 'experience':
      case 'exp':
        newHistory.push({
          type: 'output',
          content: (
            <div className="text-xs sm:text-sm font-mono space-y-2 leading-relaxed">
              <div className="text-[#89B4FA] font-semibold pb-1 border-b border-[#262B38]">Professional Cybersecurity Experience (2020–2026):</div>
              <div className="space-y-2 text-xs">
                <div className="p-2 rounded bg-[#1C202C] border border-[#89B4FA]/30">
                  <span className="text-[#89B4FA] font-bold">[2026] SYPHYR PVT. LTD.</span> — <span className="text-[#F0F2F5]">Internship Trainee (Cybersecurity)</span>
                  <div className="text-[11px] text-[#9BA3B4] mt-0.5">May 2026 — July 2026 (2+ months) · Vulnerability assessment, patch deployment & security controls.</div>
                </div>

                <div className="p-2 rounded bg-[#1C202C] border border-[#262B38]">
                  <span className="text-[#94E2D5] font-bold">[2025] CYBERSECURITY COUNCIL / CYBERZERO</span> — <span className="text-[#F0F2F5]">Cybersecurity Intern</span>
                  <div className="text-[11px] text-[#9BA3B4] mt-0.5">Aug 2025 — Oct 2025 (45 days) · VAPT methodologies, offensive security sessions & ethical hacking.</div>
                </div>

                <div className="p-2 rounded bg-[#1C202C] border border-[#262B38]">
                  <span className="text-[#F0F2F5] font-bold">[2023] REDINENT INNOVATION PVT. LTD.</span> — <span className="text-[#F0F2F5]">IoT Security Trainee</span>
                  <div className="text-[11px] text-[#9BA3B4] mt-0.5">July 2023 — Sept 2023 (2 months) · Hardware enumeration, IoT device attack surfaces & vulnerability analysis.</div>
                </div>

                <div className="p-2 rounded bg-[#1C202C] border border-[#262B38]">
                  <span className="text-[#9BA3B4] font-bold">[2021] HOMEFLIC / ICSS</span> — <span className="text-[#F0F2F5]">Ethical Hacking Intern</span>
                  <div className="text-[11px] text-[#9BA3B4] mt-0.5">Aug 2021 — Sept 2021 · Foundational cybersecurity concepts & offensive-security principles.</div>
                </div>

                <div className="p-2 rounded bg-[#1C202C] border border-[#262B38]">
                  <span className="text-[#9BA3B4] font-bold">[2020] CYBERHAKZ PVT. LTD. / HACKERSDADDY</span> — <span className="text-[#F0F2F5]">Internship Training</span>
                  <div className="text-[11px] text-[#9BA3B4] mt-0.5">Sept 2020 (15 days) · Ethical hacking fundamentals & security testing practices.</div>
                </div>
              </div>
            </div>
          )
        });
        break;

      case 'projects':
      case 'proj':
        newHistory.push({
          type: 'output',
          content: (
            <div className="text-xs sm:text-sm font-mono space-y-2 leading-relaxed">
              <div className="text-[#89B4FA] font-semibold pb-1 border-b border-[#262B38]">Featured Cybersecurity & Local-First Projects (15):</div>
              <div className="space-y-1.5 text-xs text-[#9BA3B4]">
                <div><span className="text-[#94E2D5] font-bold">01.</span> <span className="text-[#F0F2F5] font-semibold">Wireless Analyzer</span> (Python · Offline Local Web Dashboard) — <a href="https://github.com/sudosanjam/wireless-analyzer" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">GitHub</a></div>
                <div><span className="text-[#94E2D5] font-bold">02.</span> <span className="text-[#F0F2F5] font-semibold">Alpha: Rootless Wireless Observation Platform</span> (Python · Termux:API) — <a href="https://github.com/sudosanjam/Alpha" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">GitHub</a></div>
                <div><span className="text-[#94E2D5] font-bold">03.</span> <span className="text-[#F0F2F5] font-semibold">Morphix</span> (Python · Universal Offline File Conversion Suite) — <a href="https://github.com/sudosanjam/Morphix" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">GitHub</a></div>
                <div><span className="text-[#94E2D5] font-bold">04.</span> <span className="text-[#F0F2F5] font-semibold">LANShare</span> (Python · Zero-Cloud Local-Network Sharing Utility) — <a href="https://github.com/sudosanjam/LANShare" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">GitHub</a></div>
                <div><span className="text-[#94E2D5] font-bold">05.</span> <span className="text-[#F0F2F5] font-semibold">Vault</span> (TypeScript/Python · Local-First Personal Knowledge Graph) — <a href="https://github.com/sudosanjam/Vault" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">GitHub</a></div>
                <div><span className="text-[#94E2D5] font-bold">06.</span> <span className="text-[#F0F2F5] font-semibold">TP-Link AC600 Driver Automation (tp-driver)</span> (Bash/DKMS · Kernel Sync) — <a href="https://github.com/sudosanjam/tp-driver" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">GitHub</a></div>
                <div><span className="text-[#94E2D5] font-bold">07.</span> <span className="text-[#F0F2F5] font-semibold">Kali Linux Post-Installation Setup Script</span> (Bash · Modular CLI Suite) — <a href="https://github.com/sudosanjam/kali-setup" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">GitHub</a></div>
                <div><span className="text-[#94E2D5] font-bold">08.</span> <span className="text-[#F0F2F5] font-semibold">Termux Cybersecurity & Dev Setup</span> (Bash · Non-Root Workstation) — <a href="https://github.com/sudosanjam/Termux-Setup" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">GitHub</a></div>
                <div><span className="text-[#94E2D5] font-bold">09.</span> <span className="text-[#F0F2F5] font-semibold">BLE / Wi-Fi / RF Hardware Project</span> (ESP32 · Wireless Auditing)</div>
                <div><span className="text-[#94E2D5] font-bold">10.</span> <span className="text-[#F0F2F5] font-semibold">Wi-Fi Deauth Detector & ML Sentinel</span> (Python · Isolation Forest ML) — <a href="https://github.com/sudosanjam/DeauthDetector" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">GitHub</a></div>
                <div><span className="text-[#94E2D5] font-bold">11.</span> <span className="text-[#F0F2F5] font-semibold">Kaliosint: Modern Kali OSINT Arsenal</span> (Python/Bash · PEP 668 & API Wizard) — <a href="https://github.com/sudosanjam/Kali-osint" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">GitHub</a></div>
                <div><span className="text-[#94E2D5] font-bold">12.</span> <span className="text-[#F0F2F5] font-semibold">NetHunter Rootless</span> (Bash · Android PRoot KeX Desktop) — <a href="https://github.com/sudosanjam/nethunter-rootless" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">GitHub</a></div>
                <div><span className="text-[#94E2D5] font-bold">13.</span> <span className="text-[#F0F2F5] font-semibold">Arduino Pro Micro USB HID Security Project</span> (ATmega32U4 · Endpoint Trust)</div>
                <div><span className="text-[#94E2D5] font-bold">14.</span> <span className="text-[#F0F2F5] font-semibold">Raspberry Pi Pico USB HID Security Project</span> (RP2040 · Endpoint Defense)</div>
                <div><span className="text-[#94E2D5] font-bold">15.</span> <span className="text-[#F0F2F5] font-semibold">ESP8266 Wi-Fi Deauth Security Project</span> (802.11w PMF Protection)</div>
              </div>
            </div>
          )
        });
        break;

      case 'lab':
        newHistory.push({
          type: 'output',
          content: (
            <div className="text-xs sm:text-sm font-mono space-y-2 leading-relaxed">
              <div className="text-[#89B4FA] font-semibold pb-1 border-b border-[#262B38]">Security Laboratory Testbench:</div>
              <div className="space-y-1 text-xs text-[#9BA3B4]">
                <div><span className="text-[#94E2D5] font-semibold">● Status:</span> OPERATIONAL</div>
                <div><span className="text-[#94E2D5] font-semibold">● Environments:</span> Kali Linux, Parrot OS, Ubuntu, Windows, Termux, Docker, VMs</div>
                <div><span className="text-[#94E2D5] font-semibold">● Hardware Nodes:</span> ESP32, ESP8266, Arduino Pro Micro, Raspberry Pi Pico</div>
                <div><span className="text-[#94E2D5] font-semibold">● Wireless Interfaces:</span> 2.4GHz / 5GHz Wi-Fi (802.11 b/g/n/ac), BLE 4.2/5.0, Sub-GHz RF</div>
                <div><span className="text-[#94E2D5] font-semibold">● Scope:</span> Network Security, IoT Security, USB HID Security, Security Automation</div>
              </div>
            </div>
          )
        });
        break;

      case 'certifications':
      case 'certs':
        newHistory.push({
          type: 'output',
          content: (
            <div className="text-xs sm:text-sm font-mono space-y-2 leading-relaxed">
              <div className="text-[#89B4FA] font-semibold pb-1 border-b border-[#262B38]">Academic & Industry Credentials:</div>
              <div className="space-y-1 text-xs text-[#9BA3B4]">
                <div><span className="text-[#89B4FA] font-bold">01.</span> <span className="text-[#F0F2F5]">Demystifying Networking</span> — IIT Bombay (<span className="text-[#F0F2F5] font-semibold">Elite + Silver</span>)</div>
                <div><span className="text-[#89B4FA] font-bold">02.</span> <span className="text-[#F0F2F5]">Systems and Usable Security</span> — IIT Indore (<span className="text-[#FFB000] font-semibold">Elite</span>)</div>
                <div><span className="text-[#89B4FA] font-bold">03.</span> <span className="text-[#F0F2F5]">Cisco Ethical Hacker</span> — Cisco Networking Academy</div>
                <div><span className="text-[#89B4FA] font-bold">04.</span> <span className="text-[#F0F2F5]">Ethical Hacking Essentials</span> — EC-Council</div>
                <div className="pt-1 text-[11px] text-[#9BA3B4]">+ 6 Specialized training credentials from Udemy, Eduonix, UPES, and Homeflic.</div>
              </div>
            </div>
          )
        });
        break;

      case 'research':
        newHistory.push({
          type: 'output',
          content: (
            <div className="text-xs sm:text-sm font-mono space-y-2 leading-relaxed">
              <div className="text-[#89B4FA] font-semibold pb-1 border-b border-[#262B38]">Academic Research Publications:</div>
              <div className="space-y-1.5 text-xs text-[#9BA3B4]">
                <div>
                  <span className="text-[#89B4FA] font-bold">● IEEE Publication:</span> <span className="text-[#F0F2F5] font-semibold">"Threat Modeling and Mitigation of Social Engineering Attacks in Information Security Domains"</span>
                  <div className="text-[11px] text-[#9BA3B4]">Published & Indexed in IEEE · Scope: Threat modeling, attack surfaces, organizational defense.</div>
                </div>
                <div>
                  <span className="text-[#94E2D5] font-bold">● IJCA Publication:</span> <span className="text-[#F0F2F5] font-semibold">"Multi Stream Attention Networks with Adaptive Syntactic-Emotional Fusion for Sentiment Analysis"</span>
                  <div className="text-[11px] text-[#9BA3B4]">Published in International Journal of Computer Applications.</div>
                </div>
              </div>
            </div>
          )
        });
        break;

      case 'education':
        newHistory.push({
          type: 'output',
          content: (
            <div className="text-xs sm:text-sm font-mono space-y-1.5 leading-relaxed">
              <div className="text-[#89B4FA] font-semibold pb-1 border-b border-[#262B38]">Education Background:</div>
              <div className="text-xs text-[#F0F2F5] font-bold">Amity University</div>
              <div className="text-xs text-[#89B4FA]">B.Tech Computer Science & Engineering</div>
              <div className="text-xs text-[#9BA3B4]">Specialization: IoT · Cybersecurity · Blockchain Technology (BCT)</div>
              <div className="text-xs text-[#94E2D5] font-semibold">CGPA: 8.24</div>
            </div>
          )
        });
        break;

      case 'github':
        newHistory.push({
          type: 'output',
          content: (
            <div className="text-xs sm:text-sm font-mono space-y-1.5 leading-relaxed">
              <div className="text-[#89B4FA] font-semibold pb-1 border-b border-[#262B38]">GitHub Profile & Featured Repositories (11):</div>
              <div className="text-xs text-[#9BA3B4] pb-1">Profile: <a href="https://github.com/sudosanjam" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">https://github.com/sudosanjam</a></div>
              <div className="text-xs text-[#9BA3B4]">● <a href="https://github.com/sudosanjam/LANShare" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">LANShare</a> — Zero-cloud local-network sharing utility with WebSocket sync</div>
              <div className="text-xs text-[#9BA3B4]">● <a href="https://github.com/sudosanjam/Morphix" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">Morphix</a> — Universal offline file conversion suite with PDF Dark Mode</div>
              <div className="text-xs text-[#9BA3B4]">● <a href="https://github.com/sudosanjam/Vault" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">Vault</a> — Local-first personal knowledge graph (Markdown + YAML)</div>
              <div className="text-xs text-[#9BA3B4]">● <a href="https://github.com/sudosanjam/wireless-analyzer" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">wireless-analyzer</a> — Passive wireless signal observation platform with local dashboard</div>
              <div className="text-xs text-[#9BA3B4]">● <a href="https://github.com/sudosanjam/Alpha" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">Alpha</a> — Rootless wireless observation & RF awareness platform for Android</div>
              <div className="text-xs text-[#9BA3B4]">● <a href="https://github.com/sudosanjam/DeauthDetector" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">DeauthDetector</a> — 802.11 deauth attack detector with Isolation Forest ML engine</div>
              <div className="text-xs text-[#9BA3B4]">● <a href="https://github.com/sudosanjam/tp-driver" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">tp-driver</a> — Driver & kernel upgrade synchronization suite for TP-Link AC600</div>
              <div className="text-xs text-[#9BA3B4]">● <a href="https://github.com/sudosanjam/kali-setup" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">kali-setup</a> — Modular Kali Linux post-installation setup script</div>
              <div className="text-xs text-[#9BA3B4]">● <a href="https://github.com/sudosanjam/Kali-osint" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">Kali-osint</a> — PEP 668-compliant OSINT toolkit & API config wizard</div>
              <div className="text-xs text-[#9BA3B4]">● <a href="https://github.com/sudosanjam/nethunter-rootless" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">nethunter-rootless</a> — Rootless Kali NetHunter deployment & KeX GUI on Android</div>
              <div className="text-xs text-[#9BA3B4]">● <a href="https://github.com/sudosanjam/Termux-Setup" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">Termux-Setup</a> — Automated non-root mobile security & dev environment</div>
            </div>
          )
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          content: (
            <div className="text-xs sm:text-sm font-mono space-y-2 leading-relaxed">
              <div className="text-[#89B4FA] font-semibold pb-1 border-b border-[#262B38]">Contact Channels:</div>
              <div className="space-y-1 text-xs text-[#9BA3B4]">
                <div><span className="text-[#94E2D5] font-bold">Email:</span> <a href="mailto:sanjambhardwaj3@gmail.com" className="text-[#89B4FA] underline">sanjambhardwaj3@gmail.com</a></div>
                <div><span className="text-[#94E2D5] font-bold">LinkedIn:</span> <a href="https://www.linkedin.com/in/sanjambhardwaj/" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">linkedin.com/in/sanjambhardwaj/</a></div>
                <div><span className="text-[#94E2D5] font-bold">GitHub:</span> <a href="https://github.com/sudosanjam" target="_blank" rel="noopener noreferrer" className="text-[#89B4FA] underline">github.com/sudosanjam</a></div>
                <div className="text-[11px] text-[#9BA3B4] pt-1">Note: This website serves as my interactive CV. Traditional CVs are available upon direct request.</div>
              </div>
            </div>
          )
        });
        break;

      case 'clear':
      case 'cls':
        setHistory([]);
        setInputVal('');
        return;

      default:
        newHistory.push({
          type: 'output',
          content: (
            <div className="text-xs sm:text-sm font-mono text-[#FF4D4D]">
              Command '{cleanCmd}' not recognized. Type <span className="text-[#89B4FA] underline cursor-pointer" onClick={(e) => { e.preventDefault(); handleCommand('help'); }}>help</span> to view available commands.
            </div>
          )
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < commandHistory.length) {
          setHistoryIndex(nextIndex);
          setInputVal(commandHistory[commandHistory.length - 1 - nextIndex]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInputVal(commandHistory[commandHistory.length - 1 - nextIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  const resetTerminal = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setHistory(INITIAL_OUTPUT);
    setInputVal('');
  };

  return (
    <div className="w-full rounded-xl border border-[#89B4FA]/40 bg-[#161922] overflow-hidden shadow-[0_0_35px_-5px_rgba(137,180,250,0.25)] hover:border-[#89B4FA] hover:shadow-[0_0_45px_-5px_rgba(137,180,250,0.35)] transition-all duration-300 flex flex-col font-mono">
      
      {/* Terminal Header Bar */}
      <div className="bg-[#1C202C] px-4 py-3 border-b border-[#262B38] flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          <div 
            className="w-3 h-3 rounded-full bg-[#FF4D4D]/80 hover:bg-[#FF4D4D] transition-colors cursor-pointer" 
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setHistory([]); }} 
            title="Clear Terminal"
          ></div>
          <div className="w-3 h-3 rounded-full bg-[#FFB000]/80"></div>
          <div className="w-3 h-3 rounded-full bg-[#94E2D5]/80"></div>
          <span className="ml-2 text-xs text-[#9BA3B4] flex items-center gap-1.5 font-mono">
            <TerminalIcon className="w-3.5 h-3.5 text-[#89B4FA]" />
            sanjam@terminal:~
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-[10px] text-[#94E2D5] px-2.5 py-0.5 rounded-full bg-[#94E2D5]/10 border border-[#94E2D5]/30 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#94E2D5] animate-pulse"></span>
            INTERACTIVE CLI
          </span>
          <button 
            type="button"
            onClick={resetTerminal}
            className="p-1 rounded text-[#9BA3B4] hover:text-[#89B4FA] hover:bg-[#0F1117] transition-all cursor-pointer"
            title="Reset Terminal"
            aria-label="Reset Terminal"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Terminal Screen Body */}
      <div 
        ref={terminalBodyRef}
        className="p-5 sm:p-6 text-sm space-y-4 min-h-[460px] max-h-[560px] overflow-y-auto cursor-text text-[#F0F2F5] bg-[#0F1117]/95"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="text-xs text-[#9BA3B4]/80 border-b border-[#262B38]/50 pb-2.5 flex items-center justify-between">
          <span>Interactive Portfolio Terminal</span>
          <span>Type <span className="text-[#89B4FA] font-semibold cursor-pointer underline" onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleCommand('help'); }}>help</span> for commands</span>
        </div>

        {history.map((item, index) => (
          <div key={index} className="space-y-1.5">
            {item.type === 'input' ? (
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <span className="text-[#94E2D5] font-bold">sanjam@terminal:~$</span>
                <span className="text-[#F0F2F5] font-semibold">{item.text}</span>
              </div>
            ) : (
              <div className="pl-0 sm:pl-2 pt-0.5">
                {item.content}
              </div>
            )}
          </div>
        ))}

        {/* Active Command Input Line */}
        <div className="flex items-center gap-2 pt-1 text-xs sm:text-sm">
          <span className="text-[#94E2D5] font-bold flex-shrink-0">sanjam@terminal:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full bg-transparent border-none outline-none text-[#89B4FA] font-mono text-xs sm:text-sm p-0 m-0 focus:ring-0"
            autoComplete="off"
            spellCheck="false"
            aria-label="Terminal Command Input"
            placeholder="Type a command or click a quick run button..."
          />
        </div>
      </div>

      {/* Quick Action Badges */}
      <div className="bg-[#1C202C] px-4 py-2.5 border-t border-[#262B38] flex items-center gap-2 overflow-x-auto text-[11px] text-[#9BA3B4]">
        <span className="text-[#89B4FA] flex-shrink-0 font-medium">Quick run:</span>
        {['whoami', 'skills', 'projects', 'github', 'experience', 'lab', 'certifications', 'research', 'contact', 'help', 'clear'].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleCommand(cmd);
            }}
            className="px-2.5 py-1 rounded bg-[#161922] border border-[#262B38] text-[#9BA3B4] hover:text-[#89B4FA] hover:border-[#89B4FA]/40 transition-colors flex-shrink-0 cursor-pointer text-xs"
          >
            {cmd}
          </button>
        ))}
      </div>

    </div>
  );
}
