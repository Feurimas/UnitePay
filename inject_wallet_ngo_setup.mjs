import fs from 'fs';

let content = fs.readFileSync('ngo-setup.html', 'utf8');

const standardScripts = `
        let walletConnected = false;
        let currentAccount = null;

        function updateWalletUI() {
            const btn = document.getElementById('connectWalletBtn');
            if (btn && walletConnected && currentAccount) {
                const short = currentAccount.slice(0, 6) + '...' + currentAccount.slice(-4);
                btn.innerHTML = \`<span style="width:6px;height:6px;background:#10B981;display:inline-block;border-radius:50%;margin-right:8px;"></span> \${short}\`;
                btn.style.background = '#0f172a';
                btn.onclick = () => { if(confirm("Disconnect wallet?")) disconnectWallet(); };
            }
        }

        function disconnectWallet() {
            walletConnected = false;
            currentAccount = null;
            localStorage.removeItem('unitePay_wallet');
            const btn = document.getElementById('connectWalletBtn');
            if (btn) {
                btn.innerHTML = \`Connect Wallet\`;
                btn.style.background = '';
                btn.onclick = connectWalletAction;
            }
        }

        async function connectWalletAction() {
            if(window.UnitePayWeb3) {
                const success = await window.UnitePayWeb3.initWeb3();
                if(success) {
                    const provider = new ethers.BrowserProvider(window.ethereum);
                    const signer = await provider.getSigner();
                    currentAccount = await signer.getAddress();
                    walletConnected = true;
                    localStorage.setItem('unitePay_wallet', currentAccount);
                    updateWalletUI();
                }
            }
        }

        document.addEventListener('DOMContentLoaded', () => {
            const savedWallet = localStorage.getItem('unitePay_wallet');
            if (savedWallet) {
                walletConnected = true;
                currentAccount = savedWallet;
                updateWalletUI();
                if(window.UnitePayWeb3) window.UnitePayWeb3.initWeb3();
            } else {
                const btn = document.getElementById('connectWalletBtn');
                if(btn) btn.onclick = connectWalletAction;
            }
        });

        function toggleMobileMenu() {
            const btn = document.getElementById('mobileMenuBtn');
            const nav = document.getElementById('mobileNav');
            if(btn) btn.classList.toggle('active');
            if(nav) nav.classList.toggle('active');
        }
`;

if (!content.includes('let walletConnected = false;')) {
    // Inject scripts right after the tab switching logic
    content = content.replace('// Tab switching logic', standardScripts + '\n        // Tab switching logic');
    fs.writeFileSync('ngo-setup.html', content, 'utf8');
    console.log('Injected standard scripts to ngo-setup.html');
}
