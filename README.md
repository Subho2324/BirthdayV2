# 🎂 Birthday Scrapbook — An Animated Digital Journal

A beautifully animated, handcrafted digital scrapbook birthday website built with Next.js. Designed to feel like a real, tactile notebook with washi tape, pressed flowers, polaroid photo frames, and handwritten typography.

Customize it for anyone in minutes — just edit one config file.

---

## ✨ Features

- 🕰️ **Countdown Lock Screen** — Animated timer that reveals the site at the exact birthday moment
- 🎬 **Cinematic Intro Sequence** — GSAP-powered animation with greeting, countdown, balloons, fireworks, and profile reveal
- 📖 **Scrapbook Journal Layout** — Paper texture, ruled lines, washi tape, paper clips, pressed flowers, and coffee stains
- 💌 **Sealed Letter** — Interactive wax-sealed envelope with paragraph-by-paragraph letter reveal
- 📸 **Polaroid Gallery** — Tilted photo cards with lightbox, scrapbook decorations, and character stickers
- 📋 **Timeline Chapters** — Animated milestone cards stitched with a dashed margin thread
- 💖 **Personality Badges** — Taped label badges showcasing personality traits
- 🎂 **Interactive Birthday Cake** — Animated candle-blow interaction with confetti celebration burst
- ✍️ **Wish Wall** — Client-side message board for visitors to pin birthday notes
- 🎵 **Floating Music Player** — Non-intrusive background audio controls
- 📱 **Fully Responsive** — Designed mobile-first for all viewports
- ♿ **Reduced Motion Support** — Respects `prefers-reduced-motion` media query

---

## 🛠️ Tech Stack

| Technology | Role |
|:---|:---|
| **Next.js 14** | Framework (App Router, TypeScript) |
| **Tailwind CSS 3** | Styling & design tokens |
| **Framer Motion** | React component animations |
| **GSAP** | Intro cinematic sequence |
| **Lenis** | Smooth scrolling |
| **canvas-confetti** | Celebration confetti effects |
| **Lucide React** | Icon library |
| **Google Fonts** | Typography (Playfair Display, Inter, Dancing Script) |

---

## 📁 Project Structure

```text
├── public/                     # Static assets (photos, stickers, cake)
│   ├── profile.jpg             # ← Your profile photo
│   ├── photo01–06.*            # ← Your gallery photos
│   ├── cake.png                # Cake artwork
│   └── stickers/               # Decorative character stickers
├── src/
│   ├── app/
│   │   ├── globals.css         # Design system, keyframes, textures
│   │   ├── layout.tsx          # Root layout & metadata
│   │   └── page.tsx            # Main page assembly
│   ├── components/
│   │   ├── intro/              # GSAP intro animation sequence
│   │   ├── scrapbook/          # Decorative elements (tape, clips, flowers)
│   │   ├── sections/           # Core content sections
│   │   └── ui/                 # Reusable UI (lightbox)
│   ├── hooks/                  # Custom hooks (Lenis, reduced motion)
│   └── lib/
│       ├── birthdayConfig.ts   # ⭐ MAIN CONFIG — edit this file
│       └── utils.ts            # Utility helpers
├── .env.example                # Environment variable template
├── tailwind.config.js          # Tailwind design tokens
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18.0.0 or higher
- **npm**, **yarn**, or **pnpm**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/birthday-scrapbook-template.git
   cd birthday-scrapbook-template
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure your birthday** — edit `src/lib/birthdayConfig.ts`:
   ```typescript
   export const BIRTHDAY_CONFIG = {
     TIMER_ENABLED: false,      // Set true for production countdown
     BIRTHDAY_DATE: new Date(2026, 0, 1, 0, 0, 0, 0), // Month is 0-indexed!
     NAME: "Jane",              // Recipient's name
     PHOTO: "/profile.jpg",     // Profile photo path
     // ... customize all text content
   };
   ```

4. **Add your photos**
   - Place a profile photo at `public/profile.jpg`
   - Place 6 gallery photos at `public/photo01.jpg` through `public/photo06.jpeg`
   - Supported formats: `.jpg`, `.jpeg`, `.webp`, `.png`

5. **Start the dev server**
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) to preview.

---

## 🎨 Personalization Guide

### Quick Config (Required)

All core personalization happens in **one file**: `src/lib/birthdayConfig.ts`

| Config Key | What It Controls |
|:---|:---|
| `NAME` | Recipient name displayed throughout the site |
| `PHOTO` | Path to profile photo in `/public/` |
| `BIRTHDAY_DATE` | Target date for countdown timer (month is **0-indexed**: Jan=0, Dec=11) |
| `TIMER_ENABLED` | `true` = real countdown, `false` = skip for testing |
| `TIMER_DATE_LABEL` | Human-readable date shown on timer UI |
| `GREETING` | Title & subtitle for intro animation |
| `CHATBOX.message` | Birthday wish message in intro sequence |
| `IDEAS.lines` | Poetic lines shown during intro |
| `QUOTE` | Inspirational quote shown in intro |
| `PROFILE` | Birthday wish title, text, and emoji row |
| `TIMER_HEADING` | Lock screen heading text |
| `TIMER_SUBTEXT` | Lock screen subtitle text |

### Deep Customization (Optional)

For advanced personalization, edit these files directly:

| What to Customize | File |
|:---|:---|
| **Letter content** | `src/components/sections/EnvelopeSection.tsx` — edit the `letterParagraphs` array |
| **Timeline chapters** | `src/components/sections/ConstellationTimeline.tsx` — edit the `milestones` array |
| **Personality traits** | `src/components/sections/ThingsILove.tsx` — edit the `traits` array |
| **Personality labels** | `src/components/sections/PersonalitySection.tsx` — edit the `facets` array |
| **Gallery captions** | `src/components/sections/MemoryGallery.tsx` — edit the `photoMemories` array |
| **Seed wishes** | `src/components/sections/WishWall.tsx` — edit the `initialWishes` array |
| **Page metadata** | `src/app/layout.tsx` — edit `title`, `description`, `keywords` |
| **Colors & fonts** | `tailwind.config.js` and `src/app/globals.css` |

### Environment Variables

Copy the template and configure:

```bash
cp .env.example .env.local
```

Edit `.env.local` as needed. Currently the template uses:
- `PORT` — Development server port (default: 3000)

---

## 📦 Production Build

```bash
npm run build    # Build for production
npm run start    # Test production build locally
```

Deploy to **Vercel**, **Netlify**, or any Node.js hosting platform. The project is pre-configured for Vercel.

---

## 📜 License

MIT License — Free to use, modify, and share.

---

## 🙏 Credits

Built upon the [birthday](https://github.com/fajarghifar/birthday) starter by [Fajar Ghifari](https://github.com/fajarghifar). Redesigned as a handcrafted scrapbook journal with cinematic animations.
