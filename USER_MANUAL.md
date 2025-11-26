# Sam Tagging System - User Manual

## 📖 Welcome to the User Manual

This manual provides step-by-step instructions for using all features of the Sam Tagging System. Whether you're analyzing matches, generating reports, or chatting with Sami AI, this guide will help you navigate the system effectively.

---

## 📚 Table of Contents

1. [Getting Started](#getting-started)
2. [Logging In](#logging-in)
3. [Dashboard Overview](#dashboard-overview)
4. [Report Generator - Step by Step](#report-generator---step-by-step)
5. [Analysis System - Complete Workflow](#analysis-system---complete-workflow)
6. [AI Chat (Sami Analytics) - User Guide](#ai-chat-sami-analytics---user-guide)
7. [Custom Data Manager](#custom-data-manager)
8. [Account Management](#account-management)
9. [Troubleshooting](#troubleshooting)
10. [Tips & Best Practices](#tips--best-practices)

---

## 🚀 Getting Started

### System Requirements
- **Browser:** Chrome, Firefox, or Edge (latest versions)
- **Internet:** Required for AI Chat features
- **Screen Resolution:** Minimum 1024x768 recommended

### First Time Setup
1. Open the application in your web browser
2. You'll be redirected to the login page
3. Use the default admin credentials (if provided) or contact your administrator

---

## 🔐 Logging In

### Step 1: Access the Login Page
- Navigate to the application URL
- You'll automatically see the login page

### Step 2: Enter Your Credentials
1. **Username Field:**
   - Click in the "Enter your username" field
   - Type your username (case-sensitive)

2. **Password Field:**
   - Click in the "Enter your password" field
   - Type your password (hidden for security)

### Step 3: Login
- Click the **"Login"** button (red button in center)
- Wait for authentication (you'll see a brief loading indicator)
- Upon success, you'll be redirected to the Dashboard

### Troubleshooting Login Issues
- **"Invalid credentials" error:** Check username/password spelling
- **Page not loading:** Refresh the browser (F5)
- **Forgot password:** Contact your system administrator

---

## 🏠 Dashboard Overview

### What You'll See
After logging in, the Dashboard displays:
- **Header:** System logo, welcome message, and logout button
- **Main Cards:** Three large feature cards
- **Quick Access:** Additional navigation buttons

### Understanding the Dashboard

#### Header Section
- **Left Side:** System logo and welcome message showing your name
- **Right Side:** Logout button (click to exit the system)

#### Main Feature Cards
Three large cards provide access to main features:

1. **Generate Report Card** (Red)
   - For creating player analysis reports from CSV data
   - Click "Go to Report Generator" to access

2. **Analysis System Card** (Blue)
   - For full match analysis workflow
   - Click "Go to Analysis System" to access

3. **AI Chat Card** (Red Gradient)
   - For AI-powered match analysis
   - Click "Go to AI Chat" to access

#### Quick Access Section
Additional buttons for:
- **Custom Data Manager:** Manage custom data entries
- **Account Management:** Manage user accounts (admin only)
- **View Analysis:** Direct access to analysis page

### Navigation Tips
- Cards have hover effects - they'll slightly enlarge when you move your mouse over them
- All buttons are clearly labeled with their function
- Click any card or button to navigate to that feature

---

## 📊 Report Generator - Step by Step

### Purpose
Generate detailed player analysis reports from CSV data files.

### Complete Workflow

#### Step 1: Access Report Generator
1. From Dashboard, click **"Go to Report Generator"** button
2. You'll see the Report Generator page

#### Step 2: Upload CSV File
1. Click the **"Choose File"** button or file input area
2. Navigate to your CSV file location
3. Select the file and click **"Open"**
4. The file name will appear below the input

**File Requirements:**
- Format: CSV (Comma-Separated Values)
- Must contain player data
- Recommended columns: Player names, statistics

#### Step 3: Configure Settings
1. **Start Side Selection:**
   - Choose "Right" or "Left" from the dropdown
   - This determines the starting side for analysis
   - Default: "Right"

2. **Player Selection:**
   - If your CSV contains multiple players, a dropdown will appear
   - Select the specific player you want to analyze
   - Or leave blank for all players

#### Step 4: Generate Report
1. Click the **"Generate Report"** button (red button with FileText icon)
2. Wait for processing (you'll see a loading spinner)
3. A success message will appear when complete

**What Happens:**
- System processes the CSV data
- Generates analysis report
- Creates visualizations and statistics

#### Step 5: Download Report
1. After successful generation, a **"Download Report"** button appears
2. Click the button (Download icon)
3. The PDF report will download to your computer

### Understanding the Report
The generated report includes:
- Player statistics
- Performance analysis
- Visual charts and graphs
- Recommendations

### Common Issues & Solutions

**Problem:** "No players found in CSV"
- **Solution:** Check CSV format, ensure player column exists

**Problem:** "Failed to extract players"
- **Solution:** Verify CSV has proper headers and data format

**Problem:** Report generation fails
- **Solution:** Check file size, ensure CSV is not corrupted

---

## 📈 Analysis System - Complete Workflow

### Purpose
Complete match analysis workflow from league selection to detailed analysis.

### Multi-Step Process

#### Step 1: League Selection (`/leagues`)

**What to Do:**
1. Click **"Go to Analysis System"** from Dashboard
2. You'll see available leagues
3. Click on a league card to select it
4. Click **"Next"** or **"Continue"** button

**Creating a New League:**
- Look for "Add League" or "+" button
- Enter league name
- Save the new league

#### Step 2: Team Selection (`/teams`)

**What to Do:**
1. Select teams from the list
2. You can select multiple teams
3. Click **"Continue"** to proceed

**Team Management:**
- **Add Team:** Click "Add Team" button
- **Edit Team:** Click edit icon next to team name
- **Delete Team:** Click delete icon (with confirmation)

#### Step 3: Home/Away Selection (`/home-away`)

**What to Do:**
1. Choose which team is **Home**
2. Choose which team is **Away**
3. Click **"Continue"** button

**Tips:**
- Home team typically plays on their home ground
- This affects analysis perspective

#### Step 4: Team Choice (`/team-choice`)

**What to Do:**
1. Select the team you want to focus on
2. This determines the primary analysis perspective
3. Click **"Continue"**

#### Step 5: Lineup Selection (`/lineup`)

**Setting Up Lineups:**

1. **Select Formation:**
   - Choose formation from dropdown (e.g., 4-4-2, 4-3-3)
   - Formation diagram will update

2. **Assign Players:**
   - For each position, select a player from dropdown
   - Positions include:
     - **Goalkeeper (GK)**
     - **Defenders:** CB, LB, RB
     - **Midfielders:** CDM, CM, CAM
     - **Forwards:** LW, RW, ST, SS, CF

3. **Visual Formation:**
   - See your lineup displayed visually
   - Verify all positions are filled

4. **Save Lineup:**
   - Click **"Save Lineup"** button
   - Confirm selections

**Tips:**
- Ensure all 11 positions are filled
- You can change formation and reassign players
- Use "Reset" to clear all selections

#### Step 6: Analysis Page (`/analysis`)

**Using the Analysis Interface:**

1. **Video Controls:**
   - **Play/Pause Button:** Start or pause match video
   - **Timeline Slider:** Drag to navigate through match
   - **Volume Control:** Adjust audio level

2. **Event Tracking:**
   - Click **"Add Event"** button when action occurs
   - Select event type from categories:
     - **Pass Events:** Ground Pass, Low Pass, High Pass
     - **Shot Events:** Shot, Goal, Save
     - **Possession:** Dribble, Dispossessed, Ball Recovery
     - **Defensive:** Press, Foul Won, Duel, Interception, Clearance, Block
     - **Set Pieces:** Corner, Free Kick, Throw-in, Penalty

3. **Event Details:**
   - Select player involved
   - Choose location on field
   - Add timestamp
   - Add notes (optional)

4. **Viewing Events:**
   - **Event List:** See all tracked events
   - **Event Markers:** Click to jump to that moment in video
   - **Filter Events:** Filter by type, player, or time

5. **Exporting Analysis:**
   - Click **"Export"** button
   - Choose format (CSV, Excel)
   - Download complete analysis data

### Analysis Workflow Tips
- **Pause frequently** to add events accurately
- **Use keyboard shortcuts** for faster event entry
- **Review events** before exporting
- **Save progress** regularly (auto-saved to localStorage)

---

## 🤖 AI Chat (Sami Analytics) - User Guide

### Purpose
AI-powered match analysis using natural language and PDF reports.

### Getting Started

#### Step 1: Access AI Chat
1. From Dashboard, click **"Go to AI Chat"** button
2. You'll see the AI Chat interface

#### Step 2: Understanding the Interface

**Header:**
- System logo (left)
- "Sami Analytics" title
- "PRO SUITE ACTIVE" badge (right)

**Message Area:**
- Welcome message from Sami (plays audio automatically)
- Chat history (scrollable)
- Your messages (right side, red)
- Sami's responses (left side, white)

**Input Area (Bottom):**
- Multiple controls for interaction

### Using AI Chat - Complete Guide

#### Method 1: Quick Analysis with PDF

**Step 1: Upload PDF Report**
1. Click the **Paperclip icon** (📎) in the input area
2. Select one or more PDF match reports
3. Files will appear as preview cards above input
4. You can remove files by clicking the **X** on each card

**Step 2: Choose Analysis Mode**
- Click the **Analysis Mode dropdown** (Layers icon)
- Select one of:
  - **Single Match:** Analyze one match in detail
  - **Analysis Series:** Compare multiple matches
  - **Player Report:** Focus on specific player

**Step 3: Optional - Specify Focus**
- In the **Focus Team/Player** field (Target icon):
  - For Single Match: Enter team name (optional)
  - For Player Report: Enter player name (required)

**Step 4: Send for Analysis**
- Option A: Click **Send button** (arrow icon) to analyze immediately
- Option B: Type a specific question, then click Send

**Step 5: Review Analysis**
- Sami will generate a detailed analysis
- Includes:
  - Executive summary
  - Tactical breakdown
  - Performance analysis
  - Visualizations (charts, shot maps)
  - Recommendations

**Step 6: Interact with Response**
- **Read Button:** Click to hear the analysis read aloud
- **Download PDF Button:** Download analysis as LaTeX-style PDF

#### Method 2: Quick Action Presets

**Step 1: Open Quick Actions**
1. Click the **Menu button** (grid icon) in input area
2. Quick Actions panel will expand

**Step 2: Choose a Preset**
Click one of four preset buttons:

1. **Defensive Structure**
   - Analyzes defensive formations and vulnerabilities

2. **xG & Finishing**
   - Deep dive into Expected Goals vs actual goals

3. **Midfield Battle**
   - Analysis of midfield control and passing networks

4. **Key Player Audit**
   - Detailed performance review of top/bottom players

**Step 3: Upload PDF (if needed)**
- If you haven't uploaded a PDF yet, attach one now
- The preset will automatically use it

**Step 4: Send**
- The preset prompt is automatically sent
- Wait for Sami's detailed response

#### Method 3: Custom Questions

**Step 1: Upload Context (Optional)**
- Attach PDF reports if you have them
- This provides context for better answers

**Step 2: Type Your Question**
- Click in the text input field
- Type your question, for example:
  - "What were the key tactical changes in the second half?"
  - "Analyze the pressing triggers used by Team A"
  - "Compare the xG of both teams"

**Step 3: Configure Settings**
- Set Analysis Mode if relevant
- Enter Focus Team/Player if needed

**Step 4: Send**
- Press **Enter** or click **Send button**
- Sami will respond with detailed analysis

### Understanding AI Responses

#### Response Components:
1. **Markdown Report:**
   - Executive Summary
   - Recursive Tactical Breakdown
   - Performance Analysis
   - Recommendations

2. **Visualizations:**
   - Shot maps (goals, misses, saves)
   - Lineup displays
   - Performance charts
   - Tactical diagrams

3. **Data Tables:**
   - Player statistics
   - Team comparisons
   - Match metrics

### Audio Features

#### Automatic Welcome Audio
- Plays automatically when you enter AI Chat
- Introduces Sami and system features
- Can be muted with Mute button

#### Reading Messages
- **Read Button:** Appears below each bot message
- Click to hear that message read aloud
- Sound wave animation shows when speaking
- **Mute/Unmute Button:** Toggle audio on/off

### Downloading PDF Reports

**Step 1: Generate Response**
- Get an analysis response from Sami

**Step 2: Download**
1. Click **"Download PDF"** button below the message
2. Button shows "Generating..." with spinner
3. Wait for generation (may take 10-30 seconds)
4. PDF downloads automatically

**PDF Features:**
- LaTeX-style formatting
- Professional typography
- System logo and branding
- Complete analysis content
- Charts and visualizations included

### AI Chat Best Practices

1. **Upload PDFs First:**
   - Always upload match reports before asking questions
   - This provides context for better analysis

2. **Be Specific:**
   - Instead of "Analyze this match"
   - Try: "Analyze Team A's defensive structure in the first half"

3. **Use Focus Team:**
   - When analyzing specific team, enter team name in Focus field

4. **Combine Methods:**
   - Upload PDF + use Quick Action preset
   - Upload PDF + ask custom question

5. **Review Visualizations:**
   - Click on player cards for detailed scouting reports
   - Examine shot maps for finishing patterns

### Troubleshooting AI Chat

**Problem:** "Please upload a Match Report PDF first"
- **Solution:** Upload a PDF file before asking questions

**Problem:** Audio not playing
- **Solution:** 
  - Check browser permissions for audio
  - Click Unmute button
  - Refresh page if needed

**Problem:** PDF download fails
- **Solution:**
  - Wait for "Generating..." to complete
  - Check browser download settings
  - Try again if it times out

**Problem:** Analysis takes too long
- **Solution:**
  - Large PDFs take longer to process
  - Wait patiently (can take 1-2 minutes)
  - Check internet connection

---

## 📁 Custom Data Manager

### Purpose
Manage custom data entries for your analysis needs.

### Accessing Custom Data Manager
1. From Dashboard, click **"Custom Data Manager"** in Quick Access
2. Or navigate directly to `/custom-data`

### Adding Data

**Step 1: Click Add Button**
- Click the **"Add Data"** button (Plus icon)

**Step 2: Fill Form**
- Enter required fields
- Fields vary based on data type
- Required fields are marked with *

**Step 3: Save**
- Click **"Save"** button
- Data is added to the table

### Editing Data

**Step 1: Find Entry**
- Locate entry in the table

**Step 2: Click Edit**
- Click **Edit** button (Edit2 icon) for that row

**Step 3: Modify**
- Update fields as needed
- Click **"Save"** to confirm
- Click **"Cancel"** to discard changes

### Deleting Data

**Step 1: Find Entry**
- Locate entry in the table

**Step 2: Click Delete**
- Click **Delete** button (Trash2 icon)
- Confirm deletion in dialog box

### Importing Data

**Step 1: Click Import**
- Click **"Import"** button (Upload icon)

**Step 2: Select File**
- Choose CSV or Excel file
- File must match expected format

**Step 3: Review**
- Preview imported data
- Confirm import

### Exporting Data

**Step 1: Click Export**
- Click **"Export"** button (Download icon)

**Step 2: Choose Format**
- Select CSV or Excel format
- File downloads automatically

---

## 👥 Account Management

### Purpose
Manage user accounts, roles, and access permissions (Admin only).

### Accessing Account Management
1. From Dashboard, click **"Account Management"** in Quick Access
2. Must have admin role to access

### Creating New Account

**Step 1: Fill Account Form**
1. **Username:** Enter unique username
2. **Password:** Enter password (minimum 4 characters)
3. **Name:** Enter full name
4. **Role:** Select "analyst" or "admin"

**Step 2: Set Section Access**
- Check boxes for sections user should access:
  - ☐ Dashboard
  - ☐ Report Generator
  - ☐ Analysis System
  - ☐ AI Chat
  - ☐ Custom Data Manager
  - ☐ Account Management

**Step 3: Create Account**
- Click **"Add Account"** button (UserPlus icon)
- Success message confirms creation

### Editing Account Access

**Step 1: Find Account**
- Locate account in the table

**Step 2: Edit Sections**
- Click **"Edit"** button (Edit2 icon)
- Section checkboxes become editable

**Step 3: Modify Access**
- Check/uncheck sections as needed
- Click **"Save"** to confirm
- Click **"Cancel"** to discard

### Deleting Account

**Step 1: Find Account**
- Locate account in the table

**Step 2: Delete**
- Click **"Delete"** button (Trash2 icon)
- Confirm deletion in dialog
- Account is permanently removed

### Understanding Roles

**Admin:**
- Full access to all sections
- Can manage accounts
- Cannot be restricted

**Analyst:**
- Customizable section access
- Can use assigned features only
- Cannot access Account Management (unless granted)

---

## 🔧 Troubleshooting

### Common Issues & Solutions

#### Login Problems

**Issue:** Can't log in
- **Check:** Username and password are correct
- **Try:** Refresh page (F5)
- **Contact:** System administrator

**Issue:** "Invalid credentials"
- **Check:** Caps Lock is off
- **Check:** No extra spaces in username/password
- **Try:** Type credentials again carefully

#### Dashboard Issues

**Issue:** Cards not showing
- **Check:** User has proper section access
- **Try:** Log out and log back in
- **Contact:** Admin to verify permissions

**Issue:** Can't access feature
- **Check:** User role and section access
- **Solution:** Admin must grant access to that section

#### Report Generator Issues

**Issue:** "No players found"
- **Check:** CSV file format is correct
- **Check:** File contains player data column
- **Try:** Open CSV in Excel to verify structure

**Issue:** Report generation fails
- **Check:** File is not corrupted
- **Check:** File size is reasonable (< 10MB)
- **Try:** Use a different CSV file

#### AI Chat Issues

**Issue:** "Please upload PDF first"
- **Solution:** Upload a PDF match report before asking questions

**Issue:** Audio not working
- **Check:** Browser audio permissions
- **Try:** Click Unmute button
- **Try:** Refresh page

**Issue:** PDF download fails
- **Wait:** Generation can take 30+ seconds
- **Check:** Browser download settings
- **Try:** Try downloading again

**Issue:** Analysis takes too long
- **Normal:** Large PDFs can take 1-2 minutes
- **Check:** Internet connection is stable
- **Wait:** Be patient, processing is intensive

#### Analysis System Issues

**Issue:** Can't select league/team
- **Check:** Data exists in system
- **Try:** Create new league/team if needed
- **Refresh:** Refresh the page

**Issue:** Lineup not saving
- **Check:** All 11 positions are filled
- **Check:** Formation is selected
- **Try:** Save again

#### General Issues

**Issue:** Page not loading
- **Try:** Refresh browser (F5)
- **Try:** Clear browser cache
- **Check:** Internet connection

**Issue:** Buttons not responding
- **Try:** Refresh page
- **Check:** JavaScript is enabled
- **Try:** Different browser

**Issue:** Data not saving
- **Check:** Browser allows localStorage
- **Try:** Clear cache and try again
- **Check:** No browser extensions blocking storage

### Getting Help

1. **Check Console:**
   - Press F12 to open browser console
   - Look for error messages
   - Note error details

2. **Contact Administrator:**
   - Report the issue
   - Include error messages
   - Describe steps to reproduce

3. **System Logs:**
   - Admin can check system logs
   - Provide timestamp of issue

---

## 💡 Tips & Best Practices

### General Tips

1. **Save Frequently:**
   - Data auto-saves, but confirm important entries
   - Export data regularly as backup

2. **Use Keyboard Shortcuts:**
   - Enter to send messages
   - Tab to navigate forms
   - Escape to close modals

3. **Organize Your Data:**
   - Use consistent naming conventions
   - Group related data together
   - Regular cleanup of old entries

### Report Generator Tips

1. **CSV Preparation:**
   - Use standard CSV format
   - Include clear column headers
   - Ensure data is clean (no empty rows)

2. **Player Selection:**
   - Select specific player for focused analysis
   - Leave blank for team-wide analysis

3. **Report Review:**
   - Always review generated reports
   - Download and save important reports
   - Share reports via email if needed

### Analysis System Tips

1. **Workflow Efficiency:**
   - Complete all steps in order
   - Don't skip lineup selection
   - Verify data before proceeding

2. **Event Tracking:**
   - Pause video frequently for accuracy
   - Use consistent event categorization
   - Add notes for important events

3. **Data Export:**
   - Export analysis regularly
   - Keep backups of important analyses
   - Use consistent file naming

### AI Chat Tips

1. **PDF Quality:**
   - Use clear, readable PDF reports
   - Ensure text is selectable (not just images)
   - Multiple PDFs can be uploaded together

2. **Question Clarity:**
   - Be specific in your questions
   - Use team/player names when relevant
   - Ask follow-up questions for clarification

3. **Analysis Modes:**
   - Use "Single Match" for detailed one-game analysis
   - Use "Analysis Series" for trend analysis
   - Use "Player Report" for scouting

4. **Quick Actions:**
   - Use presets for common analysis types
   - Combine presets with custom questions
   - Experiment with different approaches

5. **PDF Downloads:**
   - Download important analyses
   - PDFs are professionally formatted
   - Share PDFs with team members

### Account Management Tips

1. **Access Control:**
   - Grant minimum necessary access
   - Review access regularly
   - Remove access when users leave

2. **Password Security:**
   - Use strong passwords (minimum 4 characters, but recommend 8+)
   - Don't share passwords
   - Change passwords periodically

3. **Role Assignment:**
   - Use "analyst" role for most users
   - Reserve "admin" for system administrators
   - Review roles regularly

---

## 📞 Support & Contact

### Getting Help

1. **User Manual:** Refer to this document first
2. **System Administrator:** Contact for access issues
3. **Technical Support:** For technical problems

### Reporting Issues

When reporting issues, include:
- **What you were trying to do**
- **What happened instead**
- **Error messages** (if any)
- **Steps to reproduce**
- **Browser and version**
- **Screenshot** (if helpful)

---

## 📝 Quick Reference Card

### Keyboard Shortcuts
- **Enter:** Send message (AI Chat)
- **Shift + Enter:** New line
- **Escape:** Close modal
- **Tab:** Next field
- **F5:** Refresh page
- **F12:** Open developer console

### File Formats
- **CSV:** Report Generator input
- **PDF:** AI Chat input, Report output
- **Excel:** Data export/import

### Common Routes
- `/dashboard` - Main dashboard
- `/report-generator` - Generate reports
- `/leagues` - Analysis system start
- `/ai-chat` - AI Chat interface
- `/custom-data` - Data manager
- `/account-management` - User management

### Color Coding
- **Red:** Primary actions, important buttons
- **Blue:** Analysis system
- **Green:** Success messages
- **Yellow/Orange:** Warnings
- **Gray:** Secondary actions

---

**Manual Version:** 1.0.0  
**Last Updated:** 2025-11-26  
**For:** Sam Tagging System v1.0

---

*This manual is continuously updated. Check for the latest version regularly.*

