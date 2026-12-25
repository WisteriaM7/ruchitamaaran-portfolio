# Ruchita Maaran — Interactive 3D Portfolio

An interactive 3D driving portfolio built with **Three.js** and **Rapier3D**, customized for **Ruchita Maaran** (AI Engineer & Backend AI Developer). Drive around a stylized 3D world to explore her career timeline, GitHub projects, AI lab experiments, social links, and a playable racing circuit with a local leaderboard.

---

## ✨ Features

- **3D Landing Area** — Custom single-row, physics-enabled `RUCHITA MAARAN` 3D block letters you can knock over with the car.
- **Career Timeline** — Dynamic glowing timeline labels showcasing real internships and milestones:
  - **GenAI Intern** — Ascendion (May–Sep 2025)
  - **ISRO AI Intern** — Agnirva (2025)
  - **Automation & AI** — Krylox LLP (Oct–Dec 2025)
  - **AI Engineer** — School of AI (25 AI Projects · 2026)
  - **ML · Cloud · Cyber** — SmartBridge · Edunet · ServiceNow (2025–26)
  - **Backend AI Intern** — FlyRank AI (2026)
- **Projects Area (8 GitHub Repositories)** — Interactive showcase with custom, topic-themed **CanvasTexture preview cards** and multiple slides per project, linking directly to [github.com/WisteriaM7](https://github.com/WisteriaM7).
- **Lab Area (13 AI & Dev Experiments)** — Scrollable 3D gallery featuring pure visual, zero-text procedural illustrations for both the main display and mini thumbnails.
- **Playable Circuit & Local Leaderboard** — Race against the clock and save your best scores directly in the browser via `localStorage` (`ruchita_circuit_leaderboard`) with no backend server required.
- **Dynamic World** — Day/night cycles, weather effects, foliage, water, tracks, sound effects, and WebGL rendering tuned for broad device compatibility.

---

## 🛠️ Tech Stack

- **3D & Shaders:** [Three.js](https://threejs.org/) (`three/webgpu` + TSL nodes, WebGL mode)
- **Physics:** [Rapier3D](https://rapier.rs/) (`@dimforge/rapier3d`)
- **Build Tool:** [Vite](https://vite.dev/)
- **Animation & Audio:** [GSAP](https://gsap.com/), [Howler.js](https://howlerjs.com/)
- **Styling:** [Stylus](https://stylus-lang.com/)
- **Persistence:** Browser `localStorage` (for local Circuit scores)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)

### Run Locally

```bash
# Install dependencies
npm install

# Start the development server (default: http://localhost:5173/)
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

> **Windows PowerShell tip:** If script execution policy blocks `npm`, use `npm.cmd` instead (e.g., `npm.cmd run dev`).

### Optional: Asset Compression

```bash
npm run compress
```

Runs `scripts/compress.js` on `static/` to compress `.glb`, texture, and UI assets using `gltf-transform`, KTX2/Basis, and `sharp`.

---

## 📁 Key Files

| Path | Purpose |
| --- | --- |
| `sources/index.html` | Page metadata, bio, and UI markup |
| `sources/data/projects.js` | 8 featured GitHub projects and links |
| `sources/data/lab.js` | 13 Lab repositories and links |
| `sources/data/social.js` | GitHub, LinkedIn, email, and contact links |
| `sources/Game/Rendering.js` | Renderer setup (`forceWebGL: true` for stability) |
| `sources/Game/World/Areas/letterGeometries.js` | Procedural 3D block geometries for `RUCHITA MAARAN` |
| `sources/Game/World/Areas/CareerArea.js` | Dynamic Career timeline label textures |
| `sources/Game/World/Areas/projectPreviewCards.js` | Topic-themed preview card generator for Projects |
| `sources/Game/World/Areas/labPreviewArt.js` | Pure visual illustration generator for Lab |
| `sources/Game/World/Areas/CircuitArea.js` | Racing circuit and `localStorage` leaderboard |

---

## 🌐 Deployment

This project builds as a **static site** (`dist/`) and works out of the box on platforms like **Vercel**, **Netlify**, or **GitHub Pages**.

- **Build Command:** `npm run build`
- **Output Directory:** `dist`

---

## 🔗 Connect

- **GitHub:** [@WisteriaM7](https://github.com/WisteriaM7)
- **LinkedIn:** [linkedin.com/in/ruchita-maaran](https://www.linkedin.com/in/ruchita-maaran)
- **Email:** [ruchita.maaran@outlook.com](mailto:ruchita.maaran@outlook.com)

---

## 🙏 Credits

Built on top of the open-source **Folio 2025** 3D portfolio template by **Bruno Simon**. Personalized and extended with Ruchita Maaran's profile, real GitHub repositories, Career timeline milestones, procedural project cards, visual Lab artwork, and local leaderboard persistence.
