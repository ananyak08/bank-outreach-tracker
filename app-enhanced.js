// Enhanced Bank Outreach Tracker - Full Automation System

// Follow-up timing (in days)
const FOLLOW_UP_TIMING = {
    1: 5,  // Email 1 → Email 2: 5 days
    2: 7,  // Email 2 → Email 3: 7 days
    3: 7   // Email 3 → Email 4: 7 days
};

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
    { id: 98, name: "Enterprise Bank", url: "https://www.enterprisebanking.com", region: "Northeast", branches: 30 },
    { id: 99, name: "PeoplesBank", url: "https://www.bankatpeoples.com", region: "Northeast", branches: 50 },
    { id: 100, name: "Berkshire Hills Bancorp", url: "https://www.berkshirebank.com", region: "Northeast", branches: 130 }
];

// Initialize localStorage if empty
let bankData = JSON.parse(localStorage.getItem('bankData')) || {};
banks.forEach(bank => {
    if (!bankData[bank.id]) {
        bankData[bank.id] = {
            sequences: {
                1: { completed: false, date: null },
                2: { completed: false, date: null },
                3: { completed: false, date: null },
                4: { completed: false, date: null }
            },
            contactName: '',
            contactEmail: '',
            notes: '',
            lastContact: null
        };
    }
});
localStorage.setItem('bankData', JSON.stringify(bankData));

// Current view
let currentView = 'all';

document.addEventListener('DOMContentLoaded', () => {
    loadView(currentView);
    updateStats();
});

