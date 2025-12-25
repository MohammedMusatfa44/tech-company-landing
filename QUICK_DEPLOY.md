# Quick Deploy to cPanel - 5 Steps

## 🚀 Fastest Method (Static Export)

### Step 1: Build for Static Export

**Windows:**
```bash
npm run build:static
```

**Or manually:**
```bash
# Copy static config
copy next.config.static.js next.config.js

# Build
npm run build

# Copy .htaccess
copy public\.htaccess out\.htaccess
```

**Mac/Linux:**
```bash
npm run build:static
```

**Or manually:**
```bash
# Copy static config
cp next.config.static.js next.config.js

# Build
npm run build

# Copy .htaccess
cp public/.htaccess out/.htaccess
```

### Step 2: Open cPanel File Manager

1. Login to your cPanel
2. Click **"File Manager"**
3. Navigate to **`public_html`** (or your domain folder)

### Step 3: Upload Files

1. In File Manager, click **"Upload"**
2. Select **ALL files** from the `out` folder in your project
3. Upload them to `public_html`
4. Make sure `.htaccess` is uploaded (it might be hidden - enable "Show Hidden Files")

### Step 4: Verify Files

Your `public_html` should contain:
- `index.html`
- `_next/` folder
- `.htaccess`
- Other static files

### Step 5: Test Your Site

Visit your domain - your site should be live! 🎉

## ⚠️ Important Notes

- **All files** from `out` folder must be uploaded
- `.htaccess` is required for routing to work
- If pages show 404, check `.htaccess` is uploaded
- Clear browser cache if you see old version

## 🔄 For Updates

1. Make changes locally
2. Run `npm run build:static` again
3. Upload new `out` folder contents to cPanel
4. Done!

## 📝 Troubleshooting

**404 errors?**
- Check `.htaccess` exists in `public_html`
- Verify mod_rewrite is enabled (contact hosting)

**Images not loading?**
- Check image paths in browser console
- Verify images are in `_next/static` folder

**Styles not working?**
- Clear browser cache
- Check `_next/static/css` folder uploaded

