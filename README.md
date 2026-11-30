# Smart Education — SIH26207 Student Innovation

Welcome to **Smart Education**, a college student learning platform built for Smart India Hackathon problem statement **SIH26207 – Student Innovation: Smart Education**.

This platform is developed strictly with **HTML5, CSS3, and Vanilla JavaScript (ES6)** with no external frameworks or backend dependencies.

---

## 🚀 Learning Journey Workflow

The website follows this structured student journey:

```
[1. Login / Sign Up]
         ↓
[2. Select Interests & Difficulty]
         ↓
[3. Courses (Main Hub)] ──── (ANYTIME SUPPORT: AI Doubt Assistant Available Anywhere)
         ↓
[4. Course Details]
    ├── Notes (Readable study notes + Mark as Completed)
    ├── Videos (Interactive video player + Mark as Completed)
    └── Quiz (Module Evaluation)
         ↓
[5. Interactive Quiz & Results]
         ↓
[6. My Progress Tracking & Trophy]
```

---

## 🧭 Left-Side Vertical Sidebar Navigation (ChatGPT-Style Layout)

The navigation bar is a full-height vertical sidebar fixed to the left, styled in the clean, grouped arrangement of ChatGPT with the Smart Education pastel-purple aesthetic:

### **Top:**
- **Smart Education Logo & Name** (`handleBrandLogoClick()`) — Graduation cap brand icon and platform title.

### **Account:**
- **Login / Sign Up** (`screen-login`) — Dual-tab authentication with demonstration account auto-fill.
- **Select Interests** (`screen-interests`) — Multi-select topic tags and learning level selection.

### **LEARNING:**
- **Courses** (`screen-courses`) — Main learning page with personalized recommendations, live search, and filters.
- **Course Details** (`screen-course-details`) — Three tabs: Notes, Videos (working player), and Quiz, with lesson checklist.
- **Quiz** (`screen-quiz`) — Evaluation engine with dynamic JavaScript scoring and result card.
- **My Progress** (`screen-progress`) — Comprehensive stats, progress bars, enrolled courses list, and 3D trophy.

### **ANYTIME SUPPORT:**
- **AI Doubt Assistant** (`openDoubtAssistantPanel()`) — Opens as an instant chat panel on top of any learning page without leaving your current lesson, notes, video, or quiz!

### **Sidebar Bottom:**
- **User Profile Footer** (`toggleUserDropdown()`) — Shows active student name, avatar, account status, and dropdown menu.

---

## 🤖 AI Doubt Assistant Capabilities

- **Accessible Everywhere**: Available from the left sidebar under *ANYTIME SUPPORT* and via the floating button at the bottom-right corner.
- **Never Interrupts Learning**: Opens as a slide-out chat drawer directly over notes, videos, and quizzes without requiring the user to finish a course or navigate away.
- **Zero Preconditions**: Accessible anytime without restriction.
- **Predefined CS Doubts**: Instant answers for loops in C, Python syntax, stack vs queue, recursion, SQL queries, and more.
- **Quick Question Chips**: 1-click prompts for fast query resolution.

---

## 🎨 Design System & Palette

| Element | Color Code | Description |
|---|---|---|
| **Main Background** | `#F6F3FF` | Soft pastel lavender background |
| **Glass Cards** | `rgba(255,255,255,0.80)` | Frosted glass cards with soft shadows |
| **Primary Buttons** | `#7651E8` | Purple pill CTA buttons |
| **Hover State** | `#5B36D6` | Smooth hover transition (< 300ms) |
| **Headings** | `#191445` | High-contrast dark navy typography |
| **Secondary Text** | `#716D8C` | Slate-purple body text |
| **Progress Bars** | `#8B5CF6` | Vivid purple progress indicators |
| **Accent Highlights** | `#53D6C5` | Mint green highlights & checkmarks |
| **Borders** | `#E6DFFF` | Delicate purple card borders |

---

## 💻 How to Run

Double-click [`index.html`](file:///c:/Users/delis/OneDrive/Attachments/Desktop/SMART%20EDUCATION/index.html) or open it in any modern web browser.
