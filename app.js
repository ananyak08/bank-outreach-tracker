// Bank Outreach Tracker Application

const banks = [
    { id: 1, name: "Regions Bank", url: "https://www.regions.com", region: "Southeast", branches: 1200 },
    { id: 2, name: "Truist", url: "https://www.truist.com", region: "Southeast", branches: 2000 },
    { id: 3, name: "Fifth Third Bank", url: "https://www.53.com", region: "Midwest", branches: 1100 },
    { id: 4, name: "KeyBank", url: "https://www.key.com", region: "Midwest/Northeast", branches: 1000 },
    { id: 5, name: "M&T Bank", url: "https://www.mtb.com", region: "Northeast", branches: 700 },
    { id: 6, name: "Huntington Bank", url: "https://www.huntington.com", region: "Midwest", branches: 1000 },
    { id: 7, name: "Citizens", url: "https://www.citizensbank.com", region: "Northeast/Midwest", branches: 1000 },
    { id: 8, name: "Comerica Bank", url: "https://www.comerica.com", region: "Midwest/Southwest", branches: 400 },
    { id: 9, name: "Synovus", url: "https://www.synovus.com", region: "Southeast", branches: 250 },
    { id: 10, name: "SouthState Bank", url: "https://www.southstatebank.com", region: "Southeast", branches: 200 },
    { id: 11, name: "First Horizon Bank", url: "https://www.firsthorizon.com", region: "Southeast", branches: 400 },
    { id: 12, name: "Pinnacle Financial Partners", url: "https://www.pnfp.com", region: "Southeast", branches: 120 },
    { id: 13, name: "Atlantic Union Bank", url: "https://www.atlanticunionbank.com", region: "Southeast", branches: 130 },
    { id: 14, name: "Cadence Bank", url: "https://www.cadencebank.com", region: "Southeast/Southwest", branches: 350 },
    { id: 15, name: "Hancock Whitney", url: "https://www.hancockwhitney.com", region: "Southeast", branches: 200 },
    { id: 16, name: "United Community Bank", url: "https://www.ucbi.com", region: "Southeast", branches: 160 },
    { id: 17, name: "Ameris Bank", url: "https://www.amerisbank.com", region: "Southeast", branches: 160 },
    { id: 18, name: "BankUnited", url: "https://www.bankunited.com", region: "Southeast", branches: 80 },
    { id: 19, name: "Seacoast Bank", url: "https://www.seacoastbank.com", region: "Southeast", branches: 50 },
    { id: 20, name: "ServisFirst Bank", url: "https://www.servisfirstbank.com", region: "Southeast", branches: 25 },
    { id: 21, name: "Renasant Bank", url: "https://www.renasantbank.com", region: "Southeast", branches: 190 },
    { id: 22, name: "Trustmark", url: "https://www.trustmark.com", region: "Southeast", branches: 200 },
    { id: 23, name: "BankPlus", url: "https://www.bankplus.net", region: "Southeast", branches: 70 },
    { id: 24, name: "Simmons Bank", url: "https://www.simmonsbank.com", region: "Southwest/Southeast", branches: 200 },
    { id: 25, name: "Bank OZK", url: "https://www.ozk.com", region: "Southwest/Southeast", branches: 240 },
    { id: 26, name: "Frost Bank", url: "https://www.frostbank.com", region: "Southwest", branches: 150 },
    { id: 27, name: "Prosperity Bank", url: "https://www.prosperitybankusa.com", region: "Southwest", branches: 270 },
    { id: 28, name: "Texas Capital Bank", url: "https://www.texascapitalbank.com", region: "Southwest", branches: 60 },
    { id: 29, name: "Independent Bank (TX)", url: "https://www.ibtx.com", region: "Southwest", branches: 60 },
    { id: 30, name: "IBC Bank", url: "https://www.ibc.com", region: "Southwest", branches: 180 },
    { id: 31, name: "MidFirst Bank", url: "https://www.midfirst.com", region: "Southwest", branches: 120 },
    { id: 32, name: "Arvest Bank", url: "https://www.arvest.com", region: "Southwest", branches: 270 },
    { id: 33, name: "BancFirst", url: "https://www.bancfirst.bank", region: "Southwest", branches: 100 },
    { id: 34, name: "BOK Financial / Bank of Oklahoma", url: "https://www.bankofoklahoma.com", region: "Southwest", branches: 300 },
    { id: 35, name: "Zions Bank", url: "https://www.zionsbank.com", region: "West/Mountain", branches: 100 },
    { id: 36, name: "First Interstate Bank", url: "https://www.firstinterstatebank.com", region: "West/Mountain", branches: 280 },
    { id: 37, name: "Glacier Bank", url: "https://www.glacierbank.com", region: "West/Mountain", branches: 200 },
    { id: 38, name: "Banner Bank", url: "https://www.bannerbank.com", region: "West", branches: 150 },
    { id: 39, name: "WaFd Bank", url: "https://www.wafdbank.com", region: "West", branches: 200 },
    { id: 40, name: "Umpqua Bank", url: "https://www.umpquabank.com", region: "West", branches: 300 },
    { id: 41, name: "Columbia Bank (WA)", url: "https://www.columbiabank.com", region: "West", branches: 150 },
    { id: 42, name: "HomeStreet Bank", url: "https://www.homestreet.com", region: "West", branches: 70 },
    { id: 43, name: "Pacific Premier Bank", url: "https://www.pacificpremierbank.com", region: "West", branches: 60 },
    { id: 44, name: "East West Bank", url: "https://www.eastwestbank.com", region: "West", branches: 130 },
    { id: 45, name: "Cathay Bank", url: "https://www.cathaybank.com", region: "West", branches: 60 },
    { id: 46, name: "City National Bank", url: "https://www.cnb.com", region: "West", branches: 70 },
    { id: 47, name: "Bank of Marin", url: "https://www.bankofmarin.com", region: "West", branches: 20 },
    { id: 48, name: "Tri Counties Bank", url: "https://www.tricountiesbank.com", region: "West", branches: 60 },
    { id: 49, name: "Mechanics Bank", url: "https://www.mechanicsbank.com", region: "West", branches: 50 },
    { id: 50, name: "First Hawaiian Bank", url: "https://www.fhb.com", region: "Pacific", branches: 50 },
    { id: 51, name: "Bank of Hawaii", url: "https://www.boh.com", region: "Pacific", branches: 60 },
    { id: 52, name: "Central Pacific Bank", url: "https://www.centralpacificbank.com", region: "Pacific", branches: 30 },
    { id: 53, name: "WSFS Bank", url: "https://www.wsfsbank.com", region: "Northeast", branches: 110 },
    { id: 54, name: "Fulton Bank", url: "https://www.fultonbank.com", region: "Northeast", branches: 200 },
    { id: 55, name: "Valley Bank", url: "https://www.valley.com", region: "Northeast", branches: 230 },
    { id: 56, name: "Provident Bank (NJ)", url: "https://www.provident.bank", region: "Northeast", branches: 90 },
    { id: 57, name: "OceanFirst Bank", url: "https://www.oceanfirst.com", region: "Northeast", branches: 60 },
    { id: 58, name: "ConnectOne Bank", url: "https://www.connectonebank.com", region: "Northeast", branches: 30 },
    { id: 59, name: "Webster Bank", url: "https://www.websterbank.com", region: "Northeast", branches: 150 },
    { id: 60, name: "Santander Bank (US)", url: "https://www.santanderbank.com", region: "Northeast", branches: 550 },
    { id: 61, name: "Berkshire Bank", url: "https://www.berkshirebank.com", region: "Northeast", branches: 130 },
    { id: 62, name: "Eastern Bank", url: "https://www.easternbank.com", region: "Northeast", branches: 95 },
    { id: 63, name: "Rockland Trust", url: "https://www.rocklandtrust.com", region: "Northeast", branches: 90 },
    { id: 64, name: "Cambridge Savings Bank", url: "https://www.cambridgesavings.com", region: "Northeast", branches: 20 },
    { id: 65, name: "Bangor Savings Bank", url: "https://www.bangorsavingsbank.com", region: "Northeast", branches: 60 },
    { id: 66, name: "Camden National Bank", url: "https://www.camdennational.com", region: "Northeast", branches: 60 },
    { id: 67, name: "Tompkins Community Bank", url: "https://www.tompkinsbank.com", region: "Northeast", branches: 60 },
    { id: 68, name: "NBT Bank", url: "https://www.nbtbank.com", region: "Northeast", branches: 140 },
    { id: 69, name: "Community Bank, N.A.", url: "https://www.communitybankna.com", region: "Northeast/Midwest", branches: 220 },
    { id: 70, name: "Northwest Bank", url: "https://www.northwest.bank", region: "Northeast", branches: 150 },
    { id: 71, name: "Dollar Bank", url: "https://www.dollar.bank", region: "Northeast", branches: 50 },
    { id: 72, name: "Associated Bank", url: "https://www.associatedbank.com", region: "Midwest", branches: 220 },
    { id: 73, name: "Old National Bank", url: "https://www.oldnational.com", region: "Midwest", branches: 170 },
    { id: 74, name: "First Merchants Bank", url: "https://www.firstmerchants.com", region: "Midwest", branches: 120 },
    { id: 75, name: "Wintrust", url: "https://www.wintrust.com", region: "Midwest", branches: 170 },
    { id: 76, name: "UMB Bank", url: "https://www.umb.com", region: "Midwest/Southwest", branches: 170 },
    { id: 77, name: "Commerce Bank", url: "https://www.commercebank.com", region: "Midwest", branches: 200 },
    { id: 78, name: "1st Source Bank", url: "https://www.1stsource.com", region: "Midwest", branches: 80 },
    { id: 79, name: "MidWestOne Bank", url: "https://www.midwestone.bank", region: "Midwest", branches: 60 },
    { id: 80, name: "First Mid Bank & Trust", url: "https://www.firstmid.com", region: "Midwest", branches: 60 },
    { id: 81, name: "Great Southern Bank", url: "https://www.greatsouthernbank.com", region: "Midwest", branches: 100 },
    { id: 82, name: "Park National Bank", url: "https://www.parknationalbank.com", region: "Midwest", branches: 120 },
    { id: 83, name: "WesBanco", url: "https://www.wesbanco.com", region: "Northeast/Midwest", branches: 200 },
    { id: 84, name: "TowneBank", url: "https://www.townebank.com", region: "Southeast", branches: 45 },
    { id: 85, name: "Customers Bank", url: "https://www.customersbank.com", region: "Northeast", branches: 15 },
    { id: 86, name: "New York Community Bank", url: "https://www.mynycb.com", region: "Northeast", branches: 400 },
    { id: 87, name: "Flagstar Bank", url: "https://www.flagstar.com", region: "Midwest/Northeast", branches: 160 },
    { id: 88, name: "Apple Bank", url: "https://www.applebank.com", region: "Northeast", branches: 75 },
    { id: 89, name: "Flushing Bank", url: "https://www.flushingbank.com", region: "Northeast", branches: 15 },
    { id: 90, name: "Brookline Bank", url: "https://www.brooklinebank.com", region: "Northeast", branches: 50 },
    { id: 91, name: "Peapack-Gladstone Bank", url: "https://www.pgbank.com", region: "Northeast", branches: 30 },
    { id: 92, name: "Univest Bank", url: "https://www.univest.net", region: "Northeast", branches: 50 },
    { id: 93, name: "First Commonwealth Bank", url: "https://www.fcbanking.com", region: "Northeast", branches: 140 },
    { id: 94, name: "United Bank (VA/WV/DC/MD)", url: "https://www.bankwithunited.com", region: "Northeast/Southeast", branches: 130 },
    { id: 95, name: "First National Bank of Omaha", url: "https://www.fnbo.com", region: "Midwest/Mountain", branches: 80 },
    { id: 96, name: "Nicolet National Bank", url: "https://www.nicoletbank.com", region: "Midwest", branches: 50 },
    { id: 97, name: "FirstBank (CO)", url: "https://www.efirstbank.com", region: "West/Mountain", branches: 115 },
    { id: 98, name: "Bank of Guam", url: "https://www.bankofguam.com", region: "Pacific", branches: 15 },
    { id: 99, name: "Bank of Hope", url: "https://www.bankofhope.com", region: "West", branches: 60 },
    { id: 100, name: "First Foundation Bank", url: "https://www.firstfoundationinc.com", region: "West", branches: 20 }
];

