# GitHub Deployment - Simple Steps

## 📋 Complete Step-by-Step Guide

### Step 1: Create GitHub Repository

1. Go to **https://github.com** and login
2. Click the **"+"** icon (top right corner)
3. Click **"New repository"**
4. Fill in:
   - **Repository name**: `tech-company-landing` (or any name you like)
   - **Description**: "Modern responsive company landing page"
   - **Visibility**: Choose Public or Private
   - **IMPORTANT**: Do NOT check "Add a README file", "Add .gitignore", or "Choose a license"
5. Click **"Create repository"**

### Step 2: Copy Your Repository URL

After creating, GitHub will show you a URL like:
- `https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git`
- Copy this URL (you'll need it in Step 6)

### Step 3: Open Command Prompt/Terminal

**Windows:**
- Press `Win + R`
- Type `cmd` and press Enter
- Navigate to your project:
```bash
cd C:\Users\LENOVO\my-app
```

**Mac/Linux:**
- Open Terminal
- Navigate to your project:
```bash
cd ~/my-app
```

### Step 4: Initialize Git

```bash
git init
```

### Step 5: Configure Git (First Time Only)

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 6: Add All Files

```bash
git add .
```

### Step 7: Create First Commit

```bash
git commit -m "Initial commit: Modern company landing page with Next.js"
```

### Step 8: Connect to GitHub

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual values:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

**Example:**
```bash
git remote add origin https://github.com/johndoe/tech-company-landing.git
```

### Step 9: Push to GitHub

```bash
git branch -M main
git push -u origin main
```

### Step 10: Authenticate

When prompted:
- **Username**: Your GitHub username
- **Password**: **Use Personal Access Token** (see below)

## 🔑 Creating Personal Access Token

GitHub no longer accepts passwords. You need a token:

1. Go to **GitHub.com** → Click your **profile picture** (top right)
2. Click **"Settings"**
3. Scroll down → Click **"Developer settings"** (left sidebar)
4. Click **"Personal access tokens"** → **"Tokens (classic)"**
5. Click **"Generate new token"** → **"Generate new token (classic)"**
6. **Note**: Give it a name like "My Project Token"
7. **Expiration**: Choose how long (90 days, 1 year, or no expiration)
8. **Select scopes**: Check **`repo`** (this gives full repository access)
9. Scroll down → Click **"Generate token"**
10. **IMPORTANT**: Copy the token immediately (you won't see it again!)
11. Use this token as your password when pushing

## ✅ Verify Upload

1. Go back to your GitHub repository page
2. Refresh the page
3. You should see all your project files!

## 📝 Making Updates Later

After you make changes to your code:

```bash
# 1. Add changes
git add .

# 2. Commit with message
git commit -m "Description of what you changed"

# 3. Push to GitHub
git push
```

## 🐛 Troubleshooting

### "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

### "Authentication failed"
- Make sure you're using Personal Access Token, not password
- Token must have `repo` scope selected

### "fatal: not a git repository"
```bash
git init
```

### "nothing to commit"
- Make sure you've saved your files
- Check `git status` to see what's changed

## 📦 What Gets Uploaded

✅ **Will be uploaded:**
- All source code files
- Configuration files
- README, documentation

❌ **Will NOT be uploaded** (thanks to .gitignore):
- `node_modules/` folder
- `.next/` build folder
- `out/` build folder
- Environment files
- Build artifacts

## 🎯 Quick Command Reference

```bash
# Check status
git status

# See what changed
git diff

# Add specific file
git add filename.tsx

# Commit
git commit -m "Your message"

# Push
git push

# Pull latest
git pull
```

## 🚀 Next Steps

After uploading to GitHub, you can:
1. Share your code with others
2. Deploy to Vercel/Netlify (free hosting)
3. Set up GitHub Pages
4. Collaborate with team members
5. Track changes and versions

