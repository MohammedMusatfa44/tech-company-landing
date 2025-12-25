# Deploy Next.js Project to cPanel - Step by Step Guide

## Prerequisites
- cPanel access with Node.js support (Node.js Selector/Node.js Version Manager)
- SSH access (recommended) or File Manager access
- Domain/subdomain configured in cPanel

## Method 1: Static Export (Easiest - Recommended)

This method exports your Next.js app as static HTML files, which works on any cPanel hosting.

### Step 1: Update next.config.js for Static Export

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export', // Enable static export
  images: {
    unoptimized: true, // Required for static export
    domains: ['images.unsplash.com', 'ui-avatars.com'],
  },
  trailingSlash: true, // Optional: adds trailing slashes to URLs
}

module.exports = nextConfig
```

### Step 2: Build the Project Locally

```bash
# Install dependencies
npm install

# Build for production (creates 'out' folder)
npm run build
```

### Step 3: Upload to cPanel

1. **Login to cPanel**
2. **Open File Manager**
3. **Navigate to `public_html`** (or your domain's root folder)
4. **Upload the `out` folder contents**:
   - Select all files from the `out` folder
   - Upload to `public_html`
   - Or upload the entire `out` folder and move its contents to `public_html`

### Step 4: Configure .htaccess (for routing)

Create/update `.htaccess` in `public_html`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Handle client-side routing
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^(.*)$ /index.html [L]
</IfModule>

# Enable compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

## Method 2: Node.js Application (If cPanel has Node.js support)

### Step 1: Check Node.js Support

1. Login to cPanel
2. Look for **"Node.js Selector"** or **"Node.js Version Manager"**
3. If available, proceed with this method

### Step 2: Prepare Your Project

1. **Create `package.json` scripts** (already done):
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

2. **Create `.htaccess` for Node.js** (in public_html):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteRule ^(.*)$ http://localhost:3000/$1 [P,L]
</IfModule>
```

### Step 3: Upload Project Files

1. **Upload entire project** to a folder (e.g., `my-app` in `public_html`)
2. **Exclude**:
   - `node_modules` (install on server)
   - `.next` (will be generated)
   - `.git`

### Step 4: Setup Node.js in cPanel

1. **Open Node.js Selector** in cPanel
2. **Create Application**:
   - Application root: `my-app` (or your folder name)
   - Application URL: Your domain/subdomain
   - Application startup file: `server.js` (create this)
   - Node.js version: Select latest LTS (18.x or 20.x)

3. **Create `server.js`** in your app folder:
```javascript
const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const hostname = 'localhost'
const port = process.env.PORT || 3000

const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  }).listen(port, (err) => {
    if (err) throw err
    console.log(`> Ready on http://${hostname}:${port}`)
  })
})
```

### Step 5: Install Dependencies & Build

**Via SSH** (recommended):
```bash
cd ~/public_html/my-app
npm install --production
npm run build
```

**Or via Terminal in cPanel**:
- Open Terminal in cPanel
- Navigate to your app folder
- Run the same commands

### Step 6: Start the Application

1. In **Node.js Selector**, click **"Run"** or **"Restart"**
2. Your app should be running on the configured port

## Method 3: Using Git (Recommended for Updates)

### Step 1: Setup Git Repository

1. **Push your code to GitHub/GitLab/Bitbucket**
2. **In cPanel**, open **Git Version Control**
3. **Clone Repository**:
   - Repository URL: Your Git repo URL
   - Clone Directory: `public_html/my-app`

### Step 2: Build After Clone

```bash
cd ~/public_html/my-app
npm install
npm run build
```

### Step 3: Setup Auto-Deploy (Optional)

Create a webhook or use cPanel's Git auto-pull feature.

## Important Notes

### For Static Export (Method 1):
- ✅ Works on any cPanel hosting
- ✅ No Node.js required
- ✅ Fast and reliable
- ❌ No server-side features (API routes won't work)
- ❌ No dynamic rendering

### For Node.js App (Method 2):
- ✅ Full Next.js features
- ✅ API routes work
- ✅ Server-side rendering
- ❌ Requires Node.js support
- ❌ May need VPS/dedicated hosting

## Troubleshooting

### Issue: 404 errors on page refresh
**Solution**: Ensure `.htaccess` is configured correctly (see Method 1, Step 4)

### Issue: Images not loading
**Solution**: 
- For static export: Set `images.unoptimized: true` in `next.config.js`
- Check image paths are correct

### Issue: Build fails
**Solution**:
- Check Node.js version (should be 18+)
- Ensure all dependencies are in `package.json`
- Check for TypeScript errors

### Issue: App not starting
**Solution**:
- Check Node.js version in cPanel matches your local version
- Verify `server.js` is correct
- Check application logs in cPanel

## Quick Checklist

- [ ] Update `next.config.js` for static export (if using Method 1)
- [ ] Build project locally: `npm run build`
- [ ] Upload files to cPanel
- [ ] Configure `.htaccess` for routing
- [ ] Test all pages and routes
- [ ] Check images load correctly
- [ ] Verify dark/light mode works
- [ ] Test language switching (EN/AR)
- [ ] Check responsive design on mobile

## Recommended: Use Static Export

For your current project (static content, no API), **Method 1 (Static Export)** is recommended because:
- It's simpler
- Works on any hosting
- Faster loading
- No server maintenance needed

