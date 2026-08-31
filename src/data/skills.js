export const securityFocusAreas = [
  {
    id: "network-security",
    title: "NETWORK SECURITY",
    icon: "Network",
    description: "Core networking protocols, deep packet analysis, and traffic inspection for defensive and diagnostic operations.",
    topics: [
      "TCP/IP",
      "DNS",
      "DHCP",
      "HTTP/HTTPS",
      "TLS",
      "Packet Analysis",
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
      "Security Testing"
    ]
  },
  {
    id: "linux-systems",
    title: "LINUX & SYSTEMS",
    icon: "Terminal",
    description: "Linux administration, environment hardening, process monitoring, and core systems troubleshooting.",
    topics: [
      "Linux",
      "Kali Linux",
      "Bash",
      "System Administration",
      "File Permissions",
      "Processes",
      "Services",
      "Logs",
      "System Utilities"
    ]
  },
  {
    id: "security-research",
    title: "SECURITY RESEARCH",
    icon: "Search",
    description: "Threat modeling, forensic analysis, attack surface evaluation, and investigating practical defensive paradigms.",
    topics: [
      "Threat Modeling",
      "Security Analysis",
      "Threat Hunting",
      "Digital Forensics",
      "Incident Response",
      "Malware Analysis",
      "Applied Cryptography"
    ]
  },
  {
    id: "security-automation",
    title: "SECURITY AUTOMATION",
    icon: "Cpu",
    description: "Developing custom scripts, tooling, and workflow automation to streamline repetitive security testing tasks.",
    topics: [
      "Python",
      "Bash",
      "Security Tooling",
      "Workflow Automation",
      "Linux Automation",
      "Environment Setup"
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
      "ESP32",
      "ESP8266",
      "Arduino",
      "Raspberry Pi Pico",
      "BLE",
      "Wi-Fi",
      "RF"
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
      "DNS",
      "Networking Utilities"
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
      "Hydra"
    ]
  },
  {
    category: "LINUX",
    icon: "Terminal",
    tools: [
      "Kali Linux",
      "Bash",
      "grep",
      "awk",
      "sed",
      "Linux System Utilities"
    ]
  },
  {
    category: "SECURITY ANALYSIS",
    icon: "Crosshair",
    tools: [
      "YARA",
      "SIEM",
      "Log Analysis",
      "Threat Hunting",
      "Digital Forensics"
    ]
  },
  {
    category: "PROGRAMMING & AUTOMATION",
    icon: "Code2",
    note: "Supporting capabilities for security tooling & scripting",
    tools: [
      "Python",
      "Bash / Shell",
      "C / C++",
      "Git"
    ]
  },
  {
    category: "HARDWARE / EMBEDDED",
    icon: "Cpu",
    tools: [
      "ESP32",
      "ESP8266",
      "Arduino",
      "Raspberry Pi Pico",
      "BLE",
      "Wi-Fi",
      "RF"
    ]
  }
];
