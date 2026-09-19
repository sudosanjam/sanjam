export const securityFocusAreas = [
  {
    id: "network-security",
    title: "NETWORK SECURITY",
    icon: "Network",
    description: "Core networking protocols, routing fundamentals, deep packet analysis, and traffic inspection for defensive and diagnostic operations.",
    topics: [
      "TCP/IP",
      "DNS & DHCP",
      "HTTP / HTTPS",
      "TLS",
      "Routing Fundamentals",
      "Packet Analysis",
      "Wireshark & tcpdump",
      "Network Troubleshooting"
    ]
  },
  {
    id: "offensive-security",
    title: "OFFENSIVE SECURITY",
    icon: "ShieldAlert",
    description: "Ethical hacking concepts, vulnerability assessment methodologies, and structured penetration testing workflows.",
    topics: [
      "Ethical Hacking",
      "Vulnerability Assessment",
      "Penetration Testing",
      "VAPT",
      "Enumeration",
      "Security Testing",
      "Vulnerability Analysis"
    ]
  },
  {
    id: "linux-systems",
    title: "LINUX & SYSTEMS",
    icon: "Terminal",
    description: "Linux administration, environment hardening, process monitoring, system logs, and core systems troubleshooting.",
    topics: [
      "Linux CLI",
      "Kali Linux",
      "Bash Scripting",
      "System Administration",
      "Processes & Services",
      "File Permissions",
      "System Logs",
      "grep / awk / sed",
      "Docker Fundamentals"
    ]
  },
  {
    id: "security-research",
    title: "SECURITY RESEARCH & DETECTION",
    icon: "Search",
    description: "Threat hunting, digital forensics, incident response, attack surface evaluation, and investigating defensive paradigms.",
    topics: [
      "Threat Hunting",
      "Digital Forensics",
      "Incident Response",
      "Log Analysis",
      "Timeline Analysis",
      "Malware Analysis",
      "YARA Rules",
      "SIEM Integration",
      "Applied Cryptography"
    ]
  },
  {
    id: "security-automation",
    title: "AUTOMATION & BACKEND",
    icon: "Cpu",
    description: "Developing custom scripts, tooling, DBMS integration, and workflow automation to streamline security operations.",
    topics: [
      "Python",
      "Bash / Shell",
      "Security Tooling",
      "Workflow Automation",
      "DBMS & SQL",
      "Backend Technologies",
      "Algorithms & Data Structures",
      "System Programming"
    ]
  },
  {
    id: "hardware-iot",
    title: "HARDWARE / IoT SECURITY",
    icon: "Radio",
    description: "Investigating embedded systems, microcontroller attack surfaces, wireless protocols, and hardware security.",
    topics: [
      "IoT Security",
      "Embedded Security",
      "ESP32 & ESP8266",
      "Arduino Pro Micro",
      "Raspberry Pi Pico",
      "BLE Sniffing",
      "Wi-Fi 802.11 Auditing",
      "RF Spectrum Analysis"
    ]
  }
];

export const securityArsenal = [
  {
    category: "NETWORKING",
    icon: "Activity",
    tools: [
      "Nmap",
      "Wireshark",
      "tcpdump",
      "TCP/IP",
      "DNS & DHCP",
      "HTTP / HTTPS",
      "TLS",
      "Network Diagnostics"
    ]
  },
  {
    category: "OFFENSIVE SECURITY",
    icon: "ShieldAlert",
    tools: [
      "Burp Suite",
      "Metasploit",
      "Gobuster",
      "SQLMap",
      "Hydra",
      "Kali NetHunter"
    ]
  },
  {
    category: "LINUX & SYSTEMS",
    icon: "Terminal",
    tools: [
      "Kali Linux",
      "Bash Scripting",
      "grep / awk / sed",
      "Process Management",
      "System Logs",
      "Docker",
      "DKMS Kernel Modules"
    ]
  },
  {
    category: "SECURITY ANALYSIS",
    icon: "Crosshair",
    tools: [
      "YARA",
      "SIEM Tools",
      "Log Analysis",
      "Threat Hunting",
      "Digital Forensics",
      "Incident Response",
      "Timeline Analysis"
    ]
  },
  {
    category: "PROGRAMMING & BACKEND",
    icon: "Code2",
    note: "Core languages for security tooling, automation, and backend systems",
    tools: [
      "Python",
      "Bash / Shell",
      "C",
      "C++",
      "Java",
      "JavaScript",
      "DBMS / SQL",
      "Data Structures & Algorithms"
    ]
  },
  {
    category: "DEVELOPER TOOLS & HARDWARE",
    icon: "Cpu",
    tools: [
      "Git & GitHub",
      "VS Code",
      "Docker",
      "Postman",
      "ESP32 / ESP8266",
      "RP2040 Pico",
      "Arduino USB HID"
    ]
  }
];
