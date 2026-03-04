# 🏦 Bank Outreach Tracker

**Automated email sequence tracking system for managing B2B banking partnerships at scale.**

Built to manage outreach to 100+ banks for a financial literacy platform. Includes automated follow-up timing, to-do management, deep research database, and sequence tracking.

![Version](https://img.shields.io/badge/version-2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-active-success)

---

## ✨ Features

### 🎯 Automated Follow-Up Tracking
- **Smart timing system:** 5-day, 7-day, 7-day intervals based on B2B best practices
- **Visual indicators:** Days since last email, days until next email due
- **Overdue alerts:** Animated pulse alerts for overdue follow-ups

### 📋 To-Do Management
- **Daily dashboard:** See what emails need to be sent today
- **Overdue tracking:** Never miss a follow-up
- **One-click actions:** Copy template → Send → Mark complete

### 📊 Comprehensive Research Database
- **100 banks loaded** with contact information
- **15 banks with deep research:**
  - Demographics & opportunity calculations
  - Specific initiatives & talking points
  - Custom email template recommendations
  - LinkedIn search queries for contacts
- **85 banks with starter research** (contacts ready)

### 🗂️ Tab-Based Organization
- All Banks
- To-Do (due today + overdue)
- Not Contacted
- Sequence 1-4 Sent
- Completed

### 💾 Data Persistence
- All tracking data saved in browser localStorage
- Contact information, notes, send dates
- Survives browser refresh

### 📧 Email Templates
- Template 1: Regional Focus
- Template 2: Executive Initiative
- Template 3: Community Presence
- Auto-populated with bank-specific data

---

## 🚀 Quick Start

### Option 1: Open Locally

1. **Clone or download** this repository
2. **Open** `index-enhanced.html` in any modern browser
3. **Start tracking** - all data saves automatically

### Option 2: GitHub Pages

1. Fork this repository
2. Enable GitHub Pages in Settings
3. Access from anywhere via your GitHub Pages URL

No installation, no dependencies, no server needed!

---

## 📖 How to Use

### Day 1: Start Outreach

1. Open `index-enhanced.html`
2. Click on any bank to expand details
3. Review research and copy contact email
4. Click "Copy Email Template"
5. Send your email
6. Check the "Email 1" box in the tracker

### Day 2-20: Follow-Up Automatically

1. Open tracker and click **"To-Do" tab**
2. System shows which emails are due today
3. For each bank:
   - Click "Copy Template"
   - Send email
   - Click "Mark as Sent"
4. Done! Next follow-up auto-scheduled

### The Magic:

- After Email 1: System schedules Email 2 for **5 days later**
- After Email 2: Email 3 scheduled for **7 days later**
- After Email 3: Email 4 (final) scheduled for **7 days later**

You never have to remember follow-up dates - the system handles it.

---

## 🗺️ Project Structure

```
bank-outreach/
├── index-enhanced.html          # Main tracking interface
├── app-enhanced.js              # Application logic & automation
├── bank-research-database.js    # All 100 banks + research data
├── 100-BANK-CONTACTS.csv        # Contact emails (exportable)
├── README.md                    # This file
├── AUTOMATION-GUIDE.md          # Detailed automation walkthrough
├── QUICK-START-GUIDE.md         # Setup & first-time use
├── CONTACTS-ADDED.md            # Documentation on contact system
└── all-banks-starter-research.md # Quick reference for all banks
```

---

## 📊 Research Depth

### Deep Research (15 banks) ✅

Full intel including:
- Primary & backup contact emails
- Ideal contact title & LinkedIn search
- Demographics (students, families, opportunity size)
- Recent initiatives & programs
- Custom talking points (5-7 per bank)
- Template recommendations with customization guide

**Banks with deep research:**
1. Regions Bank
2. Truist Financial
3. Fifth Third Bank
4. KeyBank ($40B Community Benefits Plan!)
5. M&T Bank
6. Citizens Financial
7. Huntington Bank
8. PNC Bank ($88B Community Benefits Plan!)
9. U.S. Bank
10. Wells Fargo
11. Bank of America ($1.5T ESG commitment!)
12. JPMorgan Chase ($30B racial equity commitment!)
13. TD Bank
14. BMO Harris
15. Associated Bank

### Starter Research (85 banks) 📝

All include:
- Primary & backup contact emails
- Department & location
- Ready to start emailing today

Deep research expansion in progress.

---

## 🎯 Email Sequence System

### The 4-Email Sequence:

#### Email 1: Initial Contact
- Introduce platform
- Share market opportunity
- Request 15-min call

**→ Wait 5 days →**

#### Email 2: Value Reinforcement
- Reiterate competitive advantage
- Share early success metrics
- Ask if they saw Email 1

**→ Wait 7 days →**

#### Email 3: Last Chance (Soft)
- Short, respectful follow-up
- "Did this fall through the cracks?"
- One more chance to connect

**→ Wait 7 days →**

#### Email 4: Final Touchpoint
- Very brief
- "Closing the loop"
- Leave door open for future

**Total campaign: 19 days**

---

## 💼 Use Cases

### Financial Literacy Startups
- Reaching banks for partnerships
- Tracking which banks engaged
- Managing follow-up sequences

### B2B SaaS Sales
- Cold email campaigns to financial institutions
- Multi-touch outreach management
- Research database for personalization

### Business Development
- Partnership pipeline tracking
- Contact management
- Response rate analytics (coming soon)

### Sales Teams
- Territory management (by region)
- Sequence completion tracking
- Team collaboration (when multi-user support added)

---

## 🛠️ Customization

### Change Follow-Up Timing

Edit `FOLLOW_UP_TIMING` in `app-enhanced.js`:

```javascript
const FOLLOW_UP_TIMING = {
    1: 5,  // Email 1 → 2: Change to 3, 7, whatever
    2: 7,  // Email 2 → 3
    3: 7   // Email 3 → 4
};
```

### Add Your Own Banks

Edit `banks` array in `app-enhanced.js`:

```javascript
{ id: 101, name: "Your Bank", url: "https://...", region: "...", branches: ... }
```

### Customize Templates

Edit the `copyEmailTemplate()` function in `app-enhanced.js` to modify template text.

### Add Research

Expand `bankResearch` object in `bank-research-database.js`:

```javascript
101: {
    name: "Your Bank",
    contacts: { ... },
    idealContact: { ... },
    demographics: { ... },
    // etc.
}
```

---

## 📈 Stats & Analytics

### Real-Time Dashboard

- Total banks (100)
- Deep research count (15)
- To-do count (due today + overdue)
- Overdue count
- Not contacted count
- Sequence 1-4 counts
- Completed count (all 4 emails sent)

### Coming Soon:
- Response rate tracking
- Best send times analysis
- Template performance metrics
- Regional success breakdown
- Export to CSV for external analytics

---

## 🤝 Contributing

Want to improve this tool?

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Areas for Contribution:
- More bank research (expand beyond 15 deep research)
- Additional email templates
- Analytics dashboard
- Export/import features
- Multi-user support
- Email integration (Gmail, Outlook APIs)

---

## 📚 Documentation

- **[AUTOMATION-GUIDE.md](./AUTOMATION-GUIDE.md)** - Complete automation walkthrough
- **[QUICK-START-GUIDE.md](./QUICK-START-GUIDE.md)** - First-time setup
- **[CONTACTS-ADDED.md](./CONTACTS-ADDED.md)** - Contact system documentation

---

## 🔒 Privacy & Data

### What's Tracked:
- Email send dates
- Contact names & emails (you enter)
- Notes (you enter)
- Sequence completion status

### Where Data Lives:
- **Browser localStorage** only
- Never sent to any server
- Completely private

### Backup:
- Export feature coming soon
- For now: data is per-browser
- Don't clear browser cache/cookies

---

## 🏗️ Built With

- **Pure JavaScript** - No frameworks
- **HTML5 + CSS3** - Modern, responsive design
- **localStorage API** - Client-side data persistence
- **No backend required** - Runs entirely in browser

---

## 📊 Project Stats

- **100 banks** loaded
- **15 banks** with deep research
- **200+ contact emails** (2 per bank)
- **4-sequence campaign** (19 days)
- **Zero dependencies** (pure vanilla JS)

---

## 🗺️ Roadmap

### v2.1 (Current)
- [x] Automated follow-up timing
- [x] To-do management
- [x] 15 banks deep research
- [x] Tab-based navigation

### v2.2 (Next)
- [ ] Export/import data (JSON backup)
- [ ] Expand to 30 banks deep research
- [ ] Response tracking (positive/negative/none)
- [ ] Template selector per email

### v3.0 (Future)
- [ ] Analytics dashboard
- [ ] Calendar integration (Google/Outlook)
- [ ] Email client integration
- [ ] Multi-user support
- [ ] AI-powered personalization suggestions

---

## 📄 License

MIT License - feel free to use for commercial or personal projects.

---

## 👤 Author

Built for managing bank partnerships at scale for a financial literacy platform.

**Contact:** ananya.kakarlapudi@alpha.school

---

## 🙏 Acknowledgments

- B2B email timing based on industry best practices
- Bank research compiled from public sources
- Community development contacts from bank websites

---

## ⭐ Star This Repo!

If this tool helps your outreach, give it a star! ⭐

---

**Ready to track 100 bank outreaches?** Open `index-enhanced.html` and get started! 🚀
