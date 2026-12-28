<div align="center">

<img src="./public/banner.svg" alt="Project Me — Your Cutest Life Planner" width="100%" />

<br />
<br />

<img src="./public/logo.svg" alt="Project Me App Logo" width="64" />

<br />

[![Live on Vercel](https://img.shields.io/badge/Vercel-cuteplanner-f0d5b8?style=for-the-badge&logo=vercel&logoColor=2e1f2b&labelColor=3d2a39)](https://vercel.com/priti-gupta-s-projects/cuteplanner)
[![React](https://img.shields.io/badge/React-19-e9c8d6?style=for-the-badge&logo=react&logoColor=2e1f2b&labelColor=3d2a39)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-f0d5b8?style=for-the-badge&logo=vite&logoColor=2e1f2b&labelColor=3d2a39)](https://vite.dev/)
[![PWA Ready](https://img.shields.io/badge/PWA-Installable-d8b4e2?style=for-the-badge&labelColor=3d2a39)](#install-as-a-web-app-pwa)
[![Themes](https://img.shields.io/badge/Palettes-6_Themes-b8d8d0?style=for-the-badge&labelColor=3d2a39)](#6-aesthetic-palettes)

<p>
  <strong>Vercel Project:</strong> <a href="https://vercel.com/priti-gupta-s-projects/cuteplanner">vercel.com/priti-gupta-s-projects/cuteplanner</a>
</p>

<p>
  <em>"You are the author, the architect, and the greatest project of your life."</em>
</p>

</div>

---

## ✨ Overview

**Project Me** is a calm, Apple-inspired Liquid Glass life planner built with React and Vite. Everything starts from your real daily actions — tasks, habits, energy, water, mood, goals, and reflections — stored locally in your browser's `localStorage` with zero fake stats, and installable as a standalone **Progressive Web App (PWA)** across desktop, tablet, and mobile.

---

## 🌸 Features

| Space | What Lives Here |
| :--- | :--- |
| **Cosmic Intro & Boot** | Frosted loading screen (`LoadingScreen`) followed by a floating cloud of everyday thoughts that swirls into a luminous 6-slice mandala wheel. |
| **Installable Web App** | Automatic **"Add Project Me as a Web App"** popup on refresh with native install prompt + guides for iOS Safari, Android Chrome, Mac Safari, and Desktop. |
| **Vision** | Real-data bento dashboard: 7-day tasks & habits charts, year-in-numbers, energy log, life balance radar, and quick-check habits. |
| **Today** | Morning / Afternoon / Evening schedule, inline task editing, 10-step energy bar, 8-glass water tracker, **Life Wrapped**, and a **Random Daily Affirmation Generator**. |
| **Habits** | 7-day (`M–S`) habit grid grouped by category with daily & weekly check-ins. |
| **Goals** | 52-week year tracker with categorized goals (`Health`, `Travel`, `Life`, `Money`, `Creative`), progress rings, and checkable sub-steps. |
| **To-do** | Custom lists (`Personal`, `Work`, `Shopping`, `Errands`, `Study`, plus your own) with one-click send to **Today**. |
| **Journal & Mood** | **Happiness & Mood Tracker** (`1–5 ♥`) + gentle prompts (*"What made me happy today?"*, *"What am I proud of?"*, *"What do I want to improve tomorrow?"*). |
| **My World** | 8 cozy personal corners: **4×4 Self-Care Bingo**, **Things I'm Proud Of**, **Bucket List**, **Reading Tracker**, **Wishlist**, **Movie & Series Watchlist**, **Playlist Corner**, and **Dream Travel List**. |
| **Monthly Reset** | Guided monthly reset ritual checklist + *Close & Renew* reflection prompts saved per month. |
| **My Future Self** | Warm welcome note on every open + a 6-month growth tracker and dated notes/promises to your future self. |

---

## 📱 Install as a Web App (PWA)

- **Custom App Icon**: Bespoke Plum & Champagne cosmic mandala icon ([`public/logo.svg`](./public/logo.svg)).
- **Offline & Standalone**: Configured with [`public/manifest.webmanifest`](./public/manifest.webmanifest), [`public/sw.js`](./public/sw.js), and [`vercel.json`](./vercel.json).
- **Responsive Across All Devices**:
  - **Desktop (`> 860px`)**: `86px` frosted left sidebar rail.
  - **Mobile & Tablet (`<= 860px`)**: Compact `58px` top header + Apple-style floating frosted bottom dock, tested cleanly down to `320px`.

---

## 🎨 6 Aesthetic Palettes

Switch styles anytime from **Style** in the sidebar (or **Style → Install Web App** / **Export JSON** / **Start fresh**):

1. **Plum & champagne** *(default)*
2. **Graphite & moonlight**
3. **Rose & blush**
4. **Forest & gold**
5. **Midnight & lilac**
6. **Champagne & caramel**

---

## 🚀 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/pritigupta0422/Planner.git
cd Planner

# 2. Install dependencies
npm install

# 3. Start the local dev server
npm run dev

# 4. Run lint & production build
npm run lint
npm run build
```

Then open **http://localhost:5173/** in your browser.

---

## 🗂️ Project Structure

```text
public/
├── banner.svg                # GitHub README hero banner
├── favicon.svg               # Browser tab icon
├── logo.svg                  # Custom Project Me squircle app logo
├── manifest.webmanifest      # PWA standalone manifest
└── sw.js                     # Offline-capable service worker
src/
├── components/
│   ├── CosmicIntro.jsx       # Floating thought-cloud -> vortex -> mandala
│   ├── FutureSelfTab.jsx     # 6-month growth chart & letters to future self
│   ├── GoalsTab.jsx          # 52-week tracker & categorized goals
│   ├── HabitsTab.jsx         # 7-day habit grid
│   ├── InstallAppPopup.jsx   # Cross-device "Add as Web App" refresh popup
│   ├── JournalTab.jsx        # Gentle prompts & Happiness/Mood tracker
│   ├── LoadingScreen.jsx     # Frosted Apple-style boot animation
│   ├── MonthlyResetTab.jsx   # Monthly reset checklist & reflections
│   ├── MyWorldTab.jsx        # Self-Care Bingo & 7 personal collections
│   ├── OnboardingWizard.jsx  # Style picker, personal setup & starter template
│   ├── TodayTab.jsx          # Daily schedule, energy, water & affirmations
│   ├── TodoTab.jsx           # Custom lists & quick move to Today
│   └── VisionTab.jsx         # Real-data bento overview & charts
├── data/
│   ├── initialData.js        # Date helpers, defaults & empty/starter factories
│   └── themes.js             # 6 glassmorphic CSS variable palettes
├── App.jsx                   # State management, PWA events, localStorage & export/reset
├── index.css                 # Apple Liquid Glass UI, animations & responsive layout
└── main.jsx                  # React entry & service worker registration
vercel.json                   # Vercel SPA rewrites & PWA headers
```

---

<div align="center">
  <sub>Made gently for real-life planning · <a href="https://vercel.com/priti-gupta-s-projects/cuteplanner">Vercel Deployment</a> · Export or reset your data anytime from <b>Style → Export JSON</b>.</sub>
</div>
