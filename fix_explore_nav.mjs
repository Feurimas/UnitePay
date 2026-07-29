import fs from 'fs';

let content = fs.readFileSync('explore.html', 'utf8');

// The block to remove starts at `/* Navbar */` and ends right before `/* Header & Search */`
const navStylesRegex = /\/\* Navbar \*\/[\s\S]*?(?=\/\* Header & Search \*\/)/;
content = content.replace(navStylesRegex, '');

fs.writeFileSync('explore.html', content, 'utf8');
console.log('Removed inline nav styles from explore.html');
