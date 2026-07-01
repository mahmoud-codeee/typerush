<div align="center">

# ⚡ TypeRush

**Real-time typing speed test — clean, fast, and distraction-free.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-mahmoud--codeee.github.io-orange?style=for-the-badge&logo=github)](https://mahmoud-codeee.github.io/typerush/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

> Type. Track. Improve. No sign-up, no clutter — just you and the clock.

</div>

---

## 📸 Preview

> **Live site:** [mahmoud-codeee.github.io/typerush](https://mahmoud-codeee.github.io/typerush/)

---

## ✨ Features

- ⏱️ **Three time modes** — 15s, 30s, and 60s challenges
- 📊 **Live WPM & accuracy** — updates character-by-character as you type
- 🏆 **Personal best** — saved to localStorage, shown after every session
- 🔊 **Sound effects** — correct, incorrect, and finish sounds via Web Audio API (no external lib)
- 🎭 **Animated UI** — smooth entrance animations and a pulsing timer when time runs low
- 📱 **Fully responsive** — works on mobile and desktop
- ⌨️ **Keyboard-first** — Tab to restart, no mouse needed

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion 11 |
| Build Tool | Vite 5 |
| Audio | Web Audio API (native, zero dependencies) |
| Hosting | GitHub Pages (via `gh-pages`) |

---

## 📁 Project Structure

```
typerush/
├── src/
│   ├── components/       # UI components (timer, word display, results, etc.)
│   ├── hooks/            # Custom React hooks (typing logic, timer, audio)
│   ├── data/             # Word lists and test content
│   ├── utils/            # WPM calculation, accuracy helpers
│   ├── App.jsx           # Root component and state orchestration
│   └── main.jsx          # Entry point
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## ⚙️ Local Setup

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/mahmoud-codeee/typerush.git
cd typerush

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

The dev server runs at `http://localhost:5173/typerush/`.

---

## 👤 Author

**Mahmoud Saad Mokhtar**
Front-End Developer · Muscat, Oman

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-orange?style=flat-square)](https://mahmoud-codeee.github.io/my-portfolio/)
[![GitHub](https://img.shields.io/badge/GitHub-mahmoud--codeee-181717?style=flat-square&logo=github)](https://github.com/mahmoud-codeee)

---

<div align="center">
  <sub>Built with React, Tailwind CSS, and the Web Audio API. © 2025 Mahmoud Saad Mokhtar</sub>
</div>
