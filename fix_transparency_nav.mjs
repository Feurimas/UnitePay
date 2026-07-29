import fs from 'fs';

const indexHtml = fs.readFileSync('index.html', 'utf8');

// Extract navbar and mobile nav from index.html
const navbarMatch = indexHtml.match(/<nav class="navbar" id="navbar">[\s\S]*?<\/nav>/);
const mobileNavMatch = indexHtml.match(/<div class="mobile-nav" id="mobileNav">[\s\S]*?<\/div>/);

if (navbarMatch && mobileNavMatch) {
    const newNav = navbarMatch[0] + '\n\n' + mobileNavMatch[0];

    // Apply to transparency.html
    let transHtml = fs.readFileSync('transparency.html', 'utf8');
    // Transparency might have <nav>...</nav> or <nav class="navbar" id="navbar">...</nav>
    if (transHtml.includes('<nav>')) {
        transHtml = transHtml.replace(/<nav>[\s\S]*?<\/nav>/, newNav);
    } else if (transHtml.includes('<nav class="navbar" id="navbar">')) {
        transHtml = transHtml.replace(/<nav class="navbar" id="navbar">[\s\S]*?<\/div>\s*<\/div>\s*<\/nav>(\s*<div class="mobile-nav".*?<\/div>)?/g, newNav);
    }
    fs.writeFileSync('transparency.html', transHtml, 'utf8');
    console.log('Fixed transparency.html nav');
}
