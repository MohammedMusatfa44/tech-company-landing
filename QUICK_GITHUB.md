# Quick GitHub Deployment - 5 Steps

## 🚀 Fastest Way to Deploy to GitHub

### Step 1: Create Repository on GitHub

1. Go to **github.com** → Login
2. Click **"+"** → **"New repository"**
3. Name it: `tech-company-landing`
4. **Don't** check any boxes (no README, .gitignore, license)
5. Click **"Create repository"**

### Step 2: Open Terminal in Your Project

Navigate to your project folder:
```bash
cd C:\Users\LENOVO\my-app
```

### Step 3: Initialize Git (If Needed)

```bash
# Check if git exists
git status

# If error, initialize:
git init
```

### Step 4: Add, Commit, and Push

```bash
# Add all files
git add .

# Commit
git commit -m "Initial commit: Modern company landing page"

# Add GitHub remote (replace YOUR_USERNAME and YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 5: Authenticate

When prompted:
- **Username**: Your GitHub username
- **Password**: Use a **Personal Access Token** (not your password)

**To create token:**
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token → Select `repo` scope
3. Copy token and use it as password

## ✅ Done!

Your code is now on GitHub! 🎉

## 📝 For Future Updates

```bash
git add .
git commit -m "Your update message"
git push
```

