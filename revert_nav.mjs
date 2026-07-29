import fs from 'fs';

const oldNavLinks = `
            <div class="nav-links">
                <a href="index.html">Home</a>
                <a href="explore.html">Explore</a>
                <a href="transparency.html">Transparency</a>
                <a href="testnet.html">Testnet</a>
                <a href="donor-dashboard.html">Donor</a>
                <a href="ngo-dashboard.html">NGO</a>
            </div>
`;

const oldMobileNav = `<div class="mobile-nav" id="mobileNav">
    <a href="index.html" class="mobile-nav-link">🏠 Home</a>
    <a href="explore.html" class="mobile-nav-link">🔍 Explore</a>
    <a href="transparency.html" class="mobile-nav-link">🔗 Transparency</a>
    <a href="testnet.html" class="mobile-nav-link">🧪 Testnet Lab</a>
    <a href="donor-dashboard.html" class="mobile-nav-link">💖 Donor Dashboard</a>
    <a href="ngo-dashboard.html" class="mobile-nav-link">🏢 NGO Dashboard</a>
    <div style="padding: var(--space-6) 0;">`;

const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html'));

htmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Revert nav links
    const navRegex = /<div class="nav-links">[\s\S]*?<\/div>/g;
    if (navRegex.test(content)) {
        content = content.replace(navRegex, oldNavLinks.trim());
    }
    
    // Revert mobile nav
    const mobileNavRegex = /<div class="mobile-nav" id="mobileNav">[\s\S]*?<div style="padding: var\(--space-6\) 0;">/g;
    if (mobileNavRegex.test(content)) {
        content = content.replace(mobileNavRegex, oldMobileNav);
    }

    // Fix index.html buttons
    if (file === 'index.html') {
         content = content.replace(/campaigns\.html/g, 'explore.html');
    }

    fs.writeFileSync(file, content, 'utf8');
    console.log(`Reverted navigation in ${file}`);
});
