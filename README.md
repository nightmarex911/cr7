# ⚽ CR7 Website — The Definitive Cristiano Ronaldo Experience

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**An unapologetically premium tribute experience engineered with Next.js 14, React 18, TypeScript, and Tailwind CSS. Built for fans, trusted by developers.**

[🚀 Live Demo](#) • [📖 Feature Tour](#feature-highlights) • [🐛 Report Bug](https://github.com/nightmarex911/cr7/issues) • [💡 Request Feature](https://github.com/nightmarex911/cr7/issues)

</div>

---

## 🧭 Table of Contents

1. [Feature Highlights](#feature-highlights)
2. [Tech Stack](#-tech-stack)
3. [Getting Started](#-installation)
4. [Project Structure](#-project-structure)
5. [Experience Pillars](#experience-pillars)
6. [Customization Toolkit](#-customization)
7. [Deployment Playbook](#-deployment)
8. [Performance Benchmarks](#-performance)
9. [Contributing](#-contributing)
10. [License & Credits](#-license) • [Contact](#-contact)

---

## ✨ Feature Highlights

### 🎨 Elite Visual Identity
- Precision dark theme with Ronaldo’s signature crimson-gold palette
- Cinematic hero section, custom cursor, scroll progress, and back-to-top controls
- Framer Motion micro-interactions throughout the experience
- Fully responsive across desktop, tablet, and mobile without compromises

### 📊 Total Career Intelligence
- `/stats` hub with 13+ deep-dive tabs covering club, national, and milestone data
- Interactive timelines, comparison overlays, advanced charts, and animated infographics
- Heatmaps, goal breakdown matrices, and live performance metrics

### 🎬 Immersive Storytelling
- Trophy vault, achievements wall, and curated video gallery with YouTube embeds
- Quotes carousel, rivalry comparisons, and animated milestones
- Modular sections ready for campaigns, sponsorships, or new stat drops

### ⚡ Relentless Performance
- Next.js 14 App Router + React Server Components
- SSR, edge-ready rendering, automatic code splitting, and image optimization
- Lighthouse 95+ baseline with bundle-size discipline and aggressive lazy loading

### 🛠 Developer-First Architecture
- Strict TypeScript, ESLint, and Tailwind for confident shipping
- Highly componentized structure for rapid iteration
- Clear data ownership per component for easy content refreshes

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript 5.3 |
| **UI Library** | React 18 |
| **Styling** | Tailwind CSS 3.4 |
| **Animations** | Framer Motion 11, GSAP 3.12 |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **3D Ready** | Three.js integration point |

---

## 📦 Installation

### Prerequisites
- Node.js 18+
- npm 9+, yarn, or pnpm

### Quick Start

```bash
# Clone the repository
git clone https://github.com/nightmarex911/cr7.git
cd cr7

# Install dependencies
npm install

# Start development server (port 1112)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:1112](http://localhost:1112) to view the site.

---

## 📁 Project Structure

```
cr7/
├── app/
│   ├── layout.tsx          # Global shell + metadata
│   ├── page.tsx            # Hero experience
│   └── stats/page.tsx      # Analytics hub
├── components/
│   ├── Hero.tsx            # Landing hero
│   ├── CareerTimeline.tsx  # Interactive timeline
│   ├── Statistics.tsx      # Overview metrics
│   ├── Achievements.tsx    # Trophy showcase
│   ├── VideoSection.tsx    # Media wall
│   ├── ComparisonSection.tsx
│   ├── CursorEffect.tsx
│   ├── BackToTop.tsx
│   ├── ScrollProgress.tsx
│   └── stats/              # Deep-dive modules
├── public/logos/           # Club assets
├── tailwind.config.ts      # Theming system
├── next.config.js          # Next.js tuning
└── package.json
```

---

## Experience Pillars

### 1. Detailed Statistics
- Club vs. national dashboards
- Season deep-dives, goal maps, and progressive metrics
- Export-friendly cards for social sharing

### 2. Rich Content Surface
- Animated timeline, achievement banners, and quotes rotation
- Trophy room, gallery, and comparison charts fully modular
- Optional 3D/particle layers via `CursorEffect` and `Football3D`

### 3. Performance Discipline
- SSR-first rendering strategy
- Optimized asset pipeline and zero-cost code splitting
- Lighthouse, Core Web Vitals, and bundle insights tracked from day one

---

## 🎨 Customization

### Rapid Rebrand
Update `tailwind.config.ts` to inject your palette:

```typescript
colors: {
  primary: '#B91C1C',    // Dark red
  secondary: '#D4AF37',  // Gold
  accent: '#FCD34D',     // Light gold
  background: '#000000', // Black
}
```

### Content Refresh
- `components/CareerTimeline.tsx`: timeline data
- `components/Statistics.tsx`: aggregate stats
- `components/Achievements.tsx`: highlights + trophies
- `components/stats/*.tsx`: granular dashboards

### Logo Pack
1. Source PNG logos (≥256px)
2. Drop files into `public/logos/`
3. Extend `components/stats/TeamLogo.tsx` if you need dynamic behavior

---

## 🚀 Deployment

### Vercel (One-click)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/nightmarex911/cr7)

```bash
npm install -g vercel
vercel
```

### Netlify
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/nightmarex911/cr7)

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 1112
CMD ["npm", "start"]
```

```bash
docker build -t cr7 .
docker run -p 1112:1112 cr7
```

### Manual

```bash
npm run build
npm start
```

---

## 📊 Performance

- ⚡ **Lighthouse**: 95+ benchmarked
- 🚀 **First Contentful Paint**: < 1s on desktop
- 🧠 **JS Bundles**: split and tree-shaken
- 🖼️ **Images**: Next/Image with smart loading
- ♻️ **Code Splitting**: automatic via App Router

---

## 🤝 Contributing

Contributions are welcome—read the [Contributing Guide](CONTRIBUTING.md) and jump in:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit with context (`git commit -m "Add feature"`)
4. Push (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

Released under the MIT License. See `LICENSE` for full terms.

---

## 🙏 Acknowledgments

- Cristiano Ronaldo — the blueprint
- Next.js & Vercel engineering teams
- Icons8, Unsplash, and community contributors

---

## 📞 Contact

**Your Name** — [@yourusername](https://twitter.com/yourusername) — your.email@example.com  
**Project Link** — [https://github.com/nightmarex911/cr7](https://github.com/nightmarex911/cr7)

---

<div align="center">

**Built with ⚽ and relentless ambition. For CR7, always.**

[⬆ Back to Top](#-cr7-website--the-definitive-cristiano-ronaldo-experience)

</div>
