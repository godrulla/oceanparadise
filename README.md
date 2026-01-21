# Ocean Paradise - Luxury Beachfront Condos Website

<div align="center">

![Ocean Paradise](public/logo.png)

**Premium Real Estate Development in Uvero Alto, Punta Cana, Dominican Republic**

[![Next.js](https://img.shields.io/badge/Next.js-15.3.5-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0.0-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-38bdf8)](https://tailwindcss.com/)

[Live Demo](https://oceanparadise.do) • [Documentation](#documentation) • [Getting Started](#getting-started)

</div>

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Key Features](#key-features)
- [Inventory Management](#inventory-management)
- [Development](#development)
- [Deployment](#deployment)
- [Documentation](#documentation)
- [Contributing](#contributing)

---

## 🏖️ About

Ocean Paradise is a luxury beachfront real estate website showcasing **468 pre-construction condominiums** in Uvero Alto, Punta Cana. The project features comprehensive property management, bilingual support (Spanish/English), advanced SEO optimization, and an automated inventory update system.

### Project Status
- **Completion**: ~75%
- **Properties**: 468 residential units (studios, 1BR, 2BR, penthouses)
- **Availability**: 281 available, 187 sold/reserved (as of Jan 31, 2026)
- **Price Range**: $147,000 - $1,187,500 USD

---

## ✨ Features

### Core Features
- 🌐 **Full Bilingual Support** - Spanish/English with React Context API
- 🔍 **Advanced SEO** - Comprehensive structured data, meta tags, sitemap
- 🏢 **468 Properties** - Complete inventory with CSV-based management
- 🗺️ **Interactive Masterplan** - Clickable buildings with hover tooltips
- 🔎 **Advanced Filtering** - Multi-criteria search (price, size, floor, view, amenities)
- 💰 **ROI Calculator** - Built-in investment analysis (9.6% annual return)
- 📱 **Mobile-First Design** - Fully responsive across all devices
- 🎬 **Optimized Media** - Lazy-loaded videos and WebP images
- 📊 **Property Analytics** - Detailed unit information and comparisons
- 📝 **Contact Forms** - Zod-validated lead capture

### Technical Features
- ⚡ **Next.js 15** - App Router with React 19
- 🎨 **Custom Design System** - Ocean/silver/platinum theme
- 🔄 **Automated Updates** - PDF-based inventory management
- 📈 **Performance Optimized** - Code splitting, lazy loading, caching
- 🛡️ **Type-Safe** - 100% TypeScript with strict mode
- 🧪 **Test Infrastructure** - Vitest + React Testing Library (setup complete)

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15.3.5 (App Router)
- **Language**: TypeScript 5.x (strict mode)
- **UI Library**: React 19.0.0
- **Styling**: Tailwind CSS 3.4.17
- **Animations**: Framer Motion 12.23.0
- **Icons**: React Icons 5.5.0

### Data & Validation
- **Data Source**: CSV-based property inventory
- **Validation**: Zod 3.25.76
- **State Management**: React Context API
- **Build System**: Custom Node.js scripts

### Testing & Quality
- **Test Runner**: Vitest 3.2.4
- **Test Library**: React Testing Library 16.3.0
- **Linter**: ESLint (Next.js config)
- **Type Checking**: TypeScript compiler

### Assets & Media
- **Video**: 89.5 MB (optimized, lazy-loaded)
- **Images**: WebP conversion in progress
- **Total Assets**: 395 MB

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm, yarn, or pnpm
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/ocean-paradise-website.git
cd ocean-paradise-website
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
```env
NEXT_PUBLIC_SITE_URL=https://oceanparadise.do
NEXT_PUBLIC_GA_ID=your-google-analytics-id
# Add other required variables
```

4. **Run development server**
```bash
npm run dev
```

5. **Open in browser**
Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
ocean-paradise-website/
├── public/                    # Static assets (395 MB)
│   ├── videos/               # Property & hero videos
│   ├── images/               # Property images (WebP conversion ongoing)
│   ├── property_inventory.csv # Source data for all properties
│   └── masterplan.pdf        # Building layout PDF
│
├── src/
│   ├── app/                  # Next.js 15 App Router pages
│   │   ├── page.tsx          # Home page
│   │   ├── properties/       # Property listings & details
│   │   ├── investment/       # Investment info & ROI
│   │   ├── masterplan/       # Interactive building map
│   │   ├── amenities/        # Resort amenities
│   │   ├── contact/          # Contact forms
│   │   └── docs/             # 468 property markdown files
│   │
│   ├── components/
│   │   ├── layout/           # Header, Footer, Navigation
│   │   ├── sections/         # Page sections (Hero, Gallery, FAQ)
│   │   ├── ui/               # Reusable UI components
│   │   └── masterplan/       # Interactive map components
│   │
│   ├── contexts/
│   │   └── LanguageContext.tsx # Bilingual state management
│   │
│   ├── lib/
│   │   ├── data/
│   │   │   ├── properties.json    # Generated from CSV (600 KB)
│   │   │   └── properties.ts      # TypeScript interfaces
│   │   ├── i18n/
│   │   │   └── translations.ts    # Bilingual content
│   │   ├── seo.ts            # SEO configuration & structured data
│   │   └── utils.ts          # Helper functions
│   │
│   ├── __tests__/            # Test files (to be written)
│   └── test/                 # Test setup & configuration
│
├── scripts/
│   ├── buildPropertiesFromCSV.js   # Generate properties.json
│   ├── updateInventoryFromPDF.py   # Automated PDF updates
│   └── convertToWebP.sh            # Image optimization
│
├── INVENTORY_UPDATE_GUIDE.md       # Complete update documentation
├── QUICK_UPDATE_REFERENCE.md       # Quick reference card
├── PROJECT_REVIEW_REPORT.md        # Comprehensive project review
└── package.json                    # Dependencies & scripts
```

---

## 🎯 Key Features

### 1. Property Management System
- **468 Residential Units** across 10 buildings (A-J, plus H & G)
- **CSV-Based Data** - Single source of truth (`property_inventory.csv`)
- **Automated Generation** - `properties.json` built from CSV
- **Dynamic Routing** - Property details at `/properties/detail/[id]`
- **Smart Classification** - Auto-detect unit types, views, and features

### 2. Bilingual System (Spanish/English)
- **React Context API** - Global language state
- **Flag Switcher** - Intuitive language toggle with localStorage
- **Complete Coverage** - All UI, navigation, SEO, and content
- **100+ Keywords** - Targeted SEO keywords in both languages

### 3. SEO Optimization
- **Structured Data** - Schema.org markup (RealEstateListing, Organization, FAQPage)
- **Meta Tags** - Comprehensive Open Graph and Twitter Card
- **Bilingual URLs** - Language-specific canonical URLs
- **Keyword Strategy** - 100+ targeted keywords per language
- **FAQ Targeting** - Long-tail keyword integration

### 4. Interactive Masterplan
- **Clickable Buildings** - Navigate to building-specific properties
- **Hover Tooltips** - View counts and availability
- **Building Coordinates** - Precise SVG positioning
- **View Logic** - Ocean, partial-ocean, pool, and garden views

### 5. Advanced Property Search
- **Multi-Criteria Filtering** - Price, bedrooms, size, floor, view, availability
- **Real-Time Results** - Instant filter updates
- **Search Suggestions** - Autocomplete for property IDs
- **Sorting Options** - Price, size, floor level

---

## 📦 Inventory Management

### Automated Update System

When you receive a new PDF price list, update your inventory in **30 seconds**:

```bash
npm run update:inventory ~/Downloads/new-prices.pdf
```

**The system will:**
1. ✅ Extract all property data from PDF
2. ✅ Compare with current inventory
3. ✅ Show exactly what changed
4. ✅ Ask for confirmation
5. ✅ Apply updates automatically
6. ✅ Rebuild `properties.json`
7. ✅ Create timestamped backup

**Status Types Supported:**
- `Disponible` → Available
- `Vendido` → Sold
- `Reservado` → Reserved (shows as unavailable)
- `Bloqueado` → Blocked (shows as unavailable)

📚 **Complete Guide**: See [`INVENTORY_UPDATE_GUIDE.md`](./INVENTORY_UPDATE_GUIDE.md)

### Manual Updates

If you need to update the CSV manually:

1. Edit `public/property_inventory.csv`
2. Run `npm run build:properties`
3. Check `src/lib/data/properties.json`

---

## 💻 Development

### Common Commands

```bash
# Development
npm run dev                    # Start dev server (http://localhost:3000)
npm run build                  # Production build
npm run start                  # Start production server

# Code Quality
npm run lint                   # Check for linting errors
npm run lint:fix               # Auto-fix linting issues
npm run type-check             # TypeScript validation

# Testing
npm run test                   # Run tests
npm run test:watch             # Watch mode
npm run test:coverage          # Coverage report

# Data Management
npm run build:properties       # Rebuild properties.json from CSV
npm run update:inventory <pdf> # Update from PDF price list

# Asset Optimization
./scripts/convertToWebP.sh     # Convert JPG to WebP
```

### Environment Variables

Required variables (see `.env.example`):

```env
NEXT_PUBLIC_SITE_URL           # Website URL
NEXT_PUBLIC_GA_ID              # Google Analytics ID (optional)
```

### Code Quality Standards

- ✅ **TypeScript Strict Mode** - All code must type-check
- ✅ **ESLint Rules** - Must pass linting (1 warning allowed)
- ✅ **Component Standards** - Reusable, documented, typed
- ⚠️ **Testing Required** - Write tests for new features

---

## 🚢 Deployment

### Production Build

```bash
# Build the application
npm run build

# Test production build locally
npm run start
```

### Vercel Deployment (Recommended)

1. **Connect Repository** to Vercel
2. **Configure Environment Variables** in Vercel dashboard
3. **Deploy** - Automatic on push to `main`

### Build Process
1. Runs `npm run build:properties` (generates properties from CSV)
2. Next.js build creates optimized bundle
3. Total build time: ~2-3 minutes

### Pre-Deployment Checklist
- [ ] All environment variables configured
- [ ] `properties.json` rebuilt from latest CSV
- [ ] TypeScript type-check passes
- [ ] ESLint check passes
- [ ] Assets optimized (WebP conversion complete)
- [ ] Test on staging environment
- [ ] Verify all forms work
- [ ] Check mobile responsiveness

---

## 📚 Documentation

### Core Documentation
- **[INVENTORY_UPDATE_GUIDE.md](./INVENTORY_UPDATE_GUIDE.md)** - Complete guide for PDF updates
- **[QUICK_UPDATE_REFERENCE.md](./QUICK_UPDATE_REFERENCE.md)** - Quick reference card
- **[PROJECT_REVIEW_REPORT.md](./PROJECT_REVIEW_REPORT.md)** - Comprehensive project review

### Additional Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

## 🤝 Contributing

### Development Workflow

1. **Create a branch** for your feature
```bash
git checkout -b feature/your-feature-name
```

2. **Make your changes** following code standards
3. **Test your changes**
```bash
npm run type-check
npm run lint
npm run test
```

4. **Commit with clear messages**
```bash
git commit -m "feat: Add new feature description"
```

5. **Push and create PR**
```bash
git push origin feature/your-feature-name
```

### Commit Message Format

Follow conventional commits:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting)
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks
- `perf:` - Performance improvements

---

## 📊 Project Statistics

- **Codebase**: 3.2 MB source code
- **Assets**: 395 MB (videos, images, PDFs)
- **Properties**: 468 units with full metadata
- **Documentation**: 470+ markdown files
- **Languages**: 2 (Spanish, English)
- **TypeScript Coverage**: 100%
- **ESLint Status**: 1 warning (acceptable)
- **Test Coverage**: 0% (tests to be written)

---

## 🔗 Links

- **Website**: [oceanparadise.do](https://oceanparadise.do)
- **Contact**: +1 (809) 860-0000
- **Location**: Uvero Alto, Punta Cana, Dominican Republic

---

## 📝 License

Copyright © 2026 Ocean Paradise Development. All rights reserved.

---

## 🙏 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/) - React Framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [Vercel](https://vercel.com/) - Deployment

---

<div align="center">

**Ocean Paradise** - *Where Luxury Meets the Caribbean Sea*

Made with ❤️ in Punta Cana, Dominican Republic

</div>
