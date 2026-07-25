const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\visha\\.gemini\\antigravity-ide\\brain\\76a0d2c8-af4f-40fa-9765-a7dedbdd071b';
const files = fs.readdirSync(srcDir);
console.log('Files in brain folder:');
files.forEach(f => {
  if (f.endsWith('.png')) {
    const stats = fs.statSync(path.join(srcDir, f));
    console.log(`- ${f} (size: ${stats.size} bytes, modified: ${stats.mtime})`);
  }
});
