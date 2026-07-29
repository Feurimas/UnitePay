import fs from 'fs';

const modalHTML = `
    <!-- Modals -->
    <div id="createCampaignModal" class="modal-overlay" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.5); z-index:100; align-items:center; justify-content:center;">
        <div class="modal-content" style="background:white; padding:2rem; border-radius:16px; width:90%; max-width:500px;">
            <h3 style="margin-bottom:1rem;">Create New Campaign</h3>
            <div style="margin-bottom:1rem;">
                <label style="display:block; margin-bottom:0.5rem; font-weight:600;">Campaign Title</label>
                <input type="text" id="campaignTitle" class="form-input" placeholder="e.g. Clean Water Initiative" style="width:100%; padding:0.75rem; border:1px solid #ccc; border-radius:8px;">
            </div>
            <div style="margin-bottom:1rem;">
                <label style="display:block; margin-bottom:0.5rem; font-weight:600;">Goal (USDC)</label>
                <input type="number" id="campaignGoal" class="form-input" placeholder="50000" style="width:100%; padding:0.75rem; border:1px solid #ccc; border-radius:8px;">
            </div>
            <div style="margin-bottom:1.5rem;">
                <label style="display:block; margin-bottom:0.5rem; font-weight:600;">Duration (Days)</label>
                <input type="number" id="campaignDuration" class="form-input" value="30" style="width:100%; padding:0.75rem; border:1px solid #ccc; border-radius:8px;">
            </div>
            <div style="display:flex; gap:1rem; justify-content:flex-end;">
                <button class="btn btn-outline" onclick="closeModal('createCampaignModal')">Cancel</button>
                <button class="btn btn-primary" onclick="submitCampaign()">Create on ARC</button>
            </div>
        </div>
    </div>

    <div id="editProfileModal" class="modal-overlay" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.5); z-index:100; align-items:center; justify-content:center;">
        <div class="modal-content" style="background:white; padding:2rem; border-radius:16px; width:90%; max-width:500px;">
            <h3 style="margin-bottom:1rem;">Edit Profile</h3>
            <div style="margin-bottom:1rem;">
                <label style="display:block; margin-bottom:0.5rem; font-weight:600;">Organization Name</label>
                <input type="text" class="form-input" value="Global Health Corps" style="width:100%; padding:0.75rem; border:1px solid #ccc; border-radius:8px;">
            </div>
            <div style="margin-bottom:1.5rem;">
                <label style="display:block; margin-bottom:0.5rem; font-weight:600;">Description</label>
                <textarea class="form-input" style="width:100%; padding:0.75rem; border:1px solid #ccc; border-radius:8px; min-height:80px;">Providing medical aid globally.</textarea>
            </div>
            <div style="display:flex; gap:1rem; justify-content:flex-end;">
                <button class="btn btn-outline" onclick="closeModal('editProfileModal')">Cancel</button>
                <button class="btn btn-primary" onclick="saveProfile()">Save Changes</button>
            </div>
        </div>
    </div>

    <script>
        function openModal(id) {
            document.getElementById(id).style.display = 'flex';
        }
        function closeModal(id) {
            document.getElementById(id).style.display = 'none';
        }
        
        async function submitCampaign() {
            const title = document.getElementById('campaignTitle').value;
            const goal = document.getElementById('campaignGoal').value;
            const duration = document.getElementById('campaignDuration').value;
            
            if(!title || !goal || !duration) {
                showToast('Please fill all fields', 'warning');
                return;
            }
            
            if(window.UnitePayWeb3 && window.UnitePayWeb3.createCampaign) {
                closeModal('createCampaignModal');
                await window.UnitePayWeb3.createCampaign(title, goal, duration);
            } else {
                showToast('Web3 not initialized. Connect wallet first.', 'error');
            }
        }
        
        function saveProfile() {
            closeModal('editProfileModal');
            showToast('Profile updated successfully!', 'success');
        }
    </script>
`;

let content = fs.readFileSync('ngo-dashboard.html', 'utf8');

// Change button onclicks
content = content.replace(/<button class="btn btn-outline" onclick=".*">Edit Profile<\/button>/, '<button class="btn btn-outline" onclick="openModal(\'editProfileModal\')">Edit Profile</button>');
content = content.replace(/<button class="btn btn-primary" onclick=".*">Create Campaign<\/button>/, '<button class="btn btn-primary" onclick="openModal(\'createCampaignModal\')">Create Campaign</button>');

// Inject modals before </body>
content = content.replace('</body>', modalHTML + '\n</body>');

fs.writeFileSync('ngo-dashboard.html', content, 'utf8');
console.log('Injected modals into ngo-dashboard.html');
