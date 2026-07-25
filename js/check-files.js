const fs = require('fs');
const path = require('path');

const dir = 'C:\\Users\\visha\\.gemini\\antigravity-ide\\brain\\bcffbe67-175e-4001-a9b1-649b8b89d031';
const files = fs.readdirSync(dir);

files.forEach(file => {
  const filePath = path.join(dir, file);
  const stat = fs.statSync(filePath);
  if (stat.isFile()) {
    console.log(`${file}: size=${stat.size}, mtime=${stat.mtime.toISOString()}`);
  }
});
