import fs from 'fs';

let content = fs.readFileSync('ngo-dashboard.html', 'utf8');

// Remove injected modals block
const modalsRegex = /<!-- Modals -->[\s\S]*?<\/script>\n(?=<\/body>)/;
if (modalsRegex.test(content)) {
    content = content.replace(modalsRegex, '');
}

// Revert button onclicks
content = content.replace(/<button class="btn btn-outline" onclick="openModal\('editProfileModal'\)">Edit Profile<\/button>/, `<button class="btn btn-outline" onclick="if(typeof showToast === 'function') showToast('Feature coming soon!', 'info')">Edit Profile</button>`);
content = content.replace(/<button class="btn btn-primary" onclick="openModal\('createCampaignModal'\)">Create Campaign<\/button>/, `<button class="btn btn-primary" onclick="if(typeof showToast === 'function') showToast('Feature coming soon!', 'info')">Create Campaign</button>`);

fs.writeFileSync('ngo-dashboard.html', content, 'utf8');
console.log('Reverted modals in ngo-dashboard.html');
