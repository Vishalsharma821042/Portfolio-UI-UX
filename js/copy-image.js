const fs = require('fs');
const src = 'C:\\Users\\visha\\.gemini\\antigravity-ide\\brain\\3f752fbf-b51d-45b7-93d6-b8ee72701133\\about_workspace_1784551507037.png';
const dest = 'D:\\ux porfolio\\UX portfolio\\images\\about-workspace.png';
fs.copyFileSync(src, dest);
console.log('Image copied successfully!');
