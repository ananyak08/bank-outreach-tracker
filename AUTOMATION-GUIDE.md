# 📧 Email Automation & Tracking Guide

## Overview

The Bank Outreach Tracker now includes **automated follow-up timing, to-do management, and sequence tracking** to help you manage outreach to 100 banks efficiently.

## Email Sequence Timing ⏰

Based on B2B partnership outreach best practices:

```
Email 1 (Initial Contact)
    ↓
  5 days
    ↓
Email 2 (First Follow-up)
    ↓
  7 days
    ↓
Email 3 (Second Follow-up)
    ↓
  7 days
    ↓
Email 4 (Final Touchpoint)
```

**Total campaign duration:** ~19 days per bank

### Why These Intervals?

- **5 days (Email 1 → 2):** Professional breathing room for initial review
- **7 days (Email 2 → 3):** Increased spacing shows patience, not desperation
- **7 days (Email 3 → 4):** Final chance before campaign completion

## Tab-Based Navigation 📑

### Tabs Available:

1. **All Banks** - View complete list (100 banks)
2. **📋 To-Do** - Shows emails due today + overdue (your daily action list)
3. **Not Contacted** - Banks where you haven't sent Email 1 yet
4. **Seq 1 Sent** - Banks that received Email 1, waiting for follow-up
5. **Seq 2 Sent** - Banks that received Email 2, waiting for Email 3
6. **Seq 3 Sent** - Banks that received Email 3, waiting for final Email 4
7. **✅ Completed** - Banks that received all 4 emails

### How to Use Tabs:

- **Start your day with "To-Do" tab** - See what needs to be sent today
- **Use sequence tabs to batch emails** - Send all Email 2s at once, etc.
- **Track progress with completion stats** - Dashboard shows counts for each stage

## To-Do View 📅

The **To-Do** tab is your daily command center.

### What Shows Up:

#### ⚠️ Overdue Section
- Emails that should have been sent already
- Shows "OVERDUE by X days" badge
- Red highlighting and pulse animation

#### 📅 Due Today Section
- Emails that should be sent today
- Shows "DUE TODAY" badge
- Green highlighting

### For Each To-Do Item:

- **Bank name** and current status
- **What to do:** "Send Email 2", "Send Email 3", etc.
- **Last contact:** "Email 1 sent 5 days ago"
- **Quick actions:**
  - 📧 Copy Template - Grabs email ready to paste
  - View Full Details - Opens complete bank research
  - ✅ Mark as Sent - Logs email and schedules next follow-up

### Empty State

When you're caught up:
```
✅ All caught up!
No emails due today or overdue.
```

## Bank Card Display 🏦

Each bank card shows **real-time timing information**:

### Status Badges:
- **NOT CONTACTED** - No emails sent yet (gray)
- **IN PROGRESS (X/4)** - Sequence active (orange)
- **COMPLETED (4/4)** - All emails sent (green)

### Timing Display:

#### When Active (emails sent, more to go):
```
Last email: 3 days ago
Send in 2 days
```

#### When Due Today:
```
Last email: 7 days ago
📅 SEND TODAY
```

#### When Overdue:
```
Last email: 10 days ago
⚠️ OVERDUE by 3 days
```

The overdue text **pulses** to grab attention.

## Sequence Tracker 📬

Inside each bank's details, the sequence tracker shows:

- ✅ **Checkboxes** for each email (1-4)
- **Date sent** when completed
- **Time since** (e.g., "5 days ago")

### How to Use:

1. **Check the box** when you send an email
2. System automatically:
   - Records the date
   - Calculates next follow-up due date
   - Updates all stats and to-dos

### Unchecking Emails:

If you uncheck an email (e.g., Email 2), the system automatically:
- Clears that email's date
- Unchecks all subsequent emails (Email 3, 4)
- Recalculates timing

This ensures data integrity.

## Dashboard Stats 📊

Top stats bar shows real-time counts:

- **Total Banks:** 100
- **Deep Research:** Banks with full intel (currently 15)
- **⚠️ To-Do:** Emails due today or overdue
- **Overdue:** Just overdue count (red if > 0)
- **Not Contacted:** Haven't started yet
- **Seq 1-4 Sent:** How many at each stage
- **Completed:** All 4 emails sent (green)