function loadView(view) {
    currentView = view;
    
    // Update tab styling
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[onclick="loadView('${view}')"]`).classList.add('active');
    
    // Render appropriate view
    if (view === 'todo') {
        renderToDoView();
    } else {
        renderBanks();
    }
}

function renderToDoView() {
    const container = document.getElementById('banks-container');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const dueToday = [];
    const overdue = [];
    
    banks.forEach(bank => {
        const data = bankData[bank.id];
        const nextAction = getNextAction(bank.id);
        
        if (nextAction) {
            const dueDate = new Date(nextAction.dueDate);
            dueDate.setHours(0, 0, 0, 0);
            
            if (dueDate < today) {
                overdue.push({ bank, nextAction });
            } else if (dueDate.getTime() === today.getTime()) {
                dueToday.push({ bank, nextAction });
            }
        }
    });
    
    let html = '<div class="todo-container">';
    
    // Overdue section
    if (overdue.length > 0) {
        html += `
            <div class="todo-section overdue-section">
                <h2>⚠️ Overdue (${overdue.length})</h2>
                <div class="todo-list">
                    ${overdue.map(item => renderToDoItem(item.bank, item.nextAction, true)).join('')}
                </div>
            </div>
        `;
    }
    
    // Due today section
    if (dueToday.length > 0) {
        html += `
            <div class="todo-section today-section">
                <h2>📅 Due Today (${dueToday.length})</h2>
                <div class="todo-list">
                    ${dueToday.map(item => renderToDoItem(item.bank, item.nextAction, false)).join('')}
                </div>
            </div>
        `;
    }
    
    // Empty state
    if (overdue.length === 0 && dueToday.length === 0) {
        html += `
            <div class="empty-state">
                <h2>✅ All caught up!</h2>
                <p>No emails due today or overdue. Check back tomorrow or start new outreach.</p>
            </div>
        `;
    }
    
    html += '</div>';
    container.innerHTML = html;
}

function renderToDoItem(bank, nextAction, isOverdue) {
    const research = bankResearch[bank.id] || {};
    const data = bankData[bank.id];
    
    return `
        <div class="todo-item ${isOverdue ? 'overdue' : ''}">
            <div class="todo-item-header">
                <h3>${bank.name}</h3>
                <span class="todo-badge ${isOverdue ? 'overdue-badge' : 'today-badge'}">
                    ${isOverdue ? `OVERDUE ${nextAction.daysOverdue} days` : 'DUE TODAY'}
                </span>
            </div>
            <div class="todo-item-body">
                <div class="todo-info">
                    <p><strong>Next Action:</strong> ${nextAction.actionText}</p>
                    <p><strong>Last Contact:</strong> ${nextAction.lastContactText}</p>
                    ${research.contacts ? `
                        <p><strong>Email:</strong> <a href="mailto:${research.contacts.primary}">${research.contacts.primary}</a></p>
                    ` : ''}
                </div>
                <div class="todo-actions">
                    <button class="btn btn-primary" onclick="copyEmailTemplate(${bank.id})">
                        📧 Copy Template
                    </button>
                    <button class="btn btn-secondary" onclick="toggleBankDetails(${bank.id}); loadView('all')">
                        View Full Details
                    </button>
                    <button class="btn btn-success" onclick="markSequenceSent(${bank.id}, ${nextAction.sequence})">
                        ✅ Mark as Sent
                    </button>
                </div>
            </div>
        </div>
    `;
}

function getNextAction(bankId) {
    const data = bankData[bankId];
    
    // Find the last completed sequence
    let lastSeq = 0;
    let lastDate = null;
    
    for (let i = 1; i <= 4; i++) {
        if (data.sequences[i].completed) {
            lastSeq = i;
            lastDate = data.sequences[i].date;
        } else {
            break;
        }
    }
    
    // If all sequences done, no action needed
    if (lastSeq === 4) return null;
    
    // Determine next sequence
    const nextSeq = lastSeq + 1;
    
    // Calculate due date
    let dueDate;
    if (lastSeq === 0) {
        // No emails sent yet - should send first email
        return null; // Don't show in to-do until they start
    } else {
        const daysSinceLastEmail = FOLLOW_UP_TIMING[lastSeq];
        dueDate = new Date(lastDate);
        dueDate.setDate(dueDate.getDate() + daysSinceLastEmail);
    }
    
    // Calculate days difference
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);
    
    const daysDiff = Math.floor((dueDate - today) / (1000 * 60 * 60 * 24));
    const daysOverdue = daysDiff < 0 ? Math.abs(daysDiff) : 0;
    
    // Format last contact date
    const lastContactDate = new Date(lastDate);
    const daysAgo = Math.floor((today - lastContactDate) / (1000 * 60 * 60 * 24));
    
    return {
        sequence: nextSeq,
        dueDate: dueDate,
        daysUntilDue: daysDiff >= 0 ? daysDiff : 0,
        daysOverdue: daysOverdue,
        actionText: `Send Email ${nextSeq}`,
        lastContactText: `Email ${lastSeq} sent ${daysAgo} days ago`
    };
}

function markSequenceSent(bankId, sequence) {
    const data = bankData[bankId];
    data.sequences[sequence].completed = true;
    data.sequences[sequence].date = new Date().toISOString();
    data.lastContact = new Date().toISOString();
    
    localStorage.setItem('bankData', JSON.stringify(bankData));
    
    // Reload current view
    if (currentView === 'todo') {
        renderToDoView();
    } else {
        renderBanks();
    }
    updateStats();
    
    alert(`Email ${sequence} marked as sent for ${banks.find(b => b.id === bankId).name}!`);
}

function updateStats() {
    const stats = {
        total: banks.length,
        deepResearch: 0,
        notContacted: 0,
        seq1: 0,
        seq2: 0,
        seq3: 0,
        seq4: 0,
        todoCount: 0,
        overdueCount: 0
    };
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    banks.forEach(bank => {
        const data = bankData[bank.id];
        const research = bankResearch[bank.id];
        
        // Count deep research
        if (research && research.idealContact) {
            stats.deepResearch++;
        }
        
        // Count by sequence status
        let lastCompleted = 0;
        for (let i = 1; i <= 4; i++) {
            if (data.sequences[i].completed) {
                lastCompleted = i;
            }
        }
        
        if (lastCompleted === 0) stats.notContacted++;
        else if (lastCompleted === 1) stats.seq1++;
        else if (lastCompleted === 2) stats.seq2++;
        else if (lastCompleted === 3) stats.seq3++;
        else if (lastCompleted === 4) stats.seq4++;
        
        // Count to-dos
        const nextAction = getNextAction(bank.id);
        if (nextAction) {
            const dueDate = new Date(nextAction.dueDate);
            dueDate.setHours(0, 0, 0, 0);
            
            if (dueDate <= today) {
                stats.todoCount++;
                if (dueDate < today) {
                    stats.overdueCount++;
                }
            }
        }
    });
    
    document.getElementById('total-banks').textContent = stats.total;
    document.getElementById('deep-research').textContent = stats.deepResearch;
    document.getElementById('not-contacted').textContent = stats.notContacted;
    document.getElementById('seq1-sent').textContent = stats.seq1;
    document.getElementById('seq2-sent').textContent = stats.seq2;
    document.getElementById('seq3-sent').textContent = stats.seq3;
    document.getElementById('seq4-sent').textContent = stats.seq4;
    document.getElementById('todo-count').textContent = stats.todoCount;
    document.getElementById('overdue-count').textContent = stats.overdueCount;
}

function renderBanks() {
    const container = document.getElementById('banks-container');
    
    let filtered = banks;
    
    // Filter by current view
    if (currentView === 'seq1') {
        filtered = banks.filter(b => {
            const lastSeq = getLastCompletedSequence(b.id);
            return lastSeq === 1;
        });
    } else if (currentView === 'seq2') {
        filtered = banks.filter(b => {
            const lastSeq = getLastCompletedSequence(b.id);
            return lastSeq === 2;
        });
    } else if (currentView === 'seq3') {
        filtered = banks.filter(b => {
            const lastSeq = getLastCompletedSequence(b.id);
            return lastSeq === 3;
        });
    } else if (currentView === 'seq4') {
        filtered = banks.filter(b => {
            const lastSeq = getLastCompletedSequence(b.id);
            return lastSeq === 4;
        });
    } else if (currentView === 'not-contacted') {
        filtered = banks.filter(b => {
            const lastSeq = getLastCompletedSequence(b.id);
            return lastSeq === 0;
        });
    }
    
    container.innerHTML = filtered.map(bank => renderBankCard(bank)).join('');
}

function getLastCompletedSequence(bankId) {
    const data = bankData[bankId];
    let lastSeq = 0;
    for (let i = 1; i <= 4; i++) {
        if (data.sequences[i].completed) {
            lastSeq = i;
        } else {
            break;
        }
    }
    return lastSeq;
}

function renderBankCard(bank) {
    const data = bankData[bank.id];
    const research = bankResearch[bank.id] || {};
    const lastSeq = getLastCompletedSequence(bank.id);
    const nextAction = getNextAction(bank.id);
    
    const hasDeepResearch = research.idealContact != null;
    
    // Calculate status display
    let statusDisplay = '';
    if (lastSeq === 0) {
        statusDisplay = '<span class="status-badge not-contacted">NOT CONTACTED</span>';
    } else if (lastSeq === 4) {
        statusDisplay = '<span class="status-badge completed">COMPLETED (4/4)</span>';
    } else {
        statusDisplay = `<span class="status-badge in-progress">IN PROGRESS (${lastSeq}/4)</span>`;
    }
    
    // Calculate timing display
    let timingDisplay = '';
    if (lastSeq > 0 && lastSeq < 4) {
        const lastDate = new Date(data.sequences[lastSeq].date);
        const today = new Date();
        const daysAgo = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
        
        if (nextAction) {
            const dueDate = new Date(nextAction.dueDate);
            const daysDiff = Math.floor((dueDate - today) / (1000 * 60 * 60 * 24));
            
            if (daysDiff < 0) {
                timingDisplay = `
                    <div class="timing-display overdue">
                        <span class="timing-last">Last email: ${daysAgo} days ago</span>
                        <span class="timing-next overdue-text">⚠️ OVERDUE by ${Math.abs(daysDiff)} days</span>
                    </div>
                `;
            } else if (daysDiff === 0) {
                timingDisplay = `
                    <div class="timing-display due-today">
                        <span class="timing-last">Last email: ${daysAgo} days ago</span>
                        <span class="timing-next today-text">📅 SEND TODAY</span>
                    </div>
                `;
            } else {
                timingDisplay = `
                    <div class="timing-display upcoming">
                        <span class="timing-last">Last email: ${daysAgo} days ago</span>
                        <span class="timing-next">Send in ${daysDiff} days</span>
                    </div>
                `;
            }
        }
    }
    
    return `
        <div class="bank-card ${hasDeepResearch ? 'has-deep-research' : ''}" data-id="${bank.id}">
            <div class="bank-header" onclick="toggleBankDetails(${bank.id})">
                <div class="bank-info">
                    <h2>
                        ${bank.name}
                        <span class="research-badge ${hasDeepResearch ? 'deep' : 'starter'}">${hasDeepResearch ? 'DEEP RESEARCH' : 'STARTER'}</span>
                    </h2>
                    <a href="${bank.url}" target="_blank" onclick="event.stopPropagation()">${bank.url}</a>
                    <p style="margin-top: 8px; color: #6c757d; font-size: 14px;">
                        ${bank.region} • ${bank.branches} branches
                    </p>
                    ${timingDisplay}
                </div>
                <div class="bank-status">
                    ${statusDisplay}
                </div>
            </div>
            
            <div class="bank-details" id="details-${bank.id}">
                ${hasDeepResearch ? renderDeepResearch(bank.id, research) : renderStarterResearch(bank.id)}
                ${renderSequenceTracker(bank.id, data)}
                ${renderNotes(bank.id, data)}
                ${renderActionButtons(bank)}
            </div>
        </div>
    `;
}

function renderDeepResearch(bankId, research) {
    return `
        <div class="alert info">
            <strong>✅ DEEP RESEARCH AVAILABLE</strong> - This bank has comprehensive intel ready to use!
        </div>
        
        ${research.contacts ? `
        <div class="detail-section">
            <h4>📧 Contact Information - READY TO EMAIL</h4>
            <div class="info-grid">
                <div class="info-card">
                    <h5>Primary Contact</h5>
                    <p><strong><a href="mailto:${research.contacts.primary}">${research.contacts.primary}</a></strong></p>
                    <button class="btn-action" onclick="navigator.clipboard.writeText('${research.contacts.primary}'); alert('Copied!')">Copy Email</button>
                </div>
                <div class="info-card">
                    <h5>Backup Contact</h5>
                    <p><a href="mailto:${research.contacts.backup}">${research.contacts.backup}</a></p>
                    <button class="btn-action" onclick="navigator.clipboard.writeText('${research.contacts.backup}'); alert('Copied!')">Copy Email</button>
                </div>
                <div class="info-card">
                    <h5>Department</h5>
                    <p><strong>${research.contacts.department}</strong></p>
                    <p style="font-size: 12px; color: #6c757d;">${research.contacts.location}</p>
                </div>
            </div>
        </div>
        ` : ''}
        
        ${research.idealContact ? `
        <div class="detail-section">
            <h4>🎯 Ideal Contact</h4>
            <div class="info-grid">
                <div class="info-card">
                    <h5>Title</h5>
                    <p><strong>${research.idealContact.title}</strong></p>
                    <p style="font-size: 12px; color: #6c757d;">Alt: ${research.idealContact.alternateTitle}</p>
                </div>
                <div class="info-card">
                    <h5>Level & Reasoning</h5>
                    <p>${research.idealContact.level}</p>
                </div>
                <div class="info-card">
                    <h5>Email Format</h5>
                    <p><strong>${research.idealContact.emailFormat}</strong></p>
                    ${research.idealContact.emailNote ? `<p style="font-size: 12px; color: #e65100;"><strong>Note:</strong> ${research.idealContact.emailNote}</p>` : ''}
                </div>
                <div class="info-card">
                    <h5>LinkedIn Search</h5>
                    <p style="font-size: 12px; font-family: monospace;">${research.idealContact.linkedInSearch}</p>
                </div>
            </div>
        </div>
        ` : ''}
        
        ${research.demographics ? `
        <div class="detail-section">
            <h4>📊 Demographics & Opportunity</h4>
            <div class="info-grid">
                <div class="info-card">
                    <h5>Middle School Students</h5>
                    <p><strong>${research.demographics.students}</strong></p>
                </div>
                <div class="info-card">
                    <h5>Potential Families (6%)</h5>
                    <p><strong>${research.demographics.potential}</strong></p>
                </div>
                <div class="info-card">
                    <h5>Conservative Est (1%)</h5>
                    <p><strong>${research.demographics.conservative}</strong></p>
                </div>
                <div class="info-card">
                    <h5>Calculation</h5>
                    <p style="font-size: 12px;">${research.demographics.calculation}</p>
                </div>
            </div>
        </div>
        ` : ''}
        
        ${research.initiatives && research.initiatives.primary ? `
        <div class="detail-section">
            <h4>🎯 Key Initiatives</h4>
            <div class="initiative-card">
                <h6>${research.initiatives.primary.title}</h6>
                <p>${research.initiatives.primary.description}</p>
                <p style="margin-top: 8px;"><strong>Hook:</strong> ${research.initiatives.primary.hook}</p>
                ${research.initiatives.primary.link ? `<p style="margin-top: 5px; font-size: 12px;"><a href="https://${research.initiatives.primary.link}" target="_blank">${research.initiatives.primary.link}</a></p>` : ''}
            </div>
            ${research.initiatives.secondary ? `
                <div class="initiative-card" style="margin-top: 10px;">
                    <h6>${research.initiatives.secondary.title}</h6>
                    <p>${research.initiatives.secondary.description}</p>
                    <p style="margin-top: 8px;"><strong>Hook:</strong> ${research.initiatives.secondary.hook}</p>
                </div>
            ` : ''}
        </div>
        ` : ''}
        
        ${research.talkingPoints ? `
        <div class="detail-section">
            <h4>💬 Talking Points</h4>
            <ul class="talking-points">
                ${research.talkingPoints.map(point => `<li>${point}</li>`).join('')}
            </ul>
        </div>
        ` : ''}
        
        ${research.template ? `
        <div class="detail-section">
            <h4>📧 Template Recommendation</h4>
            <div class="template-rec">
                <h5>${research.template.recommended}</h5>
                <p><strong>Why:</strong> ${research.template.reasoning}</p>
                <p style="margin-top: 10px;"><strong>Subject:</strong> ${research.template.subjectLine}</p>
                <p style="margin-top: 10px;"><strong>Customization Points:</strong></p>
                <ul>
                    ${research.template.customPoints.map(point => `<li>${point}</li>`).join('')}
                </ul>
            </div>
        </div>
        ` : ''}
        
        ${research.researchStatus ? `
        <div class="alert">
            <strong>Research Status:</strong> ${research.researchStatus}
        </div>
        ` : ''}
    `;
}

function renderStarterResearch(bankId) {
    const research = bankResearch[bankId] || {};
    return `
        <div class="alert">
            <strong>ℹ️ STARTER RESEARCH</strong> - Basic intel available. Full research coming soon. See <code>all-banks-starter-research.md</code> for quick reference.
        </div>
        
        ${research.contacts ? `
        <div class="detail-section">
            <h4>📧 Contact Information - READY TO EMAIL</h4>
            <div class="info-grid">
                <div class="info-card">
                    <h5>Primary Contact</h5>
                    <p><strong><a href="mailto:${research.contacts.primary}">${research.contacts.primary}</a></strong></p>
                    <button class="btn-action" onclick="navigator.clipboard.writeText('${research.contacts.primary}'); alert('Copied!')">Copy Email</button>
                </div>
                <div class="info-card">
                    <h5>Backup Contact</h5>
                    <p><a href="mailto:${research.contacts.backup}">${research.contacts.backup}</a></p>
                    <button class="btn-action" onclick="navigator.clipboard.writeText('${research.contacts.backup}'); alert('Copied!')">Copy Email</button>
                </div>
                <div class="info-card">
                    <h5>Department</h5>
                    <p><strong>${research.contacts.department}</strong></p>
                    <p style="font-size: 12px; color: #6c757d;">${research.contacts.location}</p>
                </div>
            </div>
        </div>
        ` : ''}
    `;
}

function renderSequenceTracker(bankId, data) {
    return `
        <div class="detail-section">
            <h4>📬 Email Sequence Tracker</h4>
            <div class="sequence-tracker">
                ${[1, 2, 3, 4].map(seq => `
                    <div class="sequence-box ${data.sequences[seq].completed ? 'completed' : ''}">
                        <label>
                            <input type="checkbox" 
                                   ${data.sequences[seq].completed ? 'checked' : ''}
                                   onchange="toggleSequence(${bankId}, ${seq})">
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
    `;
}

function renderNotes(bankId, data) {
    return `
        <div class="detail-section">
            <h4>📝 Contact & Notes</h4>
            <div class="notes-grid">
                <div>
                    <label>Contact Name:</label>
                    <input type="text" 
                           value="${data.contactName || ''}" 
                           onchange="saveContactInfo(${bankId}, 'contactName', this.value)"
                           placeholder="e.g., John Smith">
                </div>
                <div>
                    <label>Contact Email:</label>
                    <input type="email" 
                           value="${data.contactEmail || ''}" 
                           onchange="saveContactInfo(${bankId}, 'contactEmail', this.value)"
                           placeholder="e.g., john.smith@bank.com">
                </div>
                <div style="grid-column: 1 / -1;">
                    <label>Notes:</label>
                    <textarea 
                        onchange="saveContactInfo(${bankId}, 'notes', this.value)"
                        placeholder="Add notes, responses, next steps..."
                        rows="3">${data.notes || ''}</textarea>
                </div>
            </div>
        </div>
    `;
}

function renderActionButtons(bank) {
    return `
        <div class="action-buttons">
            <button class="btn btn-primary" onclick="copyEmailTemplate(${bank.id})">
                📧 Copy Email Template
            </button>
            <button class="btn btn-secondary" onclick="searchLinkedIn(${bank.id})">
                🔍 Search LinkedIn
            </button>
            <button class="btn btn-secondary" onclick="window.open('${bank.url}', '_blank')">
                🌐 Visit Website
            </button>
        </div>
    `;
}

function toggleBankDetails(bankId) {
    const details = document.getElementById(`details-${bankId}`);
    details.classList.toggle('show');
}

function toggleSequence(bankId, sequence) {
    const data = bankData[bankId];
    data.sequences[sequence].completed = !data.sequences[sequence].completed;
    
    if (data.sequences[sequence].completed) {
        data.sequences[sequence].date = new Date().toISOString();
        data.lastContact = new Date().toISOString();
    } else {
        data.sequences[sequence].date = null;
        // Clear subsequent sequences if unchecking
        for (let i = sequence + 1; i <= 4; i++) {
            data.sequences[i].completed = false;
            data.sequences[i].date = null;
        }
    }
    
    localStorage.setItem('bankData', JSON.stringify(bankData));
    renderBanks();
    updateStats();
}

function saveContactInfo(bankId, field, value) {
    bankData[bankId][field] = value;
    localStorage.setItem('bankData', JSON.stringify(bankData));
}

function getTimeSince(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const days = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
}

function copyEmailTemplate(bankId) {
    const bank = banks.find(b => b.id === bankId);
    const data = bankData[bankId];
    const research = bankResearch[bankId] || {};
    
    const demographics = research.demographics?.potential || '100,000+ families';
    const students = research.demographics?.students || '1M+ middle school students';
    
    const template = `Subject: ${research.template?.subjectLine || `Reaching middle schoolers in ${bank.region}`}

Hi ${data.contactName || '[First Name]'},

There are roughly ${students} in ${bank.region} right now, and almost none of them are learning about money from their local bank.

The national banks are trying to change that for their customers. ${bank.name} could do it for yours.

Chase, Bank of America, and Capital One are teaching middle schoolers about money. Kids who start banking young are 30% more likely to stay customers for life, and 6 out of 10 parents say they would pick a bank that offers this for their kids.

These banks are locking in the next generation early, and most community banks have not had a way to do the same.

With ${bank.branches} locations and years in ${bank.region}, even reaching a small percentage of those families could mean ${demographics}.

There is a financial literacy program for middle schoolers built to make that happen. It already has 100 students using it, and it does not require building anything new.

Would you be open to a 15-minute call to see if this could be a fit?

Warm regards,
Ananya Kakarlapudi`;
    
    navigator.clipboard.writeText(template).then(() => {
        alert('Email template copied to clipboard!');
    });
}

function searchLinkedIn(bankId) {
    const bank = banks.find(b => b.id === bankId);
    const research = bankResearch[bankId];
    
    let searchQuery;
    if (research && research.idealContact && research.idealContact.linkedInSearch) {
        searchQuery = research.idealContact.linkedInSearch;
    } else {
        searchQuery = `"${bank.name}" AND "Community Development" AND Director`;
    }
    
    const url = `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(searchQuery)}`;
    window.open(url, '_blank');
}

function exportData() {
    const dataStr = JSON.stringify(bankData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bank-outreach-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
}
