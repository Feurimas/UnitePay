import fs from 'fs';

const newNavbarInner = `
            <a href="index.html" class="nav-logo">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="18" cy="18" r="16" fill="#2962FF"/>
                    <path d="M18 8C15.5 8 13.5 9.5 12.5 11.5C11.5 13.5 11 15 11.5 17C12 19 14 22 18 25C22 22 24 19 24.5 17C25 15 24.5 13.5 23.5 11.5C22.5 9.5 20.5 8 18 8Z" fill="white"/>
                </svg>
                <span>UnitePay</span>
                <span class="arc-badge">Built on ARC</span>
            </a>
            <div class="nav-links" style="gap: 12px;">
                <a href="index.html">Home</a>
                <a href="explore.html">Explore</a>
                <a href="campaigns.html">Campaigns</a>
                <a href="transparency.html">Transparency</a>
                <a href="about.html">About</a>
                <a href="testnet.html">Testnet</a>
                <a href="donor-dashboard.html">Donor</a>
                <a href="ngo-dashboard.html">NGO</a>
            </div>
            <div class="nav-actions">
                <button class="nav-wallet-btn" id="connectWalletBtn" onclick="openWalletModal()">Connect Wallet</button>
                <button class="mobile-menu-btn" id="mobileMenuBtn" onclick="toggleMobileMenu()">
                    <div class="hamburger"><span></span><span></span><span></span></div>
                </button>
            </div>
`;

const newMobileNav = `
    <div class="mobile-nav" id="mobileNav">
        <a href="index.html" class="mobile-nav-link">🏠 Home</a>
        <a href="explore.html" class="mobile-nav-link">🔍 Explore</a>
        <a href="campaigns.html" class="mobile-nav-link">📢 Campaigns</a>
        <a href="transparency.html" class="mobile-nav-link">🔗 Transparency</a>
        <a href="about.html" class="mobile-nav-link">ℹ️ About Us</a>
        <a href="testnet.html" class="mobile-nav-link">🧪 Testnet Lab</a>
        <a href="donor-dashboard.html" class="mobile-nav-link">💖 Donor Dashboard</a>
        <a href="ngo-dashboard.html" class="mobile-nav-link">🏢 NGO Dashboard</a>
        <div style="padding: 24px 0;"></div>
    </div>
`;

const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html'));

htmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');

    // 1. Replace desktop nav inner
    const navInnerRegex = /<a href="index\.html" class="nav-logo">[\s\S]*?<\/button>\s*<\/div>/;
    if (navInnerRegex.test(content)) {
        content = content.replace(navInnerRegex, newNavbarInner.trim());
    } else if (file === 'transparency.html') {
        // Transparency might have an old <nav> format still if the previous replace didn't hit it right after revert
        if (content.includes('<nav>')) {
            content = content.replace(/<nav>[\s\S]*?<\/nav>/, `<nav class="navbar" id="navbar">\n        <div class="nav-inner">\n${newNavbarInner}\n        </div>\n    </nav>`);
        }
    }

    // 2. Replace mobile nav
    const mobileNavRegex = /<div class="mobile-nav" id="mobileNav">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/; // trying to match to the end, but safest is to match until the last mobile-nav-link or padding div
    
    // Better mobile nav regex:
    const betterMobileNavRegex = /<div class="mobile-nav" id="mobileNav">[\s\S]*?(?:<div style="padding:[^>]*>.*?<\/div>)?\s*<\/div>/;
    if (betterMobileNavRegex.test(content)) {
        content = content.replace(betterMobileNavRegex, newMobileNav.trim());
    } else {
        // If it doesn't have a mobile nav (like about.html), inject it after </nav>
        if (!content.includes('id="mobileNav"')) {
            content = content.replace('</nav>', '</nav>\n    ' + newMobileNav.trim());
        }
    }

    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated navigation in ${file}`);
});
