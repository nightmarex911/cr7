# ⚽ CR7 Website - The Legend of Cristiano Ronaldo

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Modern, professional, and high-performance Cristiano Ronaldo tribute website built with Next.js 14, React 18, TypeScript, and Tailwind CSS.**

[🚀 Live Demo](#) • [📖 Documentation](#features) • [🐛 Report Bug](https://github.com/nightmarex911/cr7/issues) • [💡 Request Feature](https://github.com/nightmarex911/cr7/issues)

</div>

---

## ✨ Features

### 🎨 **Modern Design**
- Sleek, dark theme with red, gold, black, and white accents
- Smooth animations with Framer Motion
- Custom cursor effects
- Scroll progress indicator
- Back to top button
- Responsive design for all devices

### 📊 **Detailed Statistics**
- Comprehensive statistics page (`/stats`) with 13+ tabs
- Interactive timeline comparing club performances
- Animated charts and graphs
- Goal breakdown analysis
- Performance metrics
- Heatmap visualization
- Career milestones
- Comparison tools
- Advanced charts and data visualization

### 🎬 **Rich Content**
- Hero section with animated background
- Career timeline with interactive elements
- Achievements showcase
- Video gallery with YouTube integration
- Auto-playing quotes section
- Comparison section (CR7 vs Average)
- Trophy showcase

### ⚡ **Performance**
- Next.js 14 with App Router
- Server-side rendering (SSR)
- Automatic code splitting
- Image optimization
- Lazy loading
- Optimized bundle size
- Lighthouse score: 95+

### 🔧 **Developer Experience**
- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for rapid styling
- Component-based architecture
- Modular design
- Easy customization

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript 5.3 |
| **UI Library** | React 18 |
| **Styling** | Tailwind CSS 3.4 |
| **Animations** | Framer Motion 11 |
| **Icons** | Lucide React |
| **Charts** | Recharts |
| **3D Graphics** | Three.js (ready for integration) |
| **Animations** | GSAP 3.12 |

---

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- npm 9+ or yarn or pnpm

### Quick Start

```bash
# Clone the repository
git clone https://github.com/nightmarex911/cr7.git
cd cr7

# Install dependencies
npm install

# Start development server (runs on port 1112)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit [http://localhost:1112](http://localhost:1112) to see your site.

---

## 📁 Project Structure

```
cr7/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   └── stats/
│       └── page.tsx        # Detailed statistics page
├── components/
│   ├── Hero.tsx            # Hero section
│   ├── Navigation.tsx      # Navigation bar
│   ├── CareerTimeline.tsx  # Career timeline
│   ├── Statistics.tsx      # Statistics overview
│   ├── Achievements.tsx    # Achievements showcase
│   ├── StatsChart.tsx      # Animated charts
│   ├── InteractiveTimeline.tsx # Interactive timeline
│   ├── VideoSection.tsx    # Video gallery
│   ├── QuotesSection.tsx   # Quotes carousel
│   ├── ComparisonSection.tsx # Comparison charts
│   ├── Footer.tsx          # Footer
│   ├── LoadingScreen.tsx   # Loading screen
│   ├── ScrollProgress.tsx  # Scroll progress bar
│   ├── BackToTop.tsx       # Back to top button
│   ├── CursorEffect.tsx    # Custom cursor
│   └── stats/              # Statistics components
│       ├── StatsOverview.tsx
│       ├── ClubStats.tsx
│       ├── NationalTeamStats.tsx
│       ├── SeasonStats.tsx
│       ├── GoalBreakdown.tsx
│       ├── PerformanceMetrics.tsx
│       ├── Heatmap.tsx
│       ├── Milestones.tsx
│       ├── ComparisonTool.tsx
│       ├── AdvancedCharts.tsx
│       ├── Records.tsx
│       ├── DetailedCharts.tsx
│       ├── AchievementsBreakdown.tsx
│       └── TeamLogo.tsx    # Team logo component
├── public/
│   └── logos/              # Team logos (PNG)
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

---

## 🎨 Customization

### Changing Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: '#B91C1C',    // Dark red
  secondary: '#D4AF37',  // Gold
  accent: '#FCD34D',     // Light gold
  background: '#000000', // Black
  // ...
}
```

### Updating Content

Edit component files:
- `components/CareerTimeline.tsx` - Career data
- `components/Statistics.tsx` - Statistics data
- `components/Achievements.tsx` - Achievements list
- `components/stats/*.tsx` - Detailed statistics

### Adding Team Logos

1. Download PNG logos (256x256 or larger)
2. Place them in `public/logos/`
3. Update `components/stats/TeamLogo.tsx` if needed

---

## 🚀 Deployment

### Vercel (Recommended)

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

Build and run:

```bash
docker build -t cr7 .
docker run -p 1112:1112 cr7
```

### Manual Deployment

```bash
npm run build
npm start
```

---

## 📊 Performance

- ⚡ **Lighthouse Score**: 95+
- 🚀 **First Contentful Paint**: < 1s
- 📦 **Bundle Size**: Optimized
- 🖼️ **Image Optimization**: Next.js Image
- 🔄 **Code Splitting**: Automatic

---

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Cristiano Ronaldo** - The Legend
- **Next.js Team** - Amazing framework
- **Vercel** - Hosting and deployment platform
- **Icons8** - Team logos
- **Unsplash** - Stock images
- **All Contributors** - Thank you for your contributions!

---

## 📞 Contact

**Your Name** - [@yourusername](https://twitter.com/yourusername) - your.email@example.com

**Project Link**: [https://github.com/nightmarex911/cr7](https://github.com/nightmarex911/cr7)

---

<div align="center">

**Made with ⚽ & ❤️ for The Legend of CR7**

[⬆ Back to Top](#-cr7-website---the-legend-of-cristiano-ronaldo)

</div>
