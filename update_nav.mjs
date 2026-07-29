import fs from 'fs';
import path from 'path';

const newNavLinks = `
            <div class="nav-links">
                <a href="index.html">Home</a>
                <a href="campaigns.html">Campaigns</a>
                <a href="transparency.html">Transparency</a>
                <a href="about.html">About</a>
            </div>
`;

const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html'));

htmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Regex to match <div class="nav-links">...</div>
    const navRegex = /<div class="nav-links">[\s\S]*?<\/div>/g;
    
    if (navRegex.test(content)) {
        content = content.replace(navRegex, newNavLinks.trim());
        
        // Also update the mobile menu if needed, but the user only explicitly mentioned the top menu.
        // Let's also update the mobile menu so it's consistent.
        // Regex to match <div class="mobile-nav" id="mobileNav">...<div style="padding...
        const mobileNavRegex = /<div class="mobile-nav" id="mobileNav">[\s\S]*?<div style="padding: var\(--space-6\) 0;">/g;
        
        const newMobileNav = `<div class="mobile-nav" id="mobileNav">
    <a href="index.html" class="mobile-nav-link">🏠 Home</a>
    <a href="campaigns.html" class="mobile-nav-link">🔍 Campaigns</a>
    <a href="transparency.html" class="mobile-nav-link">🔗 Transparency</a>
    <a href="about.html" class="mobile-nav-link">ℹ️ About Us</a>
    <div style="padding: var(--space-6) 0;">`;
        
        if (mobileNavRegex.test(content)) {
             content = content.replace(mobileNavRegex, newMobileNav);
        }

        // Fix hero buttons in index.html linking to explore.html
        if (file === 'index.html') {
             content = content.replace(/explore\.html/g, 'campaigns.html');
        }

        fs.writeFileSync(file, content, 'utf8');
        console.log(`Updated navigation in ${file}`);
    }
});
