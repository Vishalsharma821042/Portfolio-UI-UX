const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\visha\\.gemini\\antigravity-ide\\brain\\bcffbe67-175e-4001-a9b1-649b8b89d031';
const destDir = 'd:\\Neeeeeeeeewww\\images';

const files = [
  ['medicore_inventory_1783943336047.png', 'medicore-inventory.png'],
  ['medicore_welcome_1783943358418.png', 'medicore-welcome.png'],
  ['medicore_dashboard_1783943381455.png', 'medicore-dashboard.png'],
  ['medicore_find_doctors_1783943406534.png', 'medicore-find-doctors.png'],
];

files.forEach(([src, dest]) => {
  fs.copyFileSync(path.join(srcDir, src), path.join(destDir, dest));
  console.log(`Copied ${src} -> ${dest}`);
});