// Load saved data from localStorage
let bankData = JSON.parse(localStorage.getItem('bankOutreachData')) || {};

// Initialize bank data if not exists
banks.forEach(bank => {
    if (!bankData[bank.id]) {
        bankData[bank.id] = {
            sequences: {
                1: { completed: false, date: null },
                2: { completed: false, date: null },
                3: { completed: false, date: null },
                4: { completed: false, date: null }
            },
            notes: '',
            contactName: '',
            contactEmail: '',
            contactTitle: ''
        };
    }
});

// Save data
function saveData() {
    localStorage.setItem('bankOutreachData', JSON.stringify(bankData));
    updateStats();
}

// Update statistics
function updateStats() {
    let notContacted = 0;
    let inProgress = 0;
    let completed = 0;

    banks.forEach(bank => {
        const data = bankData[bank.id];
        const completedCount = Object.values(data.sequences).filter(s => s.completed).length;
        
        if (completedCount === 0) notContacted++;
        else if (completedCount === 4) completed++;
        else inProgress++;
    });

    document.getElementById('total-banks').textContent = banks.length;
    document.getElementById('not-contacted').textContent = notContacted;
    document.getElementById('in-progress').textContent = inProgress;
    document.getElementById('completed').textContent = completed;
}

// Calculate time since email
function getTimeSince(date) {
    if (!date) return '';
    
    const now = new Date();
    const then = new Date(date);
    const diffMs = now - then;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
}

