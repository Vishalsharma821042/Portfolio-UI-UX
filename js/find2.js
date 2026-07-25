const fs = require('fs');
const content = fs.readFileSync('d:\\ux porfolio\\UX prepering for github push\\css\\styles.css', 'utf8');
const lines = content.split('\n');
lines.forEach((line, index) => {
    if (line.includes('theme-toggle')) {
        console.log((index + 1) + ': ' + line.trim());
    }
});
