import fs from 'fs';

// 1. Remove campaigns.html from all files
const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html'));
htmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Remove desktop link
    content = content.replace(/<a href="campaigns\.html">.*?<\/a>\s*/g, '');
    
    // Remove mobile link
    content = content.replace(/<a href="campaigns\.html".*?<\/a>\s*/g, '');
    
    // Write back
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Removed campaigns link from ${file}`);
});

// 2. Add responsive media query to transparency.html
let transContent = fs.readFileSync('transparency.html', 'utf8');
const mediaQuery = `
        @media (max-width: 768px) {
            .feed-item {
                grid-template-columns: 1fr 1fr;
                gap: 8px;
            }
            .feed-item > span:nth-child(1) { grid-column: 1 / -1; }
            .feed-item > span:nth-child(3) { grid-column: 1 / -1; }
            .feed-item > span:nth-child(5) { grid-column: 1 / -1; }
            .search-input {
                width: 100%;
            }
            .section-header {
                flex-direction: column;
                align-items: flex-start;
                gap: 12px;
            }
        }
</style>
`;
if (!transContent.includes('@media (max-width: 768px)')) {
    transContent = transContent.replace('</style>', mediaQuery);
    fs.writeFileSync('transparency.html', transContent, 'utf8');
    console.log('Injected media queries into transparency.html');
}