// Get bank status
function getBankStatus(bankId) {
    const data = bankData[bankId];
    const completedSequences = Object.values(data.sequences).filter(s => s.completed);
    
    if (completedSequences.length === 0) return 'not-contacted';
    if (completedSequences.length === 4) return 'completed';
    return `sequence-${completedSequences.length}`;
}

// Render banks
function renderBanks(filteredBanks = banks) {
    const bankList = document.getElementById('bank-list');
    
    if (filteredBanks.length === 0) {
        bankList.innerHTML = `
            <div class="no-results">
                <h3>No banks found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }
    
    bankList.innerHTML = filteredBanks.map(bank => {
        const data = bankData[bank.id];
        const status = getBankStatus(bank.id);
        const statusLabels = {
            'not-contacted': 'Not Contacted',
            'sequence-1': 'Sequence 1',
            'sequence-2': 'Sequence 2',
            'sequence-3': 'Sequence 3',
            'sequence-4': 'Sequence 4',
            'completed': 'Completed'
        };
        
        return `
            <div class="bank-card" data-id="${bank.id}">
                <div class="bank-header" onclick="toggleBankDetails(${bank.id})">
                    <div class="bank-info">
                        <h2>${bank.name}</h2>
                        <a href="${bank.url}" target="_blank">${bank.url}</a>
                        <p style="margin-top: 8px; color: #6c757d; font-size: 14px;">
                            ${bank.region} • ${bank.branches} branches
                        </p>
                    </div>
                    <div class="bank-status">
                        <span class="status-badge ${status}">${statusLabels[status]}</span>
                    </div>
                </div>
                
                <div class="bank-details" id="details-${bank.id}">
                    <div class="contact-info">
                        <strong>Contact Information</strong>
                        <p>
                            <input type="text" placeholder="Contact Name" 
                                   value="${data.contactName || ''}" 
                                   onchange="updateContact(${bank.id}, 'contactName', this.value)"
                                   style="width: 100%; padding: 8px; border: 1px solid #dee2e6; border-radius: 4px; margin-top: 5px;">
                        </p>
                        <p>
                            <input type="text" placeholder="Contact Title" 
                                   value="${data.contactTitle || ''}" 
                                   onchange="updateContact(${bank.id}, 'contactTitle', this.value)"
                                   style="width: 100%; padding: 8px; border: 1px solid #dee2e6; border-radius: 4px; margin-top: 5px;">
                        </p>
                        <p>
                            <input type="email" placeholder="Contact Email" 
                                   value="${data.contactEmail || ''}" 
                                   onchange="updateContact(${bank.id}, 'contactEmail', this.value)"
                                   style="width: 100%; padding: 8px; border: 1px solid #dee2e6; border-radius: 4px; margin-top: 5px;">
                        </p>
                    </div>
                    
                    <div class="detail-section">
                        <h4>Email Sequence Tracker</h4>
                        <div class="sequence-tracker">
                            ${[1, 2, 3, 4].map(seq => `
                                <div class="sequence-box ${data.sequences[seq].completed ? 'completed' : ''}">
                                    <label>
                                        <input type="checkbox" 
                                               ${data.sequences[seq].completed ? 'checked' : ''}
                                               onchange="toggleSequence(${bank.id}, ${seq})">
                                        <span class="sequence-title">Email ${seq}</span>
                                        ${data.sequences[seq].date ? `
                                            <span class="sequence-date">${new Date(data.sequences[seq].date).toLocaleDateString()}</span>
                                            <span class="time-since">${getTimeSince(data.sequences[seq].date)}</span>
                                        ` : ''}
                                    </label>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="detail-section">
                        <h4>Notes</h4>
                        <textarea placeholder="Add notes about this bank, their response, next steps, etc." 
                                  onchange="updateNotes(${bank.id}, this.value)"
                                  style="width: 100%; min-height: 100px; padding: 10px; border: 1px solid #dee2e6; border-radius: 4px; resize: vertical;">${data.notes || ''}</textarea>
                    </div>
                    
                    <div class="action-buttons">
                        <button class="btn btn-primary" onclick="copyEmailTemplate(${bank.id})">📋 Copy Email Template</button>
                        <button class="btn btn-secondary" onclick="window.open('${bank.url}', '_blank')">🌐 Visit Website</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Toggle bank details
function toggleBankDetails(bankId) {
    const details = document.getElementById(`details-${bankId}`);
    const card = details.closest('.bank-card');
    
    if (details.classList.contains('show')) {
        details.classList.remove('show');
        card.classList.remove('expanded');
    } else {
        details.classList.add('show');
        card.classList.add('expanded');
    }
}

// Toggle sequence completion
function toggleSequence(bankId, sequenceNum) {
    const data = bankData[bankId];
    data.sequences[sequenceNum].completed = !data.sequences[sequenceNum].completed;
    
    if (data.sequences[sequenceNum].completed) {
        data.sequences[sequenceNum].date = new Date().toISOString();
    } else {
        data.sequences[sequenceNum].date = null;
    }
    
    saveData();
    renderBanks(getFilteredBanks());
}

// Update contact info
function updateContact(bankId, field, value) {
    bankData[bankId][field] = value;
    saveData();
}

// Update notes
function updateNotes(bankId, value) {
    bankData[bankId].notes = value;
    saveData();
}

// Copy email template
function copyEmailTemplate(bankId) {
    const bank = banks.find(b => b.id === bankId);
    const data = bankData[bankId];
    
    const template = `Subject: A way for ${bank.name} to reach the next generation in ${bank.region}

Hi ${data.contactName || '[First Name]'},

There are roughly [X number] middle school students in ${bank.region} right now, and almost none of them are learning about money from their local bank.

The national banks are trying to change that for their customers. ${bank.name} could do it for yours.

Chase, Bank of America, and Capital One are teaching middle schoolers about money. Kids who start banking young are 30% more likely to stay customers for life, and 6 out of 10 parents say they would pick a bank that offers this for their kids.

These banks are locking in the next generation early, and most community banks have not had a way to do the same.

With ${bank.branches} locations and years in ${bank.region}, even reaching a small percentage of those families could mean significant new long-term customer relationships for ${bank.name}.

There is a financial literacy program for middle schoolers built to make that happen. It already has 100 students using it, and it does not require building anything new.

Would you be open to a 15-minute call to see if this could be a fit?

Warm regards,
Ananya Kakarlapudi`;
    
    navigator.clipboard.writeText(template).then(() => {
        alert('Email template copied to clipboard!');
    });
}

// Filter banks
function getFilteredBanks() {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const statusFilter = document.getElementById('status-filter').value;
    const regionFilter = document.getElementById('region-filter').value;
    
    return banks.filter(bank => {
        const matchesSearch = bank.name.toLowerCase().includes(searchTerm) || 
                            bank.region.toLowerCase().includes(searchTerm);
        const matchesStatus = statusFilter === 'all' || getBankStatus(bank.id) === statusFilter;
        const matchesRegion = regionFilter === 'all' || bank.region === regionFilter;
        
        return matchesSearch && matchesStatus && matchesRegion;
    });
}

// Export data
function exportData() {
    const dataStr = JSON.stringify(bankData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bank-outreach-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
}

// Import data
function importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = e => {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = event => {
            try {
                const imported = JSON.parse(event.target.result);
                bankData = imported;
                saveData();
                renderBanks();
                alert('Data imported successfully!');
            } catch (error) {
                alert('Error importing data. Please check the file format.');
            }
        };
        
        reader.readAsText(file);
    };
    
    input.click();
}

// Save backup
function saveBackup() {
    saveData();
    alert('Backup saved successfully to browser storage!');
}

// Populate region filter
function populateRegionFilter() {
    const regions = [...new Set(banks.map(b => b.region))].sort();
    const select = document.getElementById('region-filter');
    
    regions.forEach(region => {
        const option = document.createElement('option');
        option.value = region;
        option.textContent = region;
        select.appendChild(option);
    });
}

// Event listeners
document.getElementById('search').addEventListener('input', () => {
    renderBanks(getFilteredBanks());
});

document.getElementById('status-filter').addEventListener('change', () => {
    renderBanks(getFilteredBanks());
});

document.getElementById('region-filter').addEventListener('change', () => {
    renderBanks(getFilteredBanks());
});

// Initialize
populateRegionFilter();
renderBanks();
updateStats();
