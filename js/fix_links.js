const fs = require('fs');
const path = require('path');

const root = 'd:\\ux porfolio\\UX prepering for github push';
const indexHtmlPath = path.join(root, 'index.html');
const caseStudyPath = path.join(root, 'js', 'case-study.js');

if (fs.existsSync(indexHtmlPath)) {
    let content = fs.readFileSync(indexHtmlPath, 'utf8');
    content = content.replace(/assets\/css\//g, 'css/');
    content = content.replace(/assets\/js\//g, 'js/');
    content = content.replace(/assets\/pdf\/Vishal_UI_UX\.pdf/g, 'Resume/Vishal_UI_UX.pdf');
    // Also just in case there are any remaining assets/images/
    content = content.replace(/assets\/images\//g, 'images/');
    fs.writeFileSync(indexHtmlPath, content);
    console.log('Fixed index.html');
}

if (fs.existsSync(caseStudyPath)) {
    let content = fs.readFileSync(caseStudyPath, 'utf8');
    content = content.replace(/assets\/images\//g, 'images/');
    fs.writeFileSync(caseStudyPath, content);
    console.log('Fixed js/case-study.js');
}

console.log('Done!');
