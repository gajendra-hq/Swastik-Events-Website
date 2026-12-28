# Swastik Events — Spatial 3D Event Management Platform

A production-ready, responsive 5-page **Event Discovery, Hosting & Digital Pass Platform** built with **React 19, Vite 8, Three.js**, and custom **WebGL** visualizations.

---

## Key Features

- **5-Page Hash-Routed Architecture (`#/`)**:
  1. **Home (`#/`)**: Centered hero layout with interactive 3D ambient particle canvas, celebration click burst, quick-access shortcuts, and Community Testimonials.
  2. **Events (`#/events`)**: Multi-category discovery (`College Fests`, `Corporate & Tech`, `Concerts & Culture`, `Esports Arena`, `Workshops`), real-time search, multi-mode sorting (`Featured`, `Price Low–High`, `Price High–Low`, `Seats Filling Fast`), event bookmarking (`Saved`), live **Host Event** creation + custom event deletion, and an **Event Details Modal** with share link & `.ICS` Calendar invite download.
  3. **About (`#/about`)**: Platform mission pillars, Keynote Speakers showcase, and an interactive **360° 3D Event Venue Explorer** (`OrbitControls` with 4 Venue Modes & 4 Camera Presets).
  4. **Registration (`#/registration`)**: Full registration checkout with live Promo Code engine (`STUDENT50` for 50% off, `SWASTIK20` for 20% off), live seat decrement, and an interactive **3D Metallic Holo-Pass Customizer**.
  5. **Contact (`#/contact`)**: Direct support desk cards, inquiry form, and interactive FAQ accordion.
- **Digital Wallet (`My Passes`)**: Persistent `localStorage` pass wallet in the navbar where attendees can view booked passes, re-download generated `.PNG` E-Passes (with deterministic QR verification matrix), or export `.ICS` calendar invites.
- **Automatic System + Manual Theme**: Adapts automatically to OS `prefers-color-scheme` (Dark/Light) and includes a compact Sun/Half-Moon toggle in the navbar synced across CSS and Three.js WebGL scenes.
- **Performance Optimized**: `React.lazy()` + `Suspense` route/modal code-splitting, capped WebGL pixel ratio (`<= 1.5`), background-tab animation pausing, and graceful WebGL fallback.

---

## Tech Stack

- **Frontend**: React 19, Vite 8, CSS Custom Properties (Dark/Light design system)
- **3D & Graphics**: Three.js (`WebGLRenderer`, `OrbitControls`, `CanvasTexture` pass rendering, `BufferGeometry` particle system), HTML5 Canvas E-Pass generator
- **Icons & Export**: `lucide-react`, native `.ICS` iCalendar generator, `localStorage` persistence

---

## Option 1: Open Instantly with VS Code "Go Live"

1. Extract the project folder and open it in **VS Code**.
2. Click **Go Live** (Live Server) on `index.html` — it automatically redirects to the pre-built static `./dist/index.html` bundle.

## Option 2: Run Development Mode

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

## Push to GitHub

```bash
git init
git add .
git commit -m "Swastik Events: 3D Event Platform"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```