Stats update instantly as you check off emails.

## Daily Workflow 💼

### Morning Routine:

1. **Open tracker** → Click **"To-Do" tab**
2. **Check overdue section** - Handle these first (if any)
3. **Review due today** - These are your targets
4. **For each bank:**
   - Click "Copy Template"
   - Open email client
   - Paste template, personalize if needed
   - Send email
   - Click "Mark as Sent"
5. **Done!** System schedules next follow-ups automatically

### Weekly Check:

- **Monday:** Batch send any overdue + today's emails
- **Mid-week:** Monitor responses, update notes
- **Friday:** Review completed sequences, plan next week

### Time Investment:

- **Per email:** 2-5 minutes (copy, personalize, send, log)
- **Per day:** 15-30 minutes if you have 5-10 due
- **Per week:** 1-2 hours total for active outreach

## Contact Management 📝

Each bank card includes:

### Contact Fields:
- **Contact Name:** Person you're emailing (e.g., "John Smith")
- **Contact Email:** Their address (e.g., "john.smith@bank.com")
- **Notes:** Track responses, next steps, callback dates

### Auto-Save:

All fields save instantly to localStorage - no "Save" button needed.

### Use Notes For:

- "Called back, wants to schedule demo"
- "Out of office until March 15"
- "Warm response, mentioned budget approval in April"
- "No response to 3 emails, closing sequence"

## Data Persistence 💾

### Where Data Lives:

All tracking data stored in **browser localStorage**:
- Email send dates
- Contact information
- Notes
- Checkbox states

### Backup Your Data:

(Export function coming soon - for now data lives in browser)

### Switching Browsers/Computers:

Data is browser-specific. If you switch:
- Export data from old browser (coming soon)
- Import to new browser (coming soon)

For now, stick to one browser/computer for tracking.

## Tips & Best Practices 💡

### Email Timing:

✅ **DO:**
- Send emails during business hours (9 AM - 5 PM recipient's timezone)
- Send Tuesday-Thursday for best response rates
- Batch similar emails (all Email 2s together)

❌ **DON'T:**
- Send on Mondays (too busy) or Fridays (checking out early)
- Send outside business hours
- Rush the sequence - trust the timing

### Template Customization:

For banks with **deep research:**
- Use the specific talking points provided
- Reference their initiatives by name
- Personalize subject line with their data

For banks with **starter research:**
- Use generic templates
- Focus on regional benefits
- Keep it shorter and simpler

### When to Stop:

After Email 4, if no response:
- ✅ Mark as completed
- Move to next banks
- Optional: Try again in 3-6 months with updated platform stats

### When You Get a Response:

- Add to notes immediately
- If positive: Schedule call/demo
- If "not now": Ask when to follow up, set reminder
- If negative: Thank them, mark complete, move on

## Troubleshooting 🔧

### "To-Do shows nothing but I have incomplete sequences"

- To-Do only shows banks where Email 1 has been sent
- If you haven't started a bank (Email 1), it won't appear
- Start with "Not Contacted" tab to begin sequences

### "Timing seems off"

- System calculates from **date email was sent**
- If you checked Email 1 yesterday, Email 2 due in 5 days from yesterday
- Timing is always relative to last email sent

### "Can I change the follow-up timing?"

- Yes! Edit `FOLLOW_UP_TIMING` in `app-enhanced.js`
- Change days for each interval
- Refresh page to apply

### "Lost my data"

- Check same browser you were using
- Don't clear browser cache/cookies
- Data is per-browser, per-computer
- Backup export feature coming soon

## Next Features 🚀

Coming soon:
- Email template selector (choose template per sequence)
- Response tracking (positive/negative/no response)
- Analytics dashboard (response rates, best times, etc.)
- Calendar integration (Outlook/Google Calendar)
- Export/import data (JSON backup)
- Bulk actions (mark multiple as sent at once)

---

**Ready to start?** Open `index-enhanced.html`, click "To-Do," and begin your outreach!
