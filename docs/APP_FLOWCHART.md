# Arogyadhatha: Application Flowchart

This document outlines the primary user flows and navigation paths within the Arogyadhatha application.

---

### **Start: User Opens App**

1.  **Dashboard (Home Page)**
    *   **View:** Quick Access Grid, Organ Health Overview, Health Tips, "My Health Journey" tracker.
    *   **Action:** User can tap any icon to navigate directly to the respective feature page.
    *   `|`
    *   `+-->` **AI Symptom Checker**
    *   `|`   `|`
    *   `|`   `+-->` User inputs symptoms (text/voice) or selects a disease.
    *   `|`   `|`
    *   `|`   `+-->` **[AI Analysis]** -> Displays preliminary info, diet, tests, and recommended specialist.
    *   `|`       `|`
    *   `|`       `+-->` **Action: Book Appointment** -> Navigates to the Appointments page, pre-filtered for the recommended specialist.
    *   `|`
    *   `+-->` **Appointments**
    *   `|`   `|`
    *   `|`   `+-->` **Find a Doctor** Tab:
    *   `|`   `|`   `|`
    *   `|`   `|`   `+-->` User searches/filters for doctors.
    *   `|`   `|`   `|`
    *   `|`   `|`   `+-->` **Action: Book** -> Opens a multi-step booking dialog (Select time, pay fee).
    *   `|`   `|`       `|`
    *   `|`   `|`       `+-->` **Success:** Navigates to **Live OPD Status** page.
    *   `|`   `|`
    *   `|`   `+-->` **Appointments History** Tab:
    *   `|`       `|`
    *   `|`       `+-->` User views past health issues.
    *   `|`       `|`
    *   `|`       `+-->` **Action: Add/Edit/Delete Follow-up** -> Manages visits for a specific issue.
    *   `|`       `|`
    *   `|`       `+-->` **Action: AI Report Analysis** -> User uploads a report image to get an AI summary.
    *   `|`
    *   `+-->` **Live OPD Status**
    *   `|`   `|`
    *   `|`   `+-->` User tracks their token number and estimated wait time.
    d    *   `|`   `+-->` User receives live updates on the doctor's status (e.g., "Available", "In Surgery").
    *   `|`
    *   `+-->` **Diagnostics & Lab Reports**
    *   `|`   `|`
    *   `|`   `+-->` **Find a Lab** Tab -> User books diagnostic tests.
    *   `|`   `|`
    *   `|`   `+-->` **My Reports** Tab -> User views or uploads reports.
    *   `|`       `|`
    *   `|`       `+-->` **Action: AI Analysis** -> Triggers AI to summarize a selected report.
    *   `|`
    *   `+-->` **My Medicines**
    *   `|`   `|`
    *   `|`   `+-->` **My Schedule** Tab -> User tracks daily medication adherence.
    *   `|`   `|`
    *   `|`   `+-->` **Action: Get AI Diet Plan** -> Generates a diet based on conditions and medications.
    *   `|`   `|`
    *   `|`   `+-->` **Order from Pharmacy** Tab -> User uploads a prescription to order medicines from a local pharmacy.
    *   `|`
    *   `+-->` **Emergency Services**
    *   `|`   `|`
    *   `|`   `+-->` **Action: Call Ambulance** -> Initiates a direct call to 108.
    *   `|`   `|`
    *   `|`   `+-->` **Action: Share Location** -> Sends location to emergency contacts.
    *   `|`
    *   `+-->` **User Profile** -> User manages personal info, settings, and can switch between linked family accounts.

---

### **Header & Footer Navigation**

*   **Header (All Pages):** Provides persistent access to:
    *   `<- Back Button`
    *   `Global Search (Find anything in the app)`
    *   `Notifications`
    *   `User Profile Dropdown (access to Settings, Refer & Earn, Logout, etc.)`

*   **Footer (All Pages):** Provides persistent, one-tap access to the main features defined in the Quick Access grid on the dashboard.

---
