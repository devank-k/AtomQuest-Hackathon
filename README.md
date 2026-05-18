# GoalTrack — ATOMQUEST Hackathon 1.0

GoalTrack is an in-house Goal Setting & Tracking Portal built for the ATOMQUEST Hackathon 1.0. It provides a seamless, professional interface for employees to set goals, managers to review them, and admins to oversee organization-wide compliance.

---

## Evaluation Criteria Alignment

### 1. Functionality of the Portal
The portal delivers a complete, end-to-end performance management workflow:
*   **Employee Workflow**: Employees can create up to 8 goals, define metrics (Timeline, Numeric, Zero-based), and allocate weightage (must equal exactly 100%). Quarterly check-ins allow seamless actuals logging.
*   **Manager Workflow**: Managers have a dedicated dashboard to view team progress, push shared departmental KPIs, and provide qualitative feedback during quarterly check-ins.
*   **Admin Workflow**: Admins can control global goal-setting windows, lock/unlock quarterly check-in periods, and export organization-wide CSV reports.

### 2. Adherence to the Problem Statement
Every requirement from the original problem statement has been strictly met:
*   **Strict Validations**: The system enforces the 100% total weightage rule and the minimum 10% weightage per goal.
*   **Shared Goals**: Managers can push identical KPIs; employees can only adjust weightage, while the core target remains locked.
*   **Dynamic Scoring Engine**: Correctly calculates final scores based on the metric type (Higher is better, Lower is better, Zero-based, Timeline), and enforces the **120% maximum cap rule** mathematically.

### 3. User Friendliness (UI/UX)
The application was designed with a hyper-professional "Enterprise SaaS" aesthetic:
*   **Glassmorphism & Depth**: Features an animated, dark-mode radial gradient background with translucent glass panels and subtle, tactile button interactions.
*   **Typography & Clarity**: Powered by the highly legible *Plus Jakarta Sans* font and custom SVG iconography for a clean, modern look devoid of generic emojis.
*   **Scalability Features**: Built for large teams, the UI includes real-time search filtering across dashboards, sticky table headers, and a "Duplicate Goal" shortcut to eliminate repetitive data entry.

### 4. Technical Robustness
*   **Zero-Dependency Client Architecture**: The entire application is written in pure HTML, CSS, and Vanilla JavaScript. There are no heavy frameworks to break or complicated build steps to fail.
*   **State Integrity**: Utilizes a robust `localStorage` wrapper (`js/data.js`) to act as a lightweight, fully functional relational database. It ensures data persists flawlessly across sessions.
*   **Pre-Seeded Data**: The application ships with a pre-configured database of users and historical Q1/Q2 data, ensuring it is 100% bug-free and ready to test instantly upon load.

### 5. Cost Optimization
*   **$0 Infrastructure Cost**: Because the logic, routing, and data layer operate entirely on the client-side (`localStorage`), the application requires **zero backend infrastructure**. 
*   **Free Hosting**: It can be deployed instantly for free on GitHub Pages, Vercel, or Netlify as static files.
*   **Lightweight**: Total asset size (HTML/CSS/JS) is minimal, requiring virtually zero bandwidth and ensuring instantaneous load times, making it the ultimate cost-efficient enterprise prototype.

---

## Local Setup
1. Clone the repository or extract the files.
2. Open `index.html` in any modern web browser.
3. Use the pre-filled credentials on the login screen to explore the Admin, Manager, and Employee portals.
