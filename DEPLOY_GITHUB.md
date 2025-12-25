# Deploy Project to GitHub - Complete Guide

## Step-by-Step Instructions

### Step 1: Create GitHub Repository

1. **Go to GitHub.com** and login
2. **Click the "+" icon** (top right) → **"New repository"**
3. **Fill in details**:
   - Repository name: `tech-company-landing` (or your preferred name)
   - Description: "Modern responsive company landing page with Next.js"
   - Visibility: **Public** (or Private if you prefer)
   - **DO NOT** initialize with README, .gitignore, or license (we'll add these)
4. **Click "Create repository"**

### Step 2: Initialize Git (If Not Already Done)

Open terminal/command prompt in your project folder:

```bash
# Check if git is initialized
git status

# If not initialized, run:
git init
```

### Step 3: Configure Git (First Time Only)

```bash
# Set your name and email (if not already set)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 4: Add All Files

```bash
# Add all files to staging
git add .

# Check what will be committed
git status
```

### Step 5: Create Initial Commit

```bash
# Create your first commit
git commit -m "Initial commit: Modern company landing page with Next.js, Tailwind, and i18n support"
```

### Step 6: Connect to GitHub Repository

```bash
# Add GitHub repository as remote (replace with your repository URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Verify remote was added
git remote -v
```

**Or if using SSH:**
```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
```

### Step 7: Push to GitHub

```bash
# Push to GitHub (first time)
git branch -M main
git push -u origin main
```

**If prompted for credentials:**
- Use GitHub Personal Access Token (not password)
- Or use SSH key authentication

### Step 8: Verify Upload

1. **Refresh your GitHub repository page**
2. **You should see all your files**
3. **Check that `.gitignore` is working** (node_modules should NOT be visible)

## Creating GitHub Personal Access Token

If you need to authenticate:

1. **GitHub** → **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)**
2. **Generate new token (classic)**
3. **Select scopes**: Check `repo` (full control of private repositories)
4. **Generate token** and **copy it**
5. **Use this token as password** when pushing

## .gitignore File

Your project already has a `.gitignore` file that excludes:
- `node_modules/`
- `.next/`
- Build files
- Environment files
- Other unnecessary files

## Quick Commands Reference

```bash
# Check status
git status

# Add files
git add .
git add specific-file.js

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull latest changes
git pull

# Check remote
git remote -v

# View commit history
git log
```

## Updating Your Repository

After making changes:

```bash
# 1. Add changed files
git add .

# 2. Commit with message
git commit -m "Description of changes"

# 3. Push to GitHub
git push
```

## Best Practices

### Commit Messages
- Use clear, descriptive messages
- Examples:
  - `"Add dark mode support"`
  - `"Fix responsive design for mobile"`
  - `"Update hero section animations"`

### Branching (Optional)
```bash
# Create a new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Merge branch
git merge feature/new-feature
```

### README.md
Consider adding a README.md to your repository:

```markdown
# Tech Company Landing Page

Modern, responsive company landing page built with Next.js, Tailwind CSS, and Framer Motion.

## Features
- 🌐 Bilingual (English/Arabic) with RTL support
- 🌓 Dark/Light mode
- 📱 Fully responsive
- ✨ Smooth animations
- 🚀 Optimized for performance

## Tech Stack
- Next.js 14
- TypeScript
- Tailwind CSS
- Framer Motion
- shadcn/ui
```

## Troubleshooting

### Error: "remote origin already exists"
```bash
# Remove existing remote
git remote remove origin

# Add new remote
git remote add origin YOUR_REPO_URL
```

### Error: "failed to push some refs"
```bash
# Pull first, then push
git pull origin main --rebase
git push
```

### Error: Authentication failed
- Use Personal Access Token instead of password
- Or setup SSH keys

### Want to remove git history and start fresh?
```bash
# Remove .git folder
rm -rf .git  # Mac/Linux
rmdir /s .git  # Windows

# Start fresh
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main
```

## Next Steps After GitHub

1. **Add README.md** with project description
2. **Add LICENSE** file (MIT, Apache, etc.)
3. **Enable GitHub Pages** (if you want to host it)
4. **Set up GitHub Actions** for CI/CD (optional)
5. **Add topics/tags** to your repository

## GitHub Pages Deployment (Optional)

If you want to host on GitHub Pages:

1. **Build static export**:
   ```bash
   npm run build:static
   ```

2. **Push `out` folder** to `gh-pages` branch:
   ```bash
   git subtree push --prefix out origin gh-pages
   ```

3. **Enable GitHub Pages** in repository settings

