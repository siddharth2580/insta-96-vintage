<div align="center">

# insta-96-vintage — 90s Analog Edition

**A Siddharth Production (SP)**

A permanent 90s analog-edition social feed reimagined as a 1996 limited-edition film lab — featuring a hover-expand icon rail, sprocket-framed stories, Polaroid post carousels, film-stock stamps, shutter transitions, and interactive state management.

[![Live Demo](https://img.shields.io/badge/Live_Demo-insta--96--vintage.vercel.app-E06D27?style=for-the-badge&logo=vercel&logoColor=white)](https://insta-96-vintage.vercel.app/)
[![Live Hub](https://img.shields.io/badge/Live_Hub-Siddharth_Production-8C1515?style=for-the-badge)](https://siddharthproduction.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-siddharth2580-181717?style=for-the-badge&logo=github)](https://github.com/siddharth2580)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

[**Live App**](https://insta-96-vintage.vercel.app/) · [**Live Hub**](https://siddharthproduction.vercel.app/) · [**HinglishTube**](https://hinglishtube.vercel.app/) · [**Notes Extension**](https://notes-chrome-extension.vercel.app/)

</div>

---

## Overview

**Insta '96** moves away from standard dark-mode Instagram clone tutorials by committing to a **permanent 1996 analog & festival-edition design system**. Every surface, border, transition, and post card is styled after vintage 35mm film strips, Polaroid prints, and warm parchment editorial layouts — engineered with modular, production-ready React components.

## Key Features

- **Permanent 90s Analog Design System** — Warm parchment background (`#e8dec8`), chunky bevel borders (`2px solid #241911`), hard retro drop shadows, Kodak/Polaroid festival stripes, and subtle CRT hairline overlay.
- **Hover-Expand Navigation Rail** — Compact `76px` sticky icon sidebar that expands smoothly on hover to `248px` to reveal labels, `Create new` actions, and unread message badges without shifting the main feed.
- **35mm Film-Strip Stories Bar** — Horizontal scrollable stories container wrapped in film-sprocket borders with unseen/seen ring states and active selection feedback.
- **Polaroid Post Carousel & Shutter Transition** — Multi-slide photo carousel (`‹` / `›` navigation + synced dot indicators), shutter-advance keyframe animations, per-slide film-stock tags (`KODAK GOLD 200`, `FUJI SUPERIA 400`, `PORTRA 160`, `CINESTILL 800T`, `ILFORD HP5`), date stamps (`'94`–`'98`), and frame counters (`01A`).
- **Interactive Client State** — Optimistic like/save toggles, account switching (`ryan.keller` ↔ `claire.bennett`), follow/following state, expandable suggestions list (`See all`), and a collapsible floating **Messages** drawer.
- **Responsive Layout** — Adapts cleanly across desktop, tablet, and compact viewports.

## Architecture & Folder Structure

```text
insta-96-vintage/
├── index.html
├── vite.config.js
└── src/
    ├── components/
    │   ├── Sidebar.jsx        # Hover-expand 76px → 248px icon navigation rail
    │   ├── StoriesBar.jsx     # Sprocket-framed horizontal stories strip
    │   ├── PostCard.jsx       # Polaroid carousel card with film-stock metadata
    │   ├── RightSidebar.jsx   # Account switcher, suggestions & footer
    │   └── MessagesDock.jsx   # Floating collapsible messages drawer
    ├── App.jsx                # Lifted state & 3-column layout orchestration
    ├── index.css              # Design tokens, retro styling & keyframe animations
    └── main.jsx               # React entry point

Tech StackLayerTechnologyUI LibraryReact (JSX, Functional Components, Hooks)Bundler / Dev ServerViteStylingCustom CSS Grid, Flexbox, CSS Variables & Keyframe AnimationsIcons & AssetsInline SVGs, Unsplash, PravatarDeploymentVercelGetting StartedClone the repository and run it locally:Bashgit clone [https://github.com/siddharth2580/insta-96-vintage.git](https://github.com/siddharth2580/insta-96-vintage.git)
cd insta-96-vintage
npm install
npm run dev
Build for production:Bashnpm run build
npm run preview
Siddharth Production (SP) EcosystemA personal digital hub for software builds, academic milestones, certifications, and visual moments.Insta '96 (Live Demo) — Permanent 90s analog feed edition deployed on Vercel.Siddharth Production — Central portfolio and digital archive featuring an editorial design system, light/dark mode, and English/Hinglish (EN | HI) toggle.HinglishTube — Turn YouTube videos and transcripts into structured study notes in Hinglish or English (Short mode & Long mode, bring your own API key).Notes (Chrome Extension) — Manifest V3 Chrome extension that records online class tab audio in the background and generates timestamped transcripts privately in your browser.ConnectLive Project: insta-96-vintage.vercel.appWebsite: siddharthproduction.vercel.appGitHub: github.com/siddharth2580Instagram: @thesiddharth.inThreads: @thesiddharth.inBuilt with curiosity by Siddharth · Siddharth Production (SP)
