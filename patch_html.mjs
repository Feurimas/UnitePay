import fs from 'fs';
import path from 'path';

const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html'));

htmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let modified = false;

    // 1. Add localStorage logic to walletConnect
    if (content.includes('function updateWalletUI()')) {
        // Just inject localstorage load at bottom of scripts
        const autoConnectScript = `
    // ======= Auto-restore wallet connection =======
    document.addEventListener('DOMContentLoaded', () => {
      const savedWallet = localStorage.getItem('unitePay_wallet');
      if (savedWallet) {
        walletConnected = true;
        currentAccount = savedWallet;
        if(typeof updateWalletUI === 'function') updateWalletUI();
      }
    });
        `;
        if (!content.includes('unitePay_wallet')) {
            content = content.replace('// ======= Listen for wallet account changes =======', autoConnectScript + '\n    // ======= Listen for wallet account changes =======');
            modified = true;
        }

        // Also we need to save when connected
        if (content.includes('currentAccount = accounts[0];') && !content.includes("localStorage.setItem('unitePay_wallet'")) {
            content = content.replace(/currentAccount = accounts\[0\];/g, "currentAccount = accounts[0];\n          localStorage.setItem('unitePay_wallet', currentAccount);");
            modified = true;
        }

        // And clear when disconnected
        if (content.includes('currentAccount = null;') && !content.includes("localStorage.removeItem('unitePay_wallet'")) {
            content = content.replace(/currentAccount = null;/g, "currentAccount = null;\n      localStorage.removeItem('unitePay_wallet');");
            modified = true;
        }
    }

    // 2. Fix the buttons in ngo-dashboard and donor-dashboard
    if (file === 'ngo-dashboard.html' || file === 'donor-dashboard.html') {
        // Change <button class="btn..."> without onclick to have an onclick toast
        const btnRegex = /<button class="(btn[^"]*)"(?!.*onclick)[^>]*>(.*?)<\/button>/g;
        let match;
        while ((match = btnRegex.exec(content)) !== null) {
            // Ignore connect wallet buttons which already have onclick or should not be modified
            if (!match[0].includes('onclick')) {
                const newBtn = match[0].replace('>', ` onclick="if(typeof showToast === 'function') showToast('Feature coming soon!', 'info')">`);
                content = content.replace(match[0], newBtn);
                modified = true;
            }
        }
    }

    // 3. Make sure connectWalletBtn disconnect looks nice
    if (file === 'index.html' || file === 'ngo-dashboard.html' || file === 'donor-dashboard.html' || file === 'explore.html' || file === 'transparency.html' || file === 'campaign.html' || file === 'profile.html' || file === 'testnet.html') {
        if (content.includes('btn.onclick = () => disconnectWallet();')) {
             content = content.replace('btn.onclick = () => disconnectWallet();', 'btn.onclick = () => { if(confirm("Disconnect wallet?")) disconnectWallet(); };');
             modified = true;
        }
        if (content.includes('btn.onclick = disconnectWallet;')) {
             content = content.replace('btn.onclick = disconnectWallet;', 'btn.onclick = () => { if(confirm("Disconnect wallet?")) disconnectWallet(); };');
             modified = true;
        }
    }

    if (modified) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Patched ${file}`);
    }
});
