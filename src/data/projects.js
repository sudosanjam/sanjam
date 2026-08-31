export const projectFilters = [
  "ALL",
  "OFFENSIVE SECURITY",
  "NETWORK SECURITY",
  "WIRELESS SECURITY",
  "HARDWARE SECURITY",
  "LINUX",
  "AUTOMATION",
  "RESEARCH"
];

export const projects = [
  {
    id: "proj-01",
    num: "01",
    title: "BLE / Wi-Fi / RF Cybersecurity Hardware Project",
    categories: ["WIRELESS SECURITY", "HARDWARE SECURITY", "RESEARCH"],
    description: "A cybersecurity hardware project exploring wireless attack surfaces across BLE, Wi-Fi and RF environments using embedded microcontrollers.",
    technologies: ["ESP32", "BLE", "Wi-Fi", "RF", "Embedded Security"],
    responsibleUse: "Wireless protocol analysis and RF spectrum auditing.",
    githubUrl: null,
    hasGithub: false,
    hardwareType: "ESP32",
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
    id: "proj-02",
    num: "02",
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
    id: "proj-03",
    num: "03",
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
    id: "proj-04",
    num: "04",
    title: "ESP8266 Wi-Fi Deauthentication Security Project",
    categories: ["WIRELESS SECURITY", "NETWORK SECURITY", "HARDWARE SECURITY", "RESEARCH"],
    description: "An ESP8266 cybersecurity hardware project exploring IEEE 802.11 management frame vulnerabilities and analyzing 802.11w PMF defense mechanisms.",
    technologies: ["ESP8266", "Wi-Fi", "802.11", "Wireless Security", "Embedded Security", "Spacehuhn"],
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
  },
  {
    id: "proj-05",
    num: "05",
    title: "Kali Linux Automation Toolkit",
    categories: ["LINUX", "AUTOMATION"],
    description: "A collection of Bash utilities and scripts designed to automate Kali Linux installation, configuration, and recurring security workflows.",
    technologies: ["Bash", "Kali Linux", "Linux", "Automation"],
    responsibleUse: "System setup acceleration and repetitive task automation.",
    githubUrl: "https://github.com/sudosanjam",
    hasGithub: true,
    details: {
      overview: "Modular shell scripts designed to initialize, harden, and customize fresh Kali Linux instances, auto-configuring repositories, core pentesting utilities, dotfiles, and diagnostic environments.",
      highlights: [
        "Automated dependency resolution and toolchain compilation",
        "Network interface configuration and monitor-mode presets",
        "Custom aliases and workflow shortcuts for security auditing"
      ]
    }
  },
  {
    id: "proj-06",
    num: "06",
    title: "Termux Toolkit",
    categories: ["LINUX", "AUTOMATION"],
    description: "Automation and configuration utilities for deploying a practical mobile Linux security environment on Android using Termux.",
    technologies: ["Termux", "Android", "Linux", "Bash", "Automation"],
    responsibleUse: "Mobile security auditing and portable CLI workstation setup.",
    githubUrl: "https://github.com/sudosanjam/Termux-Setup",
    hasGithub: true,
    repoName: "sudosanjam/Termux-Setup",
    details: {
      overview: "An automated bootstrap script for Termux on Android devices, creating a fully functional command-line workstation with essential CLI tools, compilers, and networking diagnostics.",
      highlights: [
        "One-step installation of CLI utilities, Python, C toolchains, and git",
        "Customized Zsh/Bash environment with optimized keybindings for touch devices",
        "Storage permission configuration and repository mirror management"
      ]
    }
  },
  {
    id: "proj-07",
    num: "07",
    title: "Kali OSINT",
    categories: ["OFFENSIVE SECURITY", "RESEARCH", "LINUX"],
    description: "OSINT collection, reconnaissance, and digital footprint aggregation tooling designed for security investigations in Kali Linux.",
    technologies: ["Python", "Bash", "OSINT", "Kali Linux", "Security Tooling"],
    responsibleUse: "Passive open-source intelligence gathering and reconnaissance.",
    githubUrl: "https://github.com/sudosanjam/Kali-osint",
    hasGithub: true,
    repoName: "sudosanjam/Kali-osint",
    details: {
      overview: "A specialized repository providing reconnaissance scripts, metadata extraction helpers, and automated investigative routines for passive open-source intelligence gathering.",
      highlights: [
        "Passive domain and endpoint reconnaissance automation",
        "Metadata parsing and digital footprint aggregation",
        "Seamless integration with Kali Linux analysis suites"
      ]
    }
  },
  {
    id: "proj-08",
    num: "08",
    title: "NetHunter Rootless",
    categories: ["LINUX", "OFFENSIVE SECURITY"],
    description: "Rootless Kali NetHunter deployment and environment optimization scripts for mobile penetration testing on Android.",
    technologies: ["Kali NetHunter", "Android", "Bash", "Linux", "Security Testing"],
    responsibleUse: "Mobile assessment and PRoot environment orchestration.",
    githubUrl: "https://github.com/sudosanjam/nethunter-rootless",
    hasGithub: true,
    repoName: "sudosanjam/nethunter-rootless",
    details: {
      overview: "Optimized setup and runtime scripts for running Kali NetHunter in a non-root PRoot container on Android, granting access to the full Kali tool repository without requiring device bootloader unlocking or root access.",
      highlights: [
        "Automated PRoot architecture verification and rootfs extraction",
        "VNC server auto-configuration for mobile GUI access (Kex)",
        "Resource-constrained execution optimizations for Android mobile hardware"
      ]
    }
  }
];
