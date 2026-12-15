# Sanjam Bhardwaj — Cybersecurity Portfolio & Interactive CV

A high-performance, responsive personal cybersecurity portfolio website for **Sanjam Bhardwaj**, designed with a modern SOC/Linux terminal aesthetic and deployed as a static website on **Vercel** ([sudosanjam.vercel.app](https://sudosanjam.vercel.app/)).

---

## 🛡️ Professional Identity

- **Primary Title**: Cybersecurity Enthusiast & IT Student
- **Supporting Title**: Security Engineering · Networking · Linux · Python Automation · Wireless Research
- **Core Narrative**: *"Building, breaking, analyzing and securing systems."*
- **Primary Purpose**: Explore → Understand → Inspect work on GitHub → Contact directly.
- **Note**: The portfolio acts as an interactive CV. Traditional CVs are provided upon direct contact.

---

## 📸 Featured Projects & Telemetry Previews

| Project | Telemetry / Output | Direct Repository |
|---|---|---|
| **01. LANShare** | 100% offline local-network sharing utility with WebSocket sync & tray controls | [sudosanjam/LANShare](https://github.com/sudosanjam/LANShare) |
| **02. Morphix** | Universal offline file conversion suite with PDF Dark Mode, Web GUI & CLI | [sudosanjam/Morphix](https://github.com/sudosanjam/Morphix) |
| **03. Vault** | Local-first personal knowledge graph with Markdown + YAML & atmospheric themes | [sudosanjam/Vault](https://github.com/sudosanjam/Vault) |
| **04. Wireless Analyzer** | Tactical canvas radar & local offline web dashboard (`http://127.0.0.1:8000`) | [sudosanjam/wireless-analyzer](https://github.com/sudosanjam/wireless-analyzer) |
| **05. Alpha** | Termux-native rootless wireless observation TUI with live contact tracking | [sudosanjam/Alpha](https://github.com/sudosanjam/Alpha) |
| **06. TP-Link AC600 Driver Suite (tp-driver)** | Diagnostic CLI verifying RTL8821AU detection & monitor mode | [sudosanjam/tp-driver](https://github.com/sudosanjam/tp-driver) |
| **07. Kali Linux Post-Install Script** | Modular CLI bootstrap flags for dev, containers & reversing | [sudosanjam/kali-setup](https://github.com/sudosanjam/kali-setup) |
| **08. Termux Dev & Pentest Suite** | Automated non-root environment setup & verification banner | [sudosanjam/Termux-Setup](https://github.com/sudosanjam/Termux-Setup) |
| **09. BLE / Wi-Fi / RF Hardware Node** | Physical ESP32 dual-antenna prototype for RF protocol analysis | *Hardware Lab Prototype* |

---

## 🗂️ Project Structure

```
webcv/
├── public/
│   ├── images/                 # Project screenshots & hardware lab telemetry photos
│   │   ├── alpha-preview.png
│   │   ├── wireless-analyzer-preview.png
│   │   ├── tp-driver-preview.png
│   │   ├── kali-setup-preview.png
│   │   ├── termux-setup-preview.jpg
│   │   └── rf-hardware-bench.jpg
│   └── favicon.svg             # Terminal prompt cyber icon
├── src/
│   ├── components/             # Reusable React components
│   │   ├── Navbar.jsx          # Header with active section tracking & mobile menu
│   │   ├── Hero.jsx            # Hero split layout with telemetry badges
│   │   ├── Terminal.jsx        # Interactive terminal sandbox with custom commands
│   │   ├── About.jsx           # Background narrative & systems-first philosophy
│   │   ├── SecurityFocus.jsx   # 6 core security domain cards
│   │   ├── SecurityArsenal.jsx # Grouped technical toolchain cards
│   │   ├── Experience.jsx      # Vertical timeline (2020-2026) + milestone progression
│   │   ├── Projects.jsx        # 12 featured projects with image preview frames & lightboxes
│   │   ├── SecurityLab.jsx     # SOC lab environment dashboard
│   │   ├── HardwareMap.jsx     # Microcontroller tree & physical RF testbench showcase
│   │   ├── Certifications.jsx  # 2x2 primary credential grid + expandable training
│   │   ├── Research.jsx        # IEEE Threat Modeling publication showcase
│   │   ├── Education.jsx       # Amity University B.Tech CSE details
│   │   ├── GithubSection.jsx   # 8 Public GitHub repositories & sudosanjam profile
│   │   ├── Contact.jsx         # Contact channels, mailto trigger, and CV info
│   │   └── Footer.jsx          # "Stay curious. Stay secure." + quick links
│   ├── data/                   # Data layer
│   │   ├── experience.js       # Verified cybersecurity internships & timeline
│   │   ├── projects.js         # Security research & hardware project definitions (12 projects)
│   │   ├── certifications.js   # Primary & additional certifications
│   │   ├── skills.js           # Security focus areas & grouped arsenal utilities
│   │   ├── lab.js              # Hardware lab tree & testbench configuration
│   │   └── research.js         # Academic publications & research papers
│   ├── App.jsx                 # Main layout & intersection observer scroll-spy
│   ├── main.jsx                # Application root mount
│   └── index.css               # Tailwind directives, custom scrollbars, and cyber styling
├── index.html                  # SEO metadata, Open Graph tags & Google Fonts
├── tailwind.config.js          # Pastel cyber palette (#0F1117, #89B4FA, #94E2D5) & font stacks
├── vite.config.js              # Vite build config with relative base for GitHub Pages
└── package.json                # Project dependencies and build scripts
```

---

## ⚡ Quick Start & Development

### 1. Prerequisites
- **Node.js**: LTS version (v18+)

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Locally (Development Server)
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 4. Create Production Build
```bash
npm run build
```
This generates a static, optimized distribution in the `dist/` directory ready for deployment.

### 5. Preview Production Build
```bash
npm run preview
```

---

## 🖥️ Interactive Terminal Sandbox

The terminal sandbox in the Hero section (`src/components/Terminal.jsx`) is a simulated frontend command line that provides rich in-terminal outputs without jumping away from the current view.

### Supported Commands:
- `whoami`: Displays profile identity, focus areas, and learning status
- `help`: Lists all available commands with descriptions
- `skills`: Displays core focus areas & technical arsenal breakdown
- `experience`: Displays the 5 verified cybersecurity internships (2020–2026)
- `projects`: Displays the 12 cybersecurity hardware & software projects
- `lab`: Displays security lab environment status & hardware topology
- `certifications`: Displays IIT, Cisco & EC-Council credentials
- `research`: Displays IEEE and academic publications
- `education`: Displays Amity University B.Tech CSE details and CGPA
- `github`: Displays 8 public repository direct links
- `contact`: Displays email (`sanjambhardwaj3@gmail.com`), LinkedIn, and contact info
- `clear`: Clears the terminal screen output

---

## 🔒 Security & Privacy Notes

- **Zero Server-Side Dependency**: 100% static HTML/CSS/JS. No database, server, or backend needed.
- **Responsible Disclosure & Research**: All offensive security descriptions adhere to authorized research and educational laboratory framing.
- **No Private Credentials**: No API keys, tokens, or sensitive variables are included.
