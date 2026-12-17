# Sumon Banerjee — Personal Portfolio Website

A modern, responsive personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Lucide React**, and **Framer Motion**.

## Features

- **Dark Glassmorphic Aesthetic**: Deep navy/black palette with blue and purple accent gradients, subtle dot-grid backdrop, and glassmorphic cards.
- **Centralized Configuration**: All personal info, skills, experience, projects, publications, education, certifications, and contact links live in [`src/data/portfolio.ts`](./src/data/portfolio.ts) for fast, safe updates.
- **Responsive & Accessible**: Sticky navigation bar with active section tracking, smooth scrolling, mobile drawer menu, keyboard navigation, and readable contrast.
- **Safe Placeholder States**: GitHub profile and project repository/demo buttons stay cleanly disabled as labeled placeholders until real URLs are added in `src/data/portfolio.ts`.
- **SEO & Metadata**: Configured page title, meta description, Open Graph, Twitter metadata, and vector SVG favicon (`src/app/icon.svg`).

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React + custom SVG brand icons (`BrandIcons.tsx`)
- **Animations**: Framer Motion (respecting `prefers-reduced-motion`)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

### 3. Production build & verification

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Customizing Your Portfolio

### Update Content & Links

Edit [`src/data/portfolio.ts`](./src/data/portfolio.ts):

- **GitHub Profile**: Set `contact.githubUrl` to your GitHub URL (e.g., `"https://github.com/your-username"`). Leaving it `null` keeps the GitHub buttons in a disabled pending state.
- **Project Links**: Set `githubUrl` and `liveDemoUrl` inside `projects` once repositories or live deployments are ready.
- **Experience, Skills, Publications, Certifications**: Update the corresponding arrays in `portfolioData`.

### Replace the Resume PDF

A starter PDF is placed at [`public/resume.pdf`](./public/resume.pdf) so the **Download Resume** button works out of the box. Replace `public/resume.pdf` with your actual formatted resume PDF while keeping the same filename.

## Project Structure

```text
├── public/
│   └── resume.pdf               # Resume PDF served at /resume.pdf
├── src/
│   ├── app/
│   │   ├── globals.css          # Theme tokens, glass cards, grid background
│   │   ├── icon.svg             # Vector SB favicon
│   │   ├── layout.tsx           # Root layout, fonts, SEO & Open Graph metadata
│   │   └── page.tsx             # Main portfolio page assembling all sections
│   ├── components/
│   │   ├── About.tsx
│   │   ├── BrandIcons.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── MotionPrimitives.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── Publications.tsx
│   │   ├── SectionHeading.tsx
│   │   └── Skills.tsx
│   └── data/
│       └── portfolio.ts         # Centralized data & configuration
└── README.md
```

## Deployment

### Deploy on Vercel (Recommended)

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. Import the project in [Vercel](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`) and click **Deploy**.

### Self-Hosting (Node.js)

```bash
npm run build
npm run start
```

This starts the optimized Next.js production server on port `3000`.
