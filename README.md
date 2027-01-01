# insta-96-vintage — 90s Analog Edition

> **A Siddharth Production (SP)** · Permanent 90s analog-edition React & Vite feed built with a hover-expand sidebar, sprocket-framed stories, Polaroid post carousels, film-stock stamps, shutter transitions, and interactive account/follow state.

## Overview

**Insta '96** reimagines a classic three-column social feed as a permanent **1996 festival/analog film edition**. Instead of a modern dark-mode replica, the interface uses warm parchment surfaces, chunky hard-shadow framing, film sprockets, Polaroid cards, and per-slide analog metadata (`Kodak Gold 200`, `Fuji Superia 400`, `Portra 160`, `CineStill 800T`, `Ilford HP5`).

## Key Features

- **Permanent 90s Analog Aesthetic:** Warm cream/parchment palette, retro hairline/CRT overlays, date stamps (`'94`–`'98`), and frame counters (`01A`).
- **Hover-Expand Sidebar:** Compact `76px` icon rail on desktop that expands smoothly on hover to reveal labels, `Create new` actions, and unread indicators.
- **Sprocket Stories Bar:** Horizontal stories strip with seen/unseen ring states and active selection feedback.
- **Polaroid Carousel & Shutter Transition:** Multi-slide post swapping (`‹` / `›` + sync dots) with shutter-advance animation, plus interactive like, save, follow, and `Switch` account state.
- **Floating Messages Dock:** Collapsible bottom-right messages drawer with recent threads.

## Project Structure

```text
src/
├── components/
│   ├── Sidebar.jsx
│   ├── StoriesBar.jsx
│   ├── PostCard.jsx
│   ├── RightSidebar.jsx
│   └── MessagesDock.jsx
├── App.jsx
├── index.css
└── main.jsx
index.html
vite.config.js
```

Tech Stack
React, Vite, JavaScript (JSX), CSS Grid & Flexbox

Inline SVG icons and Unsplash/Pravatar media placeholders

Getting Started
Bash
npm install
npm run dev
To verify a production build before pushing:

Bash
npm run build
Siddharth Production Ecosystem
Hub: Siddharth Production — personal archive for software builds, academic milestones, certifications, and visual moments.

HinglishTube: hinglishtube.vercel.app — turn YouTube videos and transcripts into structured Hinglish or English study notes.

Notes (Chrome Extension): notes-chrome-extension.vercel.app — background tab audio recording and timestamped transcripts for online classes.

Connect
GitHub: @siddharth2580

Instagram: @thesiddharth.in

Threads: @thesiddharth.in
