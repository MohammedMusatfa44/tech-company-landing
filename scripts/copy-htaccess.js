// Script to copy .htaccess to out folder after build
const fs = require('fs');
const path = require('path');

const source = path.join(__dirname, '../public/.htaccess');
const dest = path.join(__dirname, '../out/.htaccess');

if (fs.existsSync(source)) {
  if (!fs.existsSync(path.dirname(dest))) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
  }
  fs.copyFileSync(source, dest);
  console.log('✅ .htaccess copied to out folder');
} else {
  console.log('⚠️  .htaccess not found in public folder');
}

