@echo off
echo ========================================
echo   GitHub Deployment Script
echo ========================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed!
    echo Please install Git from https://git-scm.com/
    pause
    exit /b 1
)

echo [1/6] Checking Git status...
git status >nul 2>&1
if errorlevel 1 (
    echo Initializing Git repository...
    git init
) else (
    echo Git repository already initialized.
)
echo.

echo [2/6] Please enter your GitHub repository URL:
echo Example: https://github.com/username/repo-name.git
set /p REPO_URL="Repository URL: "

if "%REPO_URL%"=="" (
    echo ERROR: Repository URL is required!
    pause
    exit /b 1
)

echo.
echo [3/6] Checking remote...
git remote get-url origin >nul 2>&1
if errorlevel 1 (
    echo Adding remote repository...
    git remote add origin %REPO_URL%
) else (
    echo Remote already exists. Updating...
    git remote set-url origin %REPO_URL%
)
echo.

echo [4/6] Adding all files...
git add .
echo.

echo [5/6] Creating commit...
git commit -m "Initial commit: Modern company landing page with Next.js" 2>nul
if errorlevel 1 (
    echo No changes to commit, or commit already exists.
) else (
    echo Commit created successfully.
)
echo.

echo [6/6] Pushing to GitHub...
echo.
echo NOTE: You will be prompted for credentials:
echo - Username: Your GitHub username
echo - Password: Use Personal Access Token (not password)
echo.
git branch -M main
git push -u origin main

if errorlevel 1 (
    echo.
    echo ERROR: Push failed!
    echo.
    echo Common issues:
    echo 1. Authentication failed - Use Personal Access Token
    echo 2. Repository doesn't exist - Check the URL
    echo 3. No internet connection
    echo.
    echo See GITHUB_STEPS.md for detailed instructions.
) else (
    echo.
    echo ========================================
    echo   SUCCESS! Your code is on GitHub!
    echo ========================================
    echo.
    echo Visit your repository:
    echo %REPO_URL%
)

echo.
pause

