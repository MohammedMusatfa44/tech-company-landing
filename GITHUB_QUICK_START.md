# 🚀 Quick GitHub Deployment

## Option 1: Using the Script (Easiest - Windows)

1. **Double-click** `deploy-to-github.bat`
2. **Enter your GitHub repository URL** when prompted
3. **Follow the prompts**
4. **Done!** ✅

## Option 2: Manual Steps

### 1. Create Repository on GitHub
- Go to github.com → New repository
- Name it (e.g., `tech-company-landing`)
- **Don't** check any boxes
- Click "Create repository"

### 2. Copy Repository URL
- Copy the HTTPS URL (e.g., `https://github.com/username/repo.git`)

### 3. Run These Commands

Open Command Prompt in your project folder:

```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Modern company landing page"

# Add GitHub remote (replace with YOUR URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 4. Authenticate
- **Username**: Your GitHub username
- **Password**: Personal Access Token (see below)

## 🔑 Get Personal Access Token

1. GitHub → Settings → Developer settings
2. Personal access tokens → Tokens (classic)
3. Generate new token (classic)
4. Check `repo` scope
5. Generate and **copy the token**
6. Use token as password when pushing

## ✅ That's It!

Your code is now on GitHub! 🎉

## 📝 For Updates

```bash
git add .
git commit -m "Your update message"
git push
```

## 📚 Full Guide

See `GITHUB_STEPS.md` for detailed instructions and troubleshooting.

