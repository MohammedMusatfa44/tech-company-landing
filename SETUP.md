# Setup Instructions

## Step-by-Step Setup Guide

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- next-themes
- shadcn/ui dependencies
- Lucide React icons

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

### 3. Build for Production

```bash
npm run build
npm start
```

## Configuration Files Explained

### `tailwind.config.ts`
- Responsive breakpoints configured
- Custom animations defined
- Theme colors for dark/light mode
- RTL support via direction utilities

### `next.config.js`
- Image domains configured for external images
- React strict mode enabled

### `tsconfig.json`
- Path aliases configured (`@/*` → `./*`)
- TypeScript strict mode enabled

## Key Features Implementation

### Responsive Design
All components use Tailwind's responsive utilities:
- `sm:` - 640px+
- `md:` - 768px+
- `lg:` - 1024px+
- `xl:` - 1280px+
- `2xl:` - 1536px+

### Dark/Light Mode
- Configured via `next-themes`
- Theme persists in localStorage
- System preference detection
- Smooth transitions

### Internationalization
- Custom i18n system in `lib/i18n.ts`
- RTL support for Arabic
- Language switcher in navbar
- Locale persists in localStorage

### Animations
- Framer Motion for all animations
- Scroll-triggered animations
- Reduced motion support
- Performance optimized

## Customization Guide

### Change Colors
Edit `app/globals.css` CSS variables:
```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --accent: ...
}
```

### Update Content
Edit `lib/i18n.ts` to modify text for both languages.

### Add New Sections
1. Create component in `components/`
2. Add to `app/page.tsx`
3. Add navigation link in `components/navbar.tsx`
4. Create page route in `app/[section]/page.tsx`

### Modify Animations
Edit Framer Motion variants in component files.

## Troubleshooting

### Theme not working?
- Ensure `ThemeProvider` wraps your app in `app/layout.tsx`
- Check browser console for errors

### RTL not working?
- Verify `LocaleProvider` is in `app/layout.tsx`
- Check `document.documentElement.dir` is set correctly

### Animations not smooth?
- Check if `prefers-reduced-motion` is enabled
- Verify Framer Motion is installed

### Build errors?
- Run `npm install` again
- Clear `.next` folder: `rm -rf .next`
- Check Node.js version (18+ required)

