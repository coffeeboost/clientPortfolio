
# Physiotherapist Portfolio — Vite + React + Tailwind (EN/粵語)

A modern, accessible portfolio optimized for **experience** and **certificates**. Bilingual (English/粵語). Interactive **flip cards** with clear hover/tap affordances. Built with **Vite + React + Tailwind**.

## ✨ Features
- Vite + React + Tailwind, fast HMR and tiny production build
- EN / 粵語 toggle (JSON-driven)
- Large, clickable certificate cards (flip on desktop; **Read more** on mobile)
- Accessible (keyboard flip, ARIA, reduced motion)
- Ready for **GitHub Pages** with correct `base` auto-set in the workflow

## 🛠️ Dev
```bash
npm install
npm run dev
```

## 🔧 Edit content
- **English**: `src/data/en.json`
- **粵語**: `src/data/yue.json`
- Add icons to `src/assets/` and reference by filename in JSON (e.g. `"badge": "needle.svg"`).

## 🚀 Build & Deploy
```bash
npm run build
npm run preview
```
To deploy on GitHub Pages, use the included workflow. It automatically sets `BASE` to `/REPO_NAME/` so asset paths work on Project Pages.

If you're deploying to a **user/org site** (like `https://<user>.github.io/`), set the Pages source to that repo and edit the workflow to use `BASE: '/'` instead.

## ♿ Accessibility
- Flip with **Enter/Space** when a card is focused
- `prefers-reduced-motion` respected
- Touch vs. hover affordances auto-detected

## 📄 License
MIT
