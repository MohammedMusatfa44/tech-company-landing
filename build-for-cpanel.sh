#!/bin/bash

# Build script for cPanel deployment (Static Export)

echo "🚀 Building Next.js app for cPanel (Static Export)..."

# Backup original config
if [ -f "next.config.js" ]; then
  echo "📦 Backing up next.config.js..."
  cp next.config.js next.config.js.backup
fi

# Use static export config
echo "⚙️  Using static export configuration..."
cp next.config.static.js next.config.js

# Install dependencies
echo "📥 Installing dependencies..."
npm install

# Build the project
echo "🔨 Building project..."
npm run build

# Copy .htaccess to out folder
if [ -f "public/.htaccess" ]; then
  echo "📋 Copying .htaccess to out folder..."
  cp public/.htaccess out/.htaccess
fi

echo "✅ Build complete!"
echo "📁 Your static files are in the 'out' folder"
echo "📤 Upload the contents of 'out' folder to your cPanel public_html"
echo ""
echo "Next steps:"
echo "1. Open cPanel File Manager"
echo "2. Navigate to public_html"
echo "3. Upload all files from the 'out' folder"
echo "4. Your site should be live!"

