import fs from 'fs';

let content = fs.readFileSync('explore.html', 'utf8');

const dynamicLoadScript = `
    <!-- Dynamic Campaign Loader -->
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const campaigns = JSON.parse(localStorage.getItem('unitePay_campaigns') || '[]');
            const grid = document.getElementById('campaignGrid');
            
            if (campaigns.length > 0 && grid) {
                // Reverse to show newest first
                campaigns.reverse().forEach(camp => {
                    const card = document.createElement('div');
                    card.className = 'campaign-card';
                    card.innerHTML = \`
                        <div class="card-image-wrap">
                            <img src="\${camp.image}" alt="\${camp.title}" class="card-image" onerror="this.src='https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=800&q=80'">
                            <div class="category-badge">NEW</div>
                        </div>
                        <div class="card-content">
                            <div class="org-info">
                                <div class="org-avatar" style="background:#2962FF"></div>
                                <span class="org-name">\${camp.org}</span>
                            </div>
                            <h3 class="campaign-title">\${camp.title}</h3>
                            <p class="campaign-desc" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">\${camp.desc}</p>
                            
                            <div class="progress-section">
                                <div class="progress-bar-bg">
                                    <div class="progress-bar-fill" style="width: \${camp.progress}%"></div>
                                </div>
                                <div class="progress-stats">
                                    <span class="raised">\${camp.raised} <span class="goal">raised of \${camp.goal}</span></span>
                                    <span class="percentage">\${camp.progress}%</span>
                                </div>
                            </div>

                            <div class="card-meta">
                                <span>\${camp.donors} donors</span>
                                <span>\${camp.daysLeft} days left</span>
                            </div>
                        </div>
                    \`;
                    grid.insertBefore(card, grid.firstChild);
                });
            }
        });
    </script>
`;

if (!content.includes('Dynamic Campaign Loader')) {
    content = content.replace('</body>', dynamicLoadScript + '\n</body>');
    fs.writeFileSync('explore.html', content, 'utf8');
    console.log('Injected dynamic campaign loader into explore.html');
}
