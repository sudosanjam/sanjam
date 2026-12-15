export const projectFilters = [
  "ALL",
  "LOCAL-FIRST",
  "NETWORK SECURITY",
  "WIRELESS SECURITY",
  "LINUX",
  "AUTOMATION",
  "OFFENSIVE SECURITY",
  "HARDWARE SECURITY",
  "RESEARCH"
];

export const projects = [
  {
    id: "proj-01",
    num: "01",
    title: "Wireless Analyzer",
    categories: ["WIRELESS SECURITY", "NETWORK SECURITY", "RESEARCH", "AUTOMATION"],
    description: "Kali Linux-first passive wireless signal observation & environmental analysis platform with a 100% local, offline-first web dashboard.",
    technologies: ["Python 3.11+", "Kali Linux", "Wi-Fi 802.11", "Signal Analysis", "Web Dashboard", "Network Diagnostics"],
    responsibleUse: "Passive RF spectrum observation, wireless environment auditing, and channel health diagnostics.",
    githubUrl: "https://github.com/sudosanjam/wireless-analyzer",
    hasGithub: true,
    repoName: "sudosanjam/wireless-analyzer",
    imagePreview: "/images/wireless-analyzer-preview.png",
    imageCaption: "Wireless Analyzer local web dashboard (http://127.0.0.1:8000) showing Tactical Signal Scope radar sweep, active contacts table, and RSSI telemetry.",
    imageType: "dashboard",
    details: {
      overview: "A specialized platform built for Kali Linux and Debian systems that passively inspects ambient 802.11 wireless environments without transmitting RF probes. Features an integrated offline local web dashboard (http://127.0.0.1:8000), channel congestion mapping, signal degradation telemetry, and simulated test modes.",
      highlights: [
        "100% offline-first architecture with zero external cloud telemetry or tracking",
        "Passive 2.4 GHz and 5 GHz spectrum inspection with automated channel health grading",
        "Built-in mock/simulation mode (--mock) for testing without physical wireless adapters",
        "Real-time signal strength (RSSI), BSSID density, and security mode classification"
      ]
    }
  },
  {
    id: "proj-02",
    num: "02",
    title: "Alpha: Rootless Wireless Observation Platform",
    categories: ["WIRELESS SECURITY", "NETWORK SECURITY", "LINUX", "AUTOMATION", "RESEARCH"],
    description: "Termux-native, rootless wireless observation and RF environmental awareness platform for Android using legitimate Termux:API endpoints and temporal contact tracking.",
    technologies: ["Python 3.10+", "Android / Termux", "Termux:API", "802.11 Wi-Fi", "IEEE OUI DB", "Signal Radar", "Rich TUI"],
    responsibleUse: "Passive RF spectrum observation, non-root wireless auditing, and environmental baseline profiling.",
    githubUrl: "https://github.com/sudosanjam/Alpha",
    hasGithub: true,
    repoName: "sudosanjam/Alpha",
    imagePreview: "/images/alpha-preview.png",
    imageCaption: "Alpha rootless wireless observation TUI running in Termux on Android, displaying live active contacts, RSSI metrics, derived Wi-Fi channels, and security modes.",
    imageType: "terminal",
    details: {
      overview: "An open-source, rootless wireless observation and RF environmental awareness platform built natively for Android/Termux environments. Operating with capability honesty without requiring root, custom kernels, or modified firmware, Alpha processes ambient RF data through a strict 9-stage pipeline: Observe → Normalize → Correlate → Classify → Track → Analyze → Visualize → Alert → Export. Integrates scan throttling delta tracking, an offline 35,000+ IEEE OUI vendor database, heuristic device classification, and a relative signal radar.",
      highlights: [
        "Non-root Termux:API integration capturing 802.11 SSIDs, BSSIDs, RSSI, frequencies, and channel security capabilities",
        "Scan throttling & timestamp delta analysis to identify live vs. cached Android Wi-Fi scan results",
        "Embedded offline IEEE OUI database with 35,000+ vendor prefixes & randomized MAC detection",
        "Temporal contact state tracking (NEW, ACTIVE, RECENT, STALE) with rolling RSSI statistics and trend analysis",
        "Rule-based heuristic device classification (ROUTER, MOBILE, AP, IOT, WEARABLE) with confidence scores and evidence logs",
        "Interactive full-screen Rich TUI monitor, relative signal radar, non-blocking alert triggers, and LLM-ready debrief exports"
      ]
    }
  },
  {
    id: "proj-morphix",
    num: "03",
    title: "Morphix — Universal Offline File Conversion Suite",
    categories: ["LOCAL-FIRST", "AUTOMATION", "LINUX"],
    description: "High-performance, privacy-first cross-platform file conversion, optimization, and document processing utility with a local Web GUI and CLI.",
    technologies: ["Python 3", "FastAPI", "Uvicorn", "Pillow", "pypdf", "CLI & Web GUI"],
    responsibleUse: "100% offline media and document transformation with zero network telemetry or third-party uploads.",
    githubUrl: "https://github.com/sudosanjam/Morphix",
    hasGithub: true,
    repoName: "sudosanjam/Morphix",
    imagePreview: "/images/morphix-preview.jpg",
    imageCaption: "Morphix All-in-One Studio (Emerald Pine palette) with local drag-and-drop conversion for images, audio, documents, and spreadsheets.",
    imageType: "dashboard",
    details: {
      overview: "A purpose-built desktop and CLI utility for converting, optimizing, and transforming images, audio, documents, spreadsheets, and structured data locally. Powered by a unified Python conversion core, FastAPI/Uvicorn server, and pre-flight decoder validation.",
      highlights: [
        "Strictly Offline & Private: 100% local processing with zero network calls or tracking",
        "PDF Dark Mode & Reader Themes: Convert light PDFs to OLED black, charcoal, sepia, or slate with custom DPI",
        "Multi-Format & Batch Processing: Raster images, EBU R128 audio, documents, and multi-page Image-to-PDF compilation",
        "Pre-Flight Validation & Safe Defaults: Deep decoder validation with automatic collision-safe naming",
        "Native Windows Executables (Setup.exe, Morphix.exe, Update.exe) & System Tray integration"
      ]
    }
  },
  {
    id: "proj-lanshare",
    num: "04",
    title: "LANShare",
    categories: ["LOCAL-FIRST", "NETWORK SECURITY", "AUTOMATION"],
    description: "Fast, privacy-focused, zero-cloud local-network sharing utility for Windows and LAN devices with real-time WebSocket sync and system tray controls.",
    technologies: ["Python", "FastAPI", "WebSockets", "SQLite (WAL)", "Windows System Tray", "Zero-Cloud LAN"],
    responsibleUse: "Private, offline-first file and clipboard sharing across local area networks without external cloud dependencies.",
    githubUrl: "https://github.com/sudosanjam/LANShare",
    hasGithub: true,
    repoName: "sudosanjam/LANShare",
    imagePreview: "/images/lanshare-preview.jpg",
    imageCaption: "LANShare web interface showing real-time WebSocket clipboard sync, drag-and-drop file sharing, and connected LAN device status.",
    imageType: "dashboard",
    details: {
      overview: "A 100% offline, self-hosted local-network sharing utility built with FastAPI, SQLite (WAL mode), and real-time WebSockets. Operates exclusively over your LAN with zero internet connection, cloud accounts, or external CDNs, featuring dual-boot Windows NTFS support and one-click tray controls.",
      highlights: [
        "100% Offline & Self-Hosted: Zero internet, cloud accounts, or external APIs",
        "Real-Time WebSocket Sync: Instant bidirectional updates across PCs, phones, and tablets",
        "Windows System Tray & One-Click Launchers: Copy LAN links, toggle CLI, and manage storage from the tray",
        "Dual-Boot Windows Ready: Isolated virtual environments sharing a single SQLite database & storage",
        "Customizable Jewel-Toned Themes & Direct File/Image Renaming across connected devices"
      ]
    }
  },
  {
    id: "proj-vault",
    num: "05",
    title: "Vault — Local-First Personal Knowledge Graph",
    categories: ["LOCAL-FIRST", "RESEARCH", "AUTOMATION"],
    description: "Private, graph-native personal knowledge management system storing every note as plaintext Markdown with YAML frontmatter and zero cloud dependencies.",
    technologies: ["TypeScript", "React", "Python", "Markdown + YAML", "Knowledge Graph", "Cross-Platform"],
    responsibleUse: "Plaintext-durable, local-first knowledge management and research synthesis with full data ownership.",
    githubUrl: "https://github.com/sudosanjam/Vault",
    hasGithub: true,
    repoName: "sudosanjam/Vault",
    imagePreview: "/images/vault-preview.jpg",
    imageCaption: "Vault local-first knowledge graph displaying interconnected cybersecurity notes, backlinks, and node inspector.",
    imageType: "dashboard",
    details: {
      overview: "A production-quality, local-first personal knowledge graph system where every note is an independently addressable Markdown node with YAML frontmatter. Features Apple Pro-inspired atmospheric palettes (Obsidian, Sapphire, Emerald, Amethyst, Ruby, Coffee) and cross-platform Windows/Linux installers.",
      highlights: [
        "Local-First & Plaintext-Durable: Standard Markdown + YAML frontmatter with zero cloud lock-in",
        "Graph-Native Architecture: Independently addressable note nodes for interconnected research",
        "6 Atmospheric Color Palettes: Obsidian, Sapphire, Emerald, Amethyst, Ruby, and Coffee",
        "Cross-Platform Installers: Native Windows executables (setup.exe, vault.exe, update.exe) & Linux distro auto-detection"
      ]
    }
  },
  {
    id: "proj-03",
    num: "06",
    title: "TP-Link AC600 Driver Automation Suite (tp-driver)",
    categories: ["LINUX", "AUTOMATION", "WIRELESS SECURITY"],
    description: "Automated driver and kernel upgrade synchronization suite for TP-Link Archer T2U AC600 wireless adapters on Kali Linux and Debian.",
    technologies: ["Bash", "DKMS", "Kali Linux", "Kernel Modules", "System Administration", "APT Hooks"],
    responsibleUse: "Kernel module compilation, DKMS persistence across updates, and interface reliability.",
    githubUrl: "https://github.com/sudosanjam/tp-driver",
    hasGithub: true,
    repoName: "sudosanjam/tp-driver",
    imagePreview: "/images/tp-driver-preview.png",
    imageCaption: "System & Adapter Status diagnostic output confirming RTL8821AU hardware detection, active rtw88 kernel modules, clean DKMS state, and wlan1 monitor mode.",
    imageType: "terminal",
    details: {
      overview: "A robust driver management and synchronization tool for the TP-Link Archer T2U AC600 High Gain (T2U Plus / Nano / v1-v3) adapter on Kali Linux. Solves wireless interface breakage during rolling kernel upgrades using DKMS registration, 1-click instant repair routines, and APT upgrade hooks.",
      highlights: [
        "1-Click instant repair (`sudo ./tp-driver.sh --fix`) to recompile/reload modules after kernel updates",
        "Automated DKMS registration and kernel header dependency resolution",
        "Custom APT hook integration (/etc/apt/apt.conf.d/99-tp-driver) for post-upgrade sync",
        "Power management optimization to prevent adapter sleep and frame drops in monitor mode"
      ]
    }
  },
  {
    id: "proj-04",
    num: "07",
    title: "Kali Linux Post-Installation Setup Script",
    categories: ["LINUX", "AUTOMATION", "OFFENSIVE SECURITY"],
    description: "Modular, battle-tested setup script designed to automate Kali Linux post-installation, developer environments, pivoting tooling, and security toolchains.",
    technologies: ["Bash", "Kali Linux", "Docker", "Binary RE", "Automation", "Pivoting Tools"],
    responsibleUse: "System setup acceleration, developer toolchain bootstrap, and environment hardening.",
    githubUrl: "https://github.com/sudosanjam/kali-setup",
    hasGithub: true,
    repoName: "sudosanjam/kali-setup",
    imagePreview: "/images/kali-setup-preview.png",
    imageCaption: "Kali setup CLI help screen displaying modular bootstrap flags (--all, --minimal, --no-dev, --no-containers, --no-reversing, --no-offensive, --no-mobile).",
    imageType: "terminal",
    details: {
      overview: "A comprehensive shell utility providing modular execution flags (--all, --minimal, --no-dev, --no-containers) to bootstrap a fresh Kali Linux instance with development toolchains, networking/pivoting tools, container runtimes, binary reverse engineering frameworks, wordlists, and modern offensive security tooling.",
      highlights: [
        "Modular CLI flags for selective installation across bare-metal, VM, and cloud VPS targets",
        "Automated dependency resolution for C/C++ compiler toolchains, Go, Python, and Docker",
        "Network pivoting, tunnel orchestration (chisel, ligolo-ng), and reconnaissance toolchains",
        "Optimized shell configuration, dotfiles, and system performance presets"
      ]
    }
  },
  {
    id: "proj-05",
    num: "08",
    title: "Termux Cybersecurity & Dev Setup",
    categories: ["LINUX", "AUTOMATION", "NETWORK SECURITY"],
    description: "Automated baseline installer for Termux on Android, deploying a complete non-root environment for cybersecurity, scripting, and mobile dev.",
    technologies: ["Termux", "Android", "Linux", "Bash", "C/C++ Toolchains", "proot-distro"],
    responsibleUse: "Mobile security auditing, portable CLI workstation setup, and unprivileged network inspection.",
    githubUrl: "https://github.com/sudosanjam/Termux-Setup",
    hasGithub: true,
    repoName: "sudosanjam/Termux-Setup",
    imagePreview: "/images/termux-setup-preview.jpg",
    imageCaption: "Termux Setup ASCII banner & automated environment prerequisite validation running in non-root safe mode on Android.",
    imageType: "terminal",
    details: {
      overview: "An automated bootstrap script configuring a complete, non-root workstation on Android using Termux from F-Droid. Installs core C/C++ compiler headers, Python, Go, Node.js, network reconnaissance tools, proot-distro containers, and mobile keyboard enhancements.",
      highlights: [
        "Native C/C++ compiler headers and build essentials eliminating pip build errors on ARM64",
        "Reconnaissance, network inspection (nmap, tcpdump, tshark), and anonymity utilities (tor, proxychains)",
        "Mobile soft-keyboard toolbar injection for quick access to ESC, TAB, CTRL, and navigation keys",
        "Proot-distro container support to run Debian and Kali Linux inside Termux"
      ]
    }
  },
  {
    id: "proj-06",
    num: "09",
    title: "BLE / Wi-Fi / RF Cybersecurity Hardware Project",
    categories: ["WIRELESS SECURITY", "HARDWARE SECURITY", "RESEARCH"],
    description: "A cybersecurity hardware project exploring wireless attack surfaces across BLE, Wi-Fi and RF environments using embedded microcontrollers.",
    technologies: ["ESP32", "BLE", "Wi-Fi", "RF", "Embedded Security"],
    responsibleUse: "Wireless protocol analysis and RF spectrum auditing.",
    githubUrl: null,
    hasGithub: false,
    hardwareType: "ESP32",
    imagePreview: "/images/rf-hardware-bench.jpg",
    imageCaption: "Physical hardware prototype bench featuring dual-antenna ESP32 RF node with SMA connectors for wireless protocol analysis and spectrum auditing.",
    imageType: "hardware",
    details: {
      overview: "Custom embedded firmware & circuit configuration utilizing the ESP32 microcontroller to analyze wireless spectrums, capture BLE advertisements, assess Wi-Fi beacon behavior, and understand RF protocol interactions.",
      highlights: [
        "Multi-protocol wireless analysis (BLE 4.2/5.0, 2.4 GHz 802.11 b/g/n, Sub-GHz RF)",
        "Hardware-level packet inspection and broadcast auditing in controlled RF chambers",
        "Passive telemetry capture and signal strength profiling"
      ]
    }
  },
  {
    id: "proj-07",
    num: "10",
    title: "Wi-Fi Deauth Detector & ML Sentinel",
    categories: ["WIRELESS SECURITY", "NETWORK SECURITY", "RESEARCH", "AUTOMATION"],
    description: "Real-time 802.11 deauthentication & disassociation attack detector for Kali Linux powered by an Isolation Forest Machine Learning anomaly engine.",
    technologies: ["Python", "Machine Learning", "Isolation Forest", "Kali Linux", "802.11 Monitor Mode", "RF Telemetry"],
    responsibleUse: "802.11 management frame anomaly detection, RF burst analysis, and defense playbook testing.",
    githubUrl: "https://github.com/sudosanjam/DeauthDetector",
    hasGithub: true,
    repoName: "sudosanjam/DeauthDetector",
    details: {
      overview: "An advanced RF monitoring sentinel designed to detect 802.11 deauthentication floods originating from ESP8266 deauthers, aireplay-ng, mdk3/mdk4, and rogue AP kickers. Utilizes raw monitor mode capture paired with a 7-feature Isolation Forest ML ensemble to distinguish genuine client roaming from malicious frame bursts.",
      highlights: [
        "Isolation Forest ML ensemble analyzing burst rates, reason code variance, and RSSI delta",
        "Interactive live terminal dashboard with real-time attack alerts and classification",
        "Differentiates legitimate 802.11 client roaming and signal dropouts from active attacks",
        "Automated incident logging, mitigation playbooks, and forensic export"
      ]
    }
  },
  {
    id: "proj-08",
    num: "11",
    title: "Kaliosint: Modern Kali OSINT Arsenal",
    categories: ["OFFENSIVE SECURITY", "RESEARCH", "LINUX"],
    description: "Automated, modular, and PEP 668-compliant Open Source Intelligence (OSINT) installer and manager tailored specifically for Kali Linux.",
    technologies: ["Python", "Bash", "OSINT", "Kali Linux", "PEP 668", "Reconnaissance"],
    responsibleUse: "Passive open-source intelligence gathering, digital footprint aggregation, and threat analysis.",
    githubUrl: "https://github.com/sudosanjam/Kali-osint",
    hasGithub: true,
    repoName: "sudosanjam/Kali-osint",
    details: {
      overview: "A specialized repository providing reconnaissance scripts, metadata extraction helpers, and automated investigative routines for passive open-source intelligence gathering in Kali Linux. Fully PEP 668-compliant with virtual environment isolation and an interactive API Key configuration wizard.",
      highlights: [
        "PEP 668 compliant with isolated sandboxing and global command symlinks",
        "Interactive API configuration wizard for managing third-party intelligence keys",
        "Passive domain, identity, endpoint, and social media footprint aggregation",
        "Seamless integration with modern Kali Linux 2024/2025/2026 environments"
      ]
    }
  },
  {
    id: "proj-09",
    num: "12",
    title: "NetHunter Rootless",
    categories: ["LINUX", "OFFENSIVE SECURITY", "AUTOMATION"],
    description: "Rootless Kali NetHunter deployment and environment optimization scripts for mobile penetration testing on Android via Termux.",
    technologies: ["Kali NetHunter", "Android", "Bash", "PRoot", "KeX GUI", "Mobile Pentesting"],
    responsibleUse: "Mobile assessment, unprivileged PRoot orchestration, and portable security auditing.",
    githubUrl: "https://github.com/sudosanjam/nethunter-rootless",
    hasGithub: true,
    repoName: "sudosanjam/nethunter-rootless",
    details: {
      overview: "Optimized setup and runtime scripts for running Kali NetHunter in a non-root PRoot container on Android, granting access to the full Kali tool repository and XFCE desktop (KeX) without requiring device bootloader unlocking or root access.",
      highlights: [
        "Automated PRoot architecture verification and rootfs extraction",
        "NetHunter KeX GUI desktop setup with PulseAudio audio server support",
        "Resource-constrained execution optimizations for Android mobile hardware",
        "Phantom Process Killer mitigation guidance for modern Android releases"
      ]
    }
  },
  {
    id: "proj-10",
    num: "13",
    title: "Arduino Pro Micro USB HID Security Project",
    categories: ["HARDWARE SECURITY", "RESEARCH"],
    description: "A standalone cybersecurity hardware project using the Arduino Pro Micro (ATmega32U4) to study USB Human Interface Device behavior and keystroke injection detection.",
    technologies: ["Arduino Pro Micro", "C / C++", "USB HID", "Embedded Security", "Security Research"],
    responsibleUse: "Physical USB keystroke injection testing and OS trust evaluation.",
    githubUrl: null,
    hasGithub: false,
    hardwareType: "Arduino Pro Micro",
    details: {
      overview: "Explores the ATmega32U4 native USB stack to emulate standard keyboard/mouse peripherals, analyzing how operating systems establish implicit trust with newly enumerated USB input devices.",
      highlights: [
        "Keystroke injection latency analysis and OS parsing behavior",
        "Endpoint detection evaluation and countermeasure testing against physical USB vectors",
        "Low-level C/C++ firmware optimization for rapid enumeration"
      ]
    }
  },
  {
    id: "proj-11",
    num: "14",
    title: "Raspberry Pi Pico USB HID Security Project",
    categories: ["HARDWARE SECURITY", "RESEARCH"],
    description: "A standalone cybersecurity hardware project using the Raspberry Pi Pico (RP2040) to investigate USB HID stack response and host endpoint trust mechanisms.",
    technologies: ["Raspberry Pi Pico", "USB HID", "C / C++", "Embedded Security", "Security Research"],
    responsibleUse: "RP2040 peripheral testing and endpoint detection analysis.",
    githubUrl: null,
    hasGithub: false,
    hardwareType: "Raspberry Pi Pico",
    details: {
      overview: "Utilizes the RP2040 microcontroller and TinyUSB stack to evaluate USB device emulation, automated payload delivery, and host defense behavior.",
      highlights: [
        "RP2040 TinyUSB stack integration and custom HID descriptor scripting",
        "Hardware peripheral security analysis on modern operating systems",
        "Evaluation of USB port security policies and hardware authentication techniques"
      ]
    }
  },
  {
    id: "proj-12",
    num: "15",
    title: "ESP8266 Wi-Fi Deauthentication Security Project",
    categories: ["WIRELESS SECURITY", "NETWORK SECURITY", "HARDWARE SECURITY", "RESEARCH"],
    description: "An ESP8266 cybersecurity hardware project exploring IEEE 802.11 management frame vulnerabilities and analyzing 802.11w PMF defense mechanisms.",
    technologies: ["ESP8266", "Wi-Fi", "802.11", "Wireless Security", "Embedded Security"],
    responsibleUse: "802.11 management-frame auditing and PMF validation.",
    githubUrl: null,
    hasGithub: false,
    hardwareType: "ESP8266",
    details: {
      overview: "Practical exploration of unencrypted 802.11 management frames (deauth/disassoc frames) to study why legacy WPA/WPA2 networks are vulnerable to disconnection attacks, and validating how 802.11w Protected Management Frames (PMF) mitigate this vulnerability.",
      highlights: [
        "Analysis of IEEE 802.11 frame structures and packet injection limitations of low-cost microcontrollers",
        "Laboratory verification of 802.11w PMF protection against spoofed management frames",
        "RF spectrum monitoring and packet loss observation during controlled lab tests"
      ]
    }
  }
];
