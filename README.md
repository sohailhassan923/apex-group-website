# Apex Group of Companies - Website

Modern, professional website for the Apex Group of Companies, organized into three strategic verticals.

## Tech Stack
- React 18 + TypeScript
- React Router v6
- Vite
- Tailwind CSS
- Lucide React icons

## Pages
- **Home** - Hero, three sector cards, about preview, global presence, latest news, CTA
- **About** - Company overview, vision/mission, Chairman Lutfi Hassan, clients, services, global offices
- **Healthcare Technology** - Sector page with solutions, companies (Apex Hospital System, Apex Rx, DeepTek AI)
- **Infrastructure & Energy** - Sector page with solutions, companies (Apex Petroleum, Logistics, Guyana Global, etc.)
- **Defense & Security** - Sector page with solutions, companies (TIRO Systems, Atlas Marine, AIS, TechnoIdentity)
- **News** - All news posts with categories and external links
- **Contact** - Contact form, office locations, Google Maps

## Setup

```bash
npm install
npm run dev     # Dev server at localhost:5173
npm run build   # Production build to dist/
npm run preview # Preview production build
```

## Deployment to Lovable

### Option 1: GitHub Import
1. Push this repo to GitHub
2. Go to lovable.dev
3. Import from GitHub
4. Edit visually going forward

### Option 2: Direct Deploy
Upload `dist/` contents to any static host (Vercel, Netlify, cPanel)

## Customization
- **Logo**: Replace the "A" icon in Header.tsx and Footer.tsx with actual logo
- **Chairman Photo**: Add actual photo in AboutPage.tsx (currently placeholder)
- **News**: Add/edit items in `src/data/news.ts`
- **Companies**: Edit verticals and companies in `src/data/verticals.ts`
- **Contact Form**: Currently frontend-only; connect to backend/email service as needed
