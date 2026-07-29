import fs from 'fs';
import path from 'path';

const filesToUpdate = ['testnet.html', 'ngo-dashboard.html', 'campaign.html', 'donor-dashboard.html', 'explore.html'];

const scriptTags = `
    <!-- Web3 Dependencies -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/ethers/6.7.0/ethers.umd.min.js"></script>
    <script src="js/contracts.js"></script>
    <script src="js/web3.js"></script>
    <script>
        // Initialize Web3 automatically if wallet is already connected
        document.addEventListener('DOMContentLoaded', async () => {
            if (window.ethereum) {
                const accounts = await window.ethereum.request({ method: 'eth_accounts' });
                if (accounts.length > 0) {
                    await window.UnitePayWeb3.initWeb3();
                }
            }
        });
    </script>
`;

filesToUpdate.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        
        // Add scripts before </body> if not already there
        if (!content.includes('js/web3.js')) {
            content = content.replace('</body>', `${scriptTags}\n</body>`);
            fs.writeFileSync(file, content, 'utf8');
            console.log(`Updated ${file} with Web3 scripts`);
        }
    }
});
