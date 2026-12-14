# Swastik Events — Spatial 3D Event Platform

A 5-page interactive 3D event platform built with **React, Vite, Three.js**, and custom **WebGL** visuals, featuring automatic OS Dark/Light theme switching, a Sun/Half-Moon theme toggle, live event hosting, live search & category filters, and instant `.PNG` E-Pass downloads.

## Pages
1. **Home (`#/`)** — Hero section with frosted glassy 3D Event Carousel & celebration particle burst
2. **Events (`#/events`)** — College Fests, Corporate Summits, DJ/Concerts, Esports, Workshops + Live Search & **Host Event** modal
3. **About (`#/about`)** — Platform overview, Speakers & Mentors, and interactive 3D Event Venue Explorer
4. **Registration (`#/registration`)** — Event registration form, 3D Holo-Pass customizer & downloadable `.PNG` E-Pass
5. **Contact (`#/contact`)** — Contact form & support desk

---

## Option 1: Open Instantly with VS Code "Go Live" (Live Server)
1. Extract this ZIP and open the folder in **VS Code**.
2. Open the `dist` folder → right-click `dist/index.html` → click **"Open with Live Server"** (or open `dist/` as your VS Code workspace and click **Go Live** at the bottom-right).

## Option 2: Run Full Source Code (Development Mode)
```bash
npm install
npm run dev
```
Then open `http://localhost:5173/` in your browser.

## Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Swastik Events 3D platform"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```
