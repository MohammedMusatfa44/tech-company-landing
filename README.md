# TechCo - Modern Company Landing Page

A fully responsive, bilingual (English/Arabic) company landing page built with Next.js, Tailwind CSS, and modern web technologies.

## Features

- ✅ **Next.js 14** with App Router
- ✅ **TypeScript** for type safety
- ✅ **Tailwind CSS** for styling
- ✅ **shadcn/ui** component library
- ✅ **Framer Motion** for smooth animations
- ✅ **next-themes** for dark/light mode
- ✅ **i18n** support (English & Arabic with RTL)
- ✅ **Fully Responsive** (Mobile → Ultra-wide screens)
- ✅ **SEO-friendly** structure
- ✅ **Static content** (no backend required)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Animations**: Framer Motion
- **Theming**: next-themes
- **Internationalization**: Custom i18n system

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
my-app/
├── app/
│   ├── about/
│   ├── services/
│   ├── reviews/
│   ├── team/
│   ├── contact/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── loading.tsx
│   └── globals.css
├── components/
│   ├── ui/          # shadcn/ui components
│   ├── navbar.tsx
│   ├── hero.tsx
│   ├── about.tsx
│   ├── services.tsx
│   ├── reviews.tsx
│   ├── team.tsx
│   ├── contact.tsx
│   ├── footer.tsx
│   ├── theme-provider.tsx
│   └── locale-provider.tsx
├── lib/
│   ├── utils.ts
│   └── i18n.ts
└── public/
```

## Responsive Breakpoints

- **Mobile**: 320px - 480px
- **Tablet**: 481px - 768px
- **Laptop**: 769px - 1024px
- **Desktop**: 1025px - 1440px
- **Large/Ultra-wide**: 1441px+

## Features Overview

### Navigation
- Fixed responsive navbar
- Mobile hamburger menu
- Language switcher (EN/AR)
- Theme switcher (Dark/Light)
- Active section highlighting
- Smooth scroll navigation

### Sections
- **Hero**: Animated landing section with CTA
- **About**: Company information with features
- **Services**: Service cards with icons
- **Reviews**: Client testimonials
- **Team**: Team member showcase
- **Contact**: Contact form
- **Footer**: Links and copyright

### Animations
- Page transitions
- Scroll-triggered animations
- Hover effects
- Reduced motion support

### Internationalization
- English (LTR)
- Arabic (RTL)
- Language persistence
- RTL layout support

## Customization

### Colors
Edit `app/globals.css` to customize the color scheme.

### Content
Update `lib/i18n.ts` to modify text content for both languages.

### Components
All components are in the `components/` directory and can be customized as needed.

## Build for Production

```bash
npm run build
npm start
```

## License

MIT

