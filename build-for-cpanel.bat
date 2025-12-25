@echo off
REM Build script for cPanel deployment (Static Export) - Windows

echo Building Next.js app for cPanel (Static Export)...

REM Backup original config
if exist "next.config.js" (
  echo Backing up next.config.js...
  copy next.config.js next.config.js.backup
)

REM Use static export config
echo Using static export configuration...
copy next.config.static.js next.config.js

REM Install dependencies
echo Installing dependencies...
call npm install

REM Build the project
echo Building project...
call npm run build

REM Copy .htaccess to out folder
if exist "public\.htaccess" (
  echo Copying .htaccess to out folder...
  copy public\.htaccess out\.htaccess
)

echo.
echo Build complete!
echo Your static files are in the 'out' folder
echo Upload the contents of 'out' folder to your cPanel public_html
echo.
echo Next steps:
echo 1. Open cPanel File Manager
echo 2. Navigate to public_html
echo 3. Upload all files from the 'out' folder
echo 4. Your site should be live!
pause

