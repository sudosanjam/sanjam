# Sanjam Bhardwaj — Cybersecurity Portfolio & Interactive CV

A high-performance, responsive personal cybersecurity portfolio website for **Sanjam Bhardwaj**, designed with a modern SOC/Linux terminal aesthetic and deployed as a static website on **GitHub Pages** (`https://sudosanjam.github.io`).

---

## 🛡️ Professional Identity

- **Primary Title**: Cybersecurity Enthusiast
- **Supporting Title**: Security Engineering · Networking · Linux · Ethical Hacking
- **Core Narrative**: *"Building, breaking, analyzing and securing systems."*
- **Primary Purpose**: Explore → Understand → Inspect work on GitHub → Contact directly.
- **Note**: The portfolio acts as an interactive CV. Traditional CVs are provided upon direct contact.

---

## 🗂️ Project Structure

```
webcv/
├── public/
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
│   │   ├── Projects.jsx        # 8 featured projects with category filter tabs
│   │   ├── SecurityLab.jsx     # SOC lab environment dashboard
│   │   ├── HardwareMap.jsx     # Hardware topology & microcontroller tree visual
│   │   ├── Certifications.jsx  # 2x2 primary credential grid + expandable training
│   │   ├── Research.jsx        # IEEE Threat Modeling publication showcase
│   │   ├── Education.jsx       # Amity University B.Tech CSE details
│   │   ├── GithubSection.jsx   # Public GitHub repositories & sudosanjam profile
│   │   ├── Contact.jsx         # Contact channels, mailto trigger, and CV info
│   │   └── Footer.jsx          # "Stay curious. Stay secure." + quick links
│   ├── data/                   # Data layer (EDIT YOUR CONTENT HERE!)
│   │   ├── experience.js       # Verified cybersecurity internships & timeline
│   │   ├── projects.js         # Security research & hardware project definitions
│   │   ├── certifications.js   # Primary & additional certifications
│   │   ├── skills.js           # Security focus areas & grouped arsenal utilities
│   │   ├── lab.js              # Hardware lab tree & testbench configuration
│   │   └── research.js         # Academic publications & research papers
│   ├── App.jsx                 # Main layout & intersection observer scroll-spy
│   ├── main.jsx                # Application root mount
│   └── index.css               # Tailwind directives, custom scrollbars, and cyber styling
├── index.html                  # SEO metadata, Open Graph tags & Google Fonts
├── tailwind.config.js          # Color palette (#080A0F, #00D9FF, etc.) & font stacks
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

## ✏️ How to Edit Information

All portfolio content is decoupled into the `src/data/` directory so you don't have to touch complex React code to update your info:

### 1. Your Configured Email Address
- Configured as `mailto:sanjambhardwaj3@gmail.com` across `Hero.jsx`, `Contact.jsx`, and `Footer.jsx`.

### 2. Updating Experiences
- Open [`src/data/experience.js`](src/data/experience.js).
- Add, remove, or modify experience entries in the `experiences` array.
- Update milestones in `experienceProgression`.

### 3. Adding or Updating Projects
- Open [`src/data/projects.js`](src/data/projects.js).
- Add new items to the `projects` array.
- Set `hasGithub: true` and provide `githubUrl` if a public repository exists; set `hasGithub: false` for offline/hardware laboratory prototypes.

### 4. Editing Certifications
- Open [`src/data/certifications.js`](src/data/certifications.js).
- Edit `primaryCertifications` for the top 4 2x2 grid.
- Edit `additionalTraining` for the collapsible coursework section.

### 5. Modifying Technical Skills & Arsenal
- Open [`src/data/skills.js`](src/data/skills.js).
- Update `securityFocusAreas` or `securityArsenal` arrays.

### 6. Updating Research Publications
- Open [`src/data/research.js`](src/data/research.js).
- Update paper titles, publisher details, abstracts, or area tags.

### 7. Customizing Colors
- Open [`tailwind.config.js`](tailwind.config.js).
- Modify the `cyber` color definitions:
  - `bg`: Background (`#080A0F`)
  - `surface`: Surface (`#0D1117`)
  - `accent`: Primary cyan (`#00D9FF`)
  - `green`: Status green (`#00E676`)
  - `warning`: Amber (`#FFB000`)
  - `critical`: Red (`#FF4D4D`)

---

## 🖥️ How the Interactive Terminal Works

The terminal sandbox in the Hero section (`src/components/Terminal.jsx`) is a simulated frontend command line that provides rich in-terminal outputs without jumping away from the current view.

### Supported Commands:
- `whoami`: Displays profile identity, focus areas, and learning status
- `help`: Lists all available commands with descriptions
- `skills`: Displays core focus areas & technical arsenal breakdown
- `experience`: Displays the 5 verified cybersecurity internships (2020–2026)
- `projects`: Displays the 8 cybersecurity hardware & software projects
- `lab`: Displays security lab environment status & hardware topology
- `certifications`: Displays IIT, Cisco & EC-Council credentials
- `research`: Displays IEEE and academic publications
- `education`: Displays Amity University B.Tech CSE details and CGPA
- `github`: Displays public repository links
- `contact`: Displays email (`sanjambhardwaj3@gmail.com`), LinkedIn, and contact info
- `clear`: Clears the terminal screen output

---

## 🌐 Deploying to GitHub Pages (`sudosanjam.github.io`)

### Method 1: Using GitHub Actions (Recommended)
1. Push this repository to `https://github.com/sudosanjam/sudosanjam.github.io`.
2. Go to repository **Settings** → **Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. GitHub will automatically run the static build and publish the website to `https://sudosanjam.github.io`.

### Method 2: Manual Deploy via `gh-pages` Branch
1. Run `npm run build`.
2. Push the contents of the `dist/` directory to the `main` (or `gh-pages`) branch of `sudosanjam.github.io`.

---

## 🔒 Security & Privacy Notes

- **Zero Server-Side Dependency**: 100% static HTML/CSS/JS. No database, server, or backend needed.
- **Responsible Disclosure & Research**: All offensive security descriptions adhere to authorized research and educational laboratory framing.
- **No Private Credentials**: No API keys, tokens, or sensitive variables are included.
