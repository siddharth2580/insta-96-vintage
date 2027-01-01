 <div align="center">

# 📸 insta-96-vintage — Vintage Edition

### A 90s Analog Social Experience

**A Siddharth Production (SP)**

Reimagining the social media experience through the aesthetics of 1996 — inspired by vintage 35mm photography, Polaroid prints, analog film textures, and nostalgic editorial design.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Project-E06D27?style=for-the-badge&logo=vercel&logoColor=white)](https://insta-96-vintage.vercel.app/)
[![Live Hub](https://img.shields.io/badge/Live_Hub-Siddharth_Production-8C1515?style=for-the-badge)](https://siddharthproduction.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/siddharth2580/insta-96-vintage)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Powered-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

**[Live Application](https://insta-96-vintage.vercel.app/) · [Portfolio](https://siddharthproduction.vercel.app/) · [HinglishTube](https://hinglishtube.vercel.app/) · [Notes Extension](https://notes-chrome-extension.vercel.app/)**

</div>

---

## 📖 Overview

**Insta '96** is a vintage-inspired social media interface that reimagines the familiar social feed as a permanent **1996 analog photography experience**.

Instead of following conventional dark-mode social media aesthetics, the project embraces the visual language of classic film photography, retro print layouts, and nostalgic editorial design.

Every interface element — from navigation and stories to post cards and transitions — is carefully designed around a cohesive analog design system.

The experience combines interactive React components, custom CSS animations, responsive layouts, and client-side state management to create an immersive retro-inspired social feed.

### Design Philosophy

- **Analog Aesthetics:** Inspired by 35mm film, vintage cameras, and Polaroid photography.
- **Editorial Layouts:** Warm parchment surfaces, bold outlines, and structured compositions.
- **Retro Interactions:** Smooth hover transitions, shutter-inspired animations, and interactive navigation.
- **Modern Engineering:** Modular React architecture and responsive component-driven development.

---

## ✨ Key Features

### 1. Permanent 90s Analog Design System

A consistent visual identity inspired by vintage photography and classic film laboratories.

- Warm parchment background (`#e8dec8`).
- Chunky dark borders (`2px solid #241911`).
- Hard retro drop shadows.
- Kodak-inspired and Polaroid festival color stripes.
- Subtle CRT-style hairline overlay.
- Vintage editorial typography and layouts.

### 2. Hover-Expandable Navigation Rail

A compact, sticky navigation sidebar designed to maximize available screen space.

- Default collapsed width: `76px`.
- Expanded hover width: `248px`.
- Smooth width transitions.
- Navigation labels revealed on hover.
- Integrated Create New actions.
- Unread message indicators.
- Main feed remains stable during expansion.

### 3. 35mm Film-Strip Stories

A horizontally scrollable stories section inspired by traditional photographic film strips.

- Sprocket-hole inspired film borders.
- Distinct seen and unseen story states.
- Horizontal scrolling interaction.
- Active story selection feedback.
- Vintage film-strip visual treatment.

### 4. Polaroid Post Carousel

A multi-slide photography experience presented through vintage Polaroid-inspired post cards.

- Previous and next slide navigation.
- Synchronized carousel dot indicators.
- Shutter-inspired slide transition animations.
- Per-slide film-stock metadata.
- Vintage photographic date stamps.
- Frame identification counters.

**Supported film-stock labels:**

| Film Stock | Label |
|---|---|
| Kodak | `KODAK GOLD 200` |
| Fujifilm | `FUJI SUPERIA 400` |
| Kodak | `PORTRA 160` |
| CineStill | `CINESTILL 800T` |
| Ilford | `ILFORD HP5` |

Additional photographic details include:

- Date stamps (`'94`–`'98`).
- Frame counters (`01A`).
- Analog-inspired image presentation.

### 5. Interactive Client-Side State Management

Interactive functionality powered by React state management.

- Optimistic like and save toggles.
- Account switching between `ryan.keller` and `claire.bennett`.
- Follow and following state management.
- Expandable suggestions section.
- Collapsible floating Messages drawer.
- Interactive navigation and component states.

### 6. Responsive User Interface

Designed to provide a consistent experience across different screen sizes.

- Desktop-friendly three-column layout.
- Adaptive navigation and content sections.
- Responsive component behavior.
- Optimized layouts for tablet and compact viewports.

---

## 🛠️ Tech Stack

The project uses a lightweight React and Vite frontend architecture.

| Category | Technology |
|---|---|
| UI Library | React 18 |
| Language | JavaScript (JSX) |
| Build Tool | Vite |
| Styling | Custom CSS |
| Layout | CSS Grid & Flexbox |
| Design Tokens | CSS Variables |
| Animations | CSS Keyframes |
| Icons | Inline SVG |
| Image Assets | Unsplash & Pravatar |
| Deployment | Vercel |

---

## 📁 Project Architecture

The application follows a modular component-based structure to keep the interface organized and maintainable.

```text
insta-96-vintage/
│
├── index.html
├── vite.config.js
│
└── src/
    │
    ├── components/
    │   ├── Sidebar.jsx
    │   ├── StoriesBar.jsx
    │   ├── PostCard.jsx
    │   ├── RightSidebar.jsx
    │   └── MessagesDock.jsx
    │
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

### Component Responsibilities

| File | Responsibility |
|---|---|
| `Sidebar.jsx` | Hover-expand navigation rail and navigation actions. |
| `StoriesBar.jsx` | Horizontally scrollable, sprocket-framed stories section. |
| `PostCard.jsx` | Polaroid-style post cards, carousel navigation, and film metadata. |
| `RightSidebar.jsx` | Account switching, suggested accounts, and footer information. |
| `MessagesDock.jsx` | Floating, collapsible messages interface. |
| `App.jsx` | Application orchestration, shared state, and three-column layout. |
| `index.css` | Design tokens, global styles, retro effects, and keyframe animations. |
| `main.jsx` | React application entry point. |

---

## 🚀 Getting Started

Follow the instructions below to run Insta '96 locally.

### Prerequisites

Make sure the following tools are installed:

- [Node.js](https://nodejs.org/) (LTS recommended).
- npm (included with Node.js).
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/siddharth2580/insta-96-vintage.git
```

### 2. Navigate to the Project Directory

```bash
cd insta-96-vintage
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Vite will start the local development server. Open the URL displayed in your terminal (typically `http://localhost:5173`).

---

## 📦 Production Build

To generate an optimized production build:

```bash
npm run build
```

The production-ready output will be generated inside the `dist/` directory.

### Preview the Production Build

```bash
npm run preview
```

This starts a local server to preview the generated production build.

---

## 🌐 Deployment

The project is deployed using **Vercel**.

**Live Application:**  
https://insta-96-vintage.vercel.app/

For deployment, connect the GitHub repository to Vercel and configure the standard Vite build settings:

| Configuration | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

---

## 🏛️ Siddharth Production Ecosystem

**Siddharth Production (SP)** is a personal digital ecosystem focused on software projects, creative experimentation, academic milestones, certifications, and digital experiences.

Explore other projects from the ecosystem:

### 1. Insta '96 — Vintage Edition

A permanent 90s analog-inspired social feed featuring film-strip stories, Polaroid carousels, and interactive social components.

[Visit Live Application](https://insta-96-vintage.vercel.app/)

### 2. Siddharth Production — Digital Hub

A central portfolio and digital archive featuring an editorial design system, light/dark mode, and English/Hinglish language switching.

[Visit Website](https://siddharthproduction.vercel.app/)

### 3. HinglishTube

A YouTube learning companion that transforms video content and transcripts into structured study notes in Hinglish or English.

Features include:

- Short and Long note generation modes.
- English and Hinglish output.
- Bring-your-own API key workflow.

[Visit HinglishTube](https://hinglishtube.vercel.app/)

### 4. Notes — Chrome Extension

A Manifest V3 Chrome extension designed for online learning.

- Background tab audio recording for online classes.
- Timestamped transcript generation.
- Browser-based private workflow.

[Visit Notes Extension](https://notes-chrome-extension.vercel.app/)

---

## 👨‍💻 Author

**Siddharth**  
Founder / Creator — **Siddharth Production (SP)**

A personal software development and creative technology initiative focused on building useful digital products, experimenting with modern web technologies, and creating distinctive user experiences.

### Connect

| Platform | Profile |
|---|---|
| Portfolio | [siddharthproduction.vercel.app](https://siddharthproduction.vercel.app/) |
| GitHub | [@siddharth2580](https://github.com/siddharth2580) |
| Instagram | [@thesiddharth.in](https://www.instagram.com/thesiddharth.in/) |
| Threads | [@thesiddharth.in](https://www.threads.net/@thesiddharth.in) |

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Test the application locally.
5. Commit your changes with a descriptive message.
6. Open a Pull Request describing your contribution.

```bash
git checkout -b feature/your-feature-name
git commit -m "feat: add your feature"
git push origin feature/your-feature-name
```

---

## 📄 License

No license has currently been specified for this repository.

Unless a license is added, all rights remain with the copyright holder. Please contact the repository owner before redistributing or using the project beyond applicable legal permissions.

---

<div align="center">

### Made with curiosity, creativity & code.

**Siddharth Production (SP)**

*Reimagining the digital experience, one project at a time.*

[Live Application](https://insta-96-vintage.vercel.app/) · [Website](https://siddharthproduction.vercel.app/) · [GitHub](https://github.com/siddharth2580) · [Instagram](https://www.instagram.com/thesiddharth.in/) · [Threads](https://www.threads.com/@thesiddharth.in?xmt=AQG0MEPzNrlF2USg-V7X-J1OvUAt5lk4OED1bkB-TbvsKKo)

© Siddharth Production

</div>
