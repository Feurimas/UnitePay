import fs from 'fs';

let content = fs.readFileSync('ngo-dashboard.html', 'utf8');

// 1. Update button handlers
content = content.replace(
    /onclick="openModal\('editProfileModal'\)"/g,
    `onclick="window.location.href='ngo-setup.html?tab=profile'"`
);
content = content.replace(
    /onclick="openModal\('createCampaignModal'\)"/g,
    `onclick="window.location.href='ngo-setup.html?tab=campaign'"`
);

// 2. Remove the modal blocks themselves
const createModalRegex = /<!-- Create Campaign Modal -->[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/;
const editModalRegex = /<!-- Edit Profile Modal -->[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/;

// There are duplicates of these modals because they were injected multiple times previously
while (content.match(createModalRegex)) {
    content = content.replace(createModalRegex, '');
}
while (content.match(editModalRegex)) {
    content = content.replace(editModalRegex, '');
}

fs.writeFileSync('ngo-dashboard.html', content, 'utf8');
console.log('Cleaned up ngo-dashboard.html');
