# Little Moments ✨

**Little Moments** is a cozy, offline-first digital gratitude sanctuary and keepsake memory jar. Inspired by the gentle tradition of folding origami lucky paper stars (*hoshigami*), it gives you a quiet, scrapbook-styled space to pause, record small joys, and tuck them away inside a glowing glass jar.

> *"Some moments are too lovely to let go. Tuck away the tender smiles, warm mugs, and quiet triumphs that made today gentler."*

---

## Table of Contents

- [Functionalities & Features](#functionalities--features)
- [Personalization & Theme System](#personalization--theme-system)
- [Technologies Used](#technologies-used)
- [Data Storage & Privacy](#data-storage--privacy)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)

---

## Functionalities & Features

### 1. Interactive Memory Jar (`My Jar`)
- **Dynamic Local Greeting**: Displays the current weekday, month, and day in the visitor's local timezone and automatically updates across midnight or when returning to the tab.
- **Tactile Glass Jar**: Houses folded origami lucky stars with subtle shimmer, hover tooltips, custom jar name label, and an interactive **"Gently Tap Jar"** / lid-tap jiggle animation.
- **Quick Actions**: Fold a new memory, unfold a random memory directly from the jar, jump to your journal or collections, or empty the jar from its top strip.
- **Daily Reflection Prompts (`PromptCard`)**: Rotating thoughtful prompts to inspire what to fold into a star, with one-click prefill into the memory form.
- **Your Little Joys at a Glance (`StatsBento`)**: Displays total stars folded, dominant and secondary moods, and weekly reflection progress.
- **Recently Unfolded (`RecentlyUnfolded`)**: Quick-access cards for revisiting recent folded moments.

### 2. Fold & Tuck Away Memories (`AddMemoryModal`)
- **7 Origami Paper Colors**: Choose from Butter, Lavender, Dusty Rose, Muted Sage, Pale Sky, Peach, and Warm Cream—each paired with a symbolic meaning.
- **7 Mood Tags**: Tag memories as *Peaceful*, *Loved*, *Grateful*, *Serenity*, *Cozy*, *Joyful*, or *Hopeful*.
- **Polaroid Photo Attachments**: Pick from curated aesthetic photos or upload a custom image from your device (stored locally).
- **Rich Metadata**: Add a title, story, optional location, and assign the star to a scrapbook collection.
- **Celebration**: Triggers soft paper-rustle / star-drop synthesized audio and gentle pastel confetti (`canvas-confetti`) upon folding.

### 3. Memory Reader Modal (`MemoryModal`)
- Opens any star in a keepsake paper-note card topped with washi tape.
- Displays the attached Polaroid photo, location pin, mood badge, formatted date, and origami paper meaning.
- Supports **Favoriting** (`Heart` toggle), jumping directly to the full journal, or **Releasing** (deleting) a star from the jar.

### 4. The Memory Journal (`Memory Journal`)
- **Dual Layouts**: Switch between **Grid View** (scrapbook Polaroid cards) and **Chronicle View** (structured timeline entries).
- **Search & Multi-Filter Toolbar**:
  - Real-time search across memory titles, stories, and locations.
  - Filter by mood tag, origami star paper color, and favorites-only.

### 5. Calendar of Blessings (`Calendar`)
- Monthly calendar initialized to the visitor's local date.
- Highlights days containing folded memories with star indicators and lets you inspect all moments gathered on any selected date.

### 6. Unfold a Random Star (`Surprise Me`)
- An interactive unfolding altar that picks a random memory from your jar (preferring a different one each time), accompanied by synthesized chimes, confetti, and a comforting affirmation note.

### 7. Curated Collections (`Collections`)
- Organize memories into themed scrapbook albums/envelopes with cover imagery and descriptions.
- Create new albums, browse memories inside an album, or delete individual/all collections while safely preserving memories inside **Uncategorized Moments**.

### 8. Settings & Sanctuary Management (`SettingsModal`)
- **Personalize Your Jar**: Customize the jar name, lighting atmosphere, and site-wide color palette, or reset personalization without touching saved memories.
- **Gentle Audio & Chimes Toggle**: Enable/disable synthesized acoustic celesta chimes, glass jar taps, and paper rustles.
- **Export & Backup**:
  - **Export as JSON**: Download a complete machine-readable backup (`little-moments-sanctuary-YYYY-MM-DD.json`).
  - **Export as Text**: Download a formatted human-readable journal (`little-moments-journal-YYYY-MM-DD.txt`).
- **Restore Backup**: Upload a previously exported `.json` backup file to restore memories.
- **Jar & Memory Management**:
  - **Empty the Jar**: Clear all stars while keeping custom collections intact.
  - **Restore Starter Stars**: Reset memories and collections back to the starter sample set.
  - **Delete All Collections**: Remove all albums while keeping all memories preserved as uncategorized.

### 9. About Little Moments (`About`)
- Accessible from the navigation/footer, explaining the purpose of the sanctuary, how folding and unfolding works, and transparent privacy/local-storage details.

---

## Personalization & Theme System

Little Moments uses a centralized CSS variable theme engine (`src/utils/theme.ts`) that dynamically styles backgrounds, surfaces, navigation, cards, inputs, modals, borders, focus rings, and typography across the entire application.

- **3 Jar Lighting & Atmospheres**:
  1. **Daylight**: Soft, bright, warm natural light.
  2. **Golden Sunset**: Gentle golden glow with warmer amber tones.
  3. **Midnight Glow**: Cozy dark theme inspired by a dimly lit reading nook and starry night (deep muted aubergine `#211B29`, warm dark mauve `#2D2435`, cocoa-plum surfaces `#382C40`, warm ivory text `#F4EBDD`).
- **5 Coordinated Color Palettes**:
  - **Warm Cream** — Cozy parchment, ivory, and delicate golden warmth
  - **Sage Green** — Calming botanical eucalyptus and forest-green tones
  - **Dusty Rose** — Romantic understated blush and warm mauve-brown
  - **Lavender** — Dreamy lilac surfaces and deep plum accents
  - **Butter Yellow** — Cheerful buttery warmth with honey accents

---

## Technologies Used

### Frontend & UI
- **React 19** (`react`, `react-dom`) — Component-based SPA architecture with Hooks.
- **TypeScript** — End-to-end static typing across views, models, and theme tokens.
- **Tailwind CSS v4** (`@tailwindcss/vite`, `tailwindcss`) — Utility-first styling paired with centralized CSS custom properties (`--theme-*`).
- **Lucide React** (`lucide-react`) — Clean, consistent iconography.
- **Motion** (`motion`) — Smooth UI animations and transitions.
- **Canvas Confetti** (`canvas-confetti`) — Pastel confetti bursts when folding or unfolding stars.
- **Google Fonts** — *Playfair Display* (serif headings/quotes), *Quicksand* (UI typography), and *Caveat* (handwritten scrapbook accents).

### Tactile Sound Synthesis
- **Web Audio API** (`src/utils/audio.ts`) — Procedural sound effects generated natively in the browser without external audio assets:
  - Celesta chimes (`playChime`, `playStarDrop`)
  - Filtered noise origami paper rustle (`playFoldSound`)
  - Glass jar tap resonance (`playJarTap`)

### Build Tooling & Server
- **Vite 8** (`vite`, `@vitejs/plugin-react`) — Fast development bundler and production build pipeline.
- **Express 4** (`express`, `tsx`, `dotenv`) — Lightweight Node/Express server (`server.ts`) providing `/api/health`, Vite middleware integration in development, and static SPA serving in production.

---

## Data Storage & Privacy

- **100% Client-Side Persistence**: Memories, collections, and personalization preferences are stored directly in your browser's `localStorage`:
  - `little_moments_memories_v1`
  - `little_moments_collections_v1`
  - `little_moments_personalization_v1`
- **No Database or Account Required**: Your personal entries stay on your own device and browser; there is no remote database synchronization or user tracking.
- **Backups Recommended**: Clearing browser site data or switching devices/browsers will not carry `localStorage` automatically. Use **Settings → Export as JSON** regularly to keep a portable backup file.

---

## Project Structure

```text
.
├── index.html                   # HTML entry, metadata, and Google Fonts
├── metadata.json                # App metadata and capabilities
├── package.json                 # Dependencies and scripts
├── server.ts                    # Express server (health check, Vite dev / dist prod)
├── tsconfig.json                # TypeScript configuration
├── vercel.json                  # SPA rewrite rules for Vercel deployment
├── vite.config.ts               # Vite + React + Tailwind v4 configuration
└── src/
    ├── App.tsx                  # Root application state, tabs, modals, and theme sync
    ├── index.css                # Global styles, theme CSS variables, and paper texture
    ├── main.tsx                 # React DOM mount
    ├── types/
    │   └── index.ts             # TypeScript interfaces (Memory, Collection, Personalization)
    ├── data/
    │   ├── constants.ts         # Star colors, moods, prompts, starter memories & collections
    │   └── personalization.ts   # Jar atmospheres and accent palette definitions
    ├── utils/
    │   ├── audio.ts             # Web Audio API tactile sound synthesizer
    │   ├── storage.ts           # localStorage read/write/migration helpers
    │   └── theme.ts             # Site-wide theme tokens & CSS variable injector
    └── components/
        ├── AddMemoryModal.tsx   # Modal to fold and save a new origami star memory
        ├── ErrorBoundary.tsx    # Graceful React error boundary
        ├── Footer.tsx           # Site footer with About, Settings, and Backup links
        ├── Header.tsx           # Fixed responsive navigation bar and star counter
        ├── MemoryJar.tsx        # Interactive glass jar vessel and clickable stars
        ├── MemoryModal.tsx      # Paper note detail modal for reading/favoriting/deleting
        ├── OrigamiStar.tsx      # SVG layered origami lucky star illustration
        ├── PromptCard.tsx       # Daily gratitude reflection prompt card
        ├── RecentlyUnfolded.tsx # Recent memories preview grid
        ├── SettingsModal.tsx    # Personalization, audio, export/import, and jar management
        ├── StatsBento.tsx       # Memory & mood statistics bento cards
        └── views/
            ├── AboutView.tsx        # About Little Moments & privacy/storage guide
            ├── CalendarView.tsx     # Monthly calendar view of folded moments
            ├── CollectionsView.tsx  # Scrapbook albums & uncategorized memories view
            ├── JournalView.tsx      # Searchable/filterable memory anthology (Grid & Chronicle)
            ├── MyJarView.tsx        # Home view with greeting, jar, prompts, and stats
            └── SurpriseMeView.tsx   # Random star unfolding experience
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (or `bun`)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. *(Optional)* Copy `.env.example` to `.env` if configuring environment variables (`PORT`, `APP_URL`, etc.):
   ```bash
   cp .env.example .env
   ```

3. Start the development server (runs on port `3000`):
   ```bash
   npm run dev
   ```
   Or start the Express + Vite middleware server:
   ```bash
   npx tsx server.ts
   ```

4. Open `http://localhost:3000` in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server on `http://0.0.0.0:3000`. |
| `npm run build` | Builds the production bundle into `dist/`. |
| `npm start` | Starts the production Node/Express server (`node server.ts`). |
| `npm run preview` | Previews the built production assets via Vite. |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`). |
| `npm run clean` | Removes `dist/` and `server.js`. |

---

## Deployment

- **Static / SPA Hosting (e.g., Vercel)**: Run `npm run build` to output the static bundle in `dist/`. `vercel.json` is configured with SPA rewrites so all routes resolve cleanly to `index.html`.
- **Node Server Hosting (e.g., Cloud Run)**: Run `npm run build` followed by `npm start`. The Express server serves the prebuilt `dist/` assets on `process.env.PORT` (default `3000`) and exposes `GET /api/health` for health checks.
