<div align="center">

<img src="./public/banner.svg" alt="Project Me — Your Cutest Life Planner" width="100%" />

<br />
<br />

[![React](https://img.shields.io/badge/React-19-e9c8d6?style=for-the-badge&logo=react&logoColor=2e1f2b&labelColor=3d2a39)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-f0d5b8?style=for-the-badge&logo=vite&logoColor=2e1f2b&labelColor=3d2a39)](https://vite.dev/)
[![Local First](https://img.shields.io/badge/Storage-Local--First-d8b4e2?style=for-the-badge&labelColor=3d2a39)](#)
[![Themes](https://img.shields.io/badge/Palettes-6_Themes-b8d8d0?style=for-the-badge&labelColor=3d2a39)](#6-aesthetic-palettes)

<p>
  <em>"You are the author, the architect, and the greatest project of your life."</em>
</p>

</div>

---

## ✨ Overview

**Project Me** is a calm, aesthetic, local-first life planner built with React and Vite. Everything starts from your real daily actions — tasks, habits, energy, water, mood, goals, and reflections — stored privately in your browser's `localStorage` with zero fake stats.

## 🌸 Features

| Space | What Lives Here |
| :--- | :--- |
| **Cosmic Intro** | A floating cloud of everyday thoughts that swirls into a luminous 6-slice mandala wheel when clicked. |
| **Vision** | Real-data bento dashboard: 7-day tasks & habits charts, year-in-numbers, energy log, and life balance radar. |
| **Today** | Morning / Afternoon / Evening schedule, inline task editing, 10-step energy bar, 8-glass water tracker, **Life Wrapped**, and a **Random Daily Affirmation Generator**. |
| **Habits** | 7-day (`M–S`) habit grid grouped by category with daily & weekly check-ins. |
| **Goals** | 52-week year tracker with categorized goals (`Health`, `Travel`, `Life`, `Money`, `Creative`), progress rings, and checkable sub-steps. |
| **To-do** | Custom lists (`Personal`, `Work`, `Shopping`, `Errands`, `Study`, plus your own) with one-click send to **Today**. |
| **Journal & Mood** | **Happiness & Mood Tracker** (`1–5 ♥`) + gentle prompts (*"What made me happy today?"*, *"What am I proud of?"*, *"What do I want to improve tomorrow?"*). |
| **My World** | 8 cozy personal corners: **4×4 Self-Care Bingo**, **Things I'm Proud Of**, **Bucket List**, **Reading Tracker**, **Wishlist**, **Movie & Series Watchlist**, **Playlist Corner**, and **Dream Travel List**. |
| **Monthly Reset** | Guided monthly reset ritual checklist + *Close & Renew* reflection prompts saved per month. |
| **My Future Self** | Warm welcome note on every open + a 6-month growth tracker and dated notes/promises to your future self. |

---

## 🎨 6 Aesthetic Palettes

Switch styles anytime from the **Style** button in the sidebar:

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
```

Then open **http://localhost:5173/** in your browser.

---

## 🗂️ Project Structure

```text
src/
├── components/
│   ├── CosmicIntro.jsx       # Floating thought-cloud -> vortex -> mandala
│   ├── OnboardingWizard.jsx  # Style picker, personal setup & starter template
│   ├── VisionTab.jsx         # Real-data bento overview & charts
│   ├── TodayTab.jsx          # Daily schedule, energy, water & affirmations
│   ├── HabitsTab.jsx         # 7-day habit grid
│   ├── GoalsTab.jsx          # 52-week tracker & categorized goals
│   ├── TodoTab.jsx           # Custom lists & quick move to Today
│   ├── JournalTab.jsx        # Gentle prompts & Happiness/Mood tracker
│   ├── MyWorldTab.jsx        # Self-Care Bingo & 7 personal collections
│   ├── MonthlyResetTab.jsx   # Monthly reset checklist & reflections
│   └── FutureSelfTab.jsx     # 6-month growth chart & letters to future self
├── data/
│   ├── initialData.js        # Date helpers, defaults & empty/starter factories
│   └── themes.js             # 6 glassmorphic CSS variable palettes
├── App.jsx                   # State management, localStorage & export/reset
└── index.css                 # Typography, glass cards & responsive layout
```

---

<div align="center">
  <sub>Made gently for real-life planning · Export or reset your data anytime from <b>Style → Export JSON</b>.</sub>
</div>
