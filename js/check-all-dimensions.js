const fs = require('fs');
const path = require('path');

const imgDir = 'd:\\Neeeeeeeeewww\\images';
const files = fs.readdirSync(imgDir).filter(f => f.endsWith('.png'));

files.forEach(file => {
  const filePath = path.join(imgDir, file);
  const buffer = fs.readFileSync(filePath);
  const width = buffer.readInt32BE(16);
  const height = buffer.readInt32BE(20);
  console.log(`${file}: dimensions = ${width}x${height}`);
});
