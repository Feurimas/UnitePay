const fs = require('fs');
const path = require('path');

const navBlock = `    <!-- ===== Navigation (matches index.html) ===== -->
    <nav class="navbar" id="navbar">
        <div class="nav-inner">
            <a href="index.html" class="nav-logo">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                    <circle cx="18" cy="18" r="16" fill="#2962FF"/>
                    <path d="M18 8C15.5 8 13.5 9.5 12.5 11.5C11.5 13.5 11 15 11.5 17C12 19 14 22 18 25C22 22 24 19 24.5 17C25 15 24.5 13.5 23.5 11.5C22.5 9.5 20.5 8 18 8Z" fill="white"/>
                    <circle cx="13" cy="13" r="2.5" fill="white" opacity="0.4"/>
                    <circle cx="23" cy="13" r="2.5" fill="white" opacity="0.4"/>
                    <path d="M14 28C14 26.5 15.8 25 18 25C20.2 25 22 26.5 22 28" stroke="white" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
                    <circle cx="18" cy="18" r="16" stroke="white" stroke-width="0.5" opacity="0.3"/>
                </svg>
                <span>UnitePay</span>
                <span class="arc-badge">Built on ARC</span>
            </a>

            <div class="nav-links">
                <a href="index.html" class="nav-link">Home</a>
                <a href="explore.html" class="nav-link">Explore</a>
                <a href="transparency.html" class="nav-link">Transparency</a>
                <a href="testnet.html" class="nav-link">Testnet</a>
                <a href="donor-dashboard.html" class="nav-link">Donor</a>
                <a href="ngo-dashboard.html" class="nav-link">NGO</a>
            </div>

            <div class="nav-actions">
                <div class="network-indicator">
                    <span class="network-dot"></span>
                    <span>ARC Testnet</span>
                </div>
                <button class="nav-wallet-btn" id="connectWalletBtn" onclick="openWalletModal()">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>
                    Connect Wallet
                </button>

                <button class="mobile-menu-btn" id="mobileMenuBtn" onclick="toggleMobileMenu()">
                    <div class="hamburger">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </button>
            </div>
        </div>
    </nav>

    <!-- Mobile Menu -->
    <div class="mobile-nav" id="mobileNav">
        <a href="index.html" class="mobile-nav-link">🏠 Home</a>
        <a href="explore.html" class="mobile-nav-link">🔍 Explore Campaigns</a>
        <a href="transparency.html" class="mobile-nav-link">🔗 Transparency Center</a>
        <a href="testnet.html" class="mobile-nav-link">🧪 Testnet Lab</a>
        <a href="donor-dashboard.html" class="mobile-nav-link">📊 Donor Dashboard</a>
        <a href="ngo-dashboard.html" class="mobile-nav-link">🏢 NGO Dashboard</a>
        <div style="padding: 1.5rem 0;">
            <button class="btn btn-primary btn-lg" style="width:100%;" onclick="openWalletModal()">Connect Wallet</button>
        </div>
    </div>`;

const files = ['explore.html', 'transparency.html', 'testnet.html', 'campaign.html', 'profile.html'];

files.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf-8');
        
        // Regex to replace <nav class="navbar"...</nav> and any existing <!-- Navbar --> comments
        content = content.replace(/<!--\s*Navbar\s*-->\s*<nav class="navbar".*?<\/nav>/gs, navBlock);
        // Also just in case the comment isn't there
        content = content.replace(/<nav class="navbar".*?<\/nav>/gs, navBlock);
        
        fs.writeFileSync(file, content, 'utf-8');
        console.log(`Updated ${file}`);
    }
});
