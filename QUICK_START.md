# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## ✨ Features to Test

### Language Switching
- Click the globe icon (🌐) in the navbar
- Toggle between English (EN) and Arabic (AR)
- Notice RTL layout for Arabic

### Theme Switching
- Click the moon/sun icon in the navbar
- Toggle between Light and Dark modes
- Theme persists across page reloads

### Responsive Design
- Resize your browser window
- Test on mobile (320px+)
- Test on tablet (768px+)
- Test on desktop (1024px+)

### Navigation
- Click navigation links to scroll to sections
- Test mobile hamburger menu
- Navigate to individual pages (/about, /services, etc.)

### Animations
- Scroll down to see scroll-triggered animations
- Hover over cards and buttons
- Notice smooth transitions

## 📝 Customization

### Change Company Name
Edit `components/navbar.tsx` and `components/footer.tsx`:
```tsx
<span>YourCompanyName</span>
```

### Update Content
Edit `lib/i18n.ts` to modify all text content.

### Change Colors
Edit `app/globals.css` CSS variables.

### Add Real Images
1. Place images in `public/images/`
2. Update image paths in components
3. Use Next.js Image component for optimization

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Use different port
npm run dev -- -p 3001
```

**Build errors?**
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

**Theme not working?**
- Check browser console
- Ensure cookies/localStorage enabled
- Try incognito mode

## 📚 Documentation

- **README.md** - Full project overview
- **SETUP.md** - Detailed setup instructions
- **PROJECT_SUMMARY.md** - Complete feature list

## 🎯 Next Steps

1. ✅ Install and run the project
2. ✅ Test all features
3. ✅ Customize content
4. ✅ Add your images
5. ✅ Deploy to production

Happy coding! 🎉

