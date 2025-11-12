# Arogyadhatha: Complete User Guide & Workflow

## 1. Introduction

This document provides a comprehensive guide to the Arogyadhatha application. It details the functionality of each page, the purpose of every major button, and the end-to-end workflow for a typical user.

---

## 2. Core Navigation

The app is built around a central dashboard and a persistent bottom navigation bar for quick access to key features.

-   **Dashboard (Home):** The main landing page with an overview and shortcuts to all modules.
-   **Bottom Navigation Bar:** Provides one-tap access to the most frequently used sections like `Home`, `AI Symptom Checker`, `Appointments`, `Diagnostics`, and `Medicines`.
-   **Top Header:** Contains a back button (on inner pages), the app title, a global search, notification alerts, and a user profile dropdown.

---

## 3. Page-by-Page Workflow

### 3.1. Dashboard (`/`)

-   **Purpose:** To provide a quick, at-a-glance summary of the user's health and immediate access to all app features.
-   **Workflow:**
    1.  User lands here after logging in.
    2.  They can view the **Organ Health Overview**, a color-coded summary of their organ status based on recent reports.
        -   **Button:** Clicking any organ (e.g., "Heart") opens a **Dialog Box** with detailed information, including related test results and AI-driven diet recommendations.
    3.  The **Quick Access Grid** contains icons for every feature.
        -   **Button:** Tapping an icon (e.g., "Appointments") navigates the user directly to that page.
    4.  The **Health Tips Carousel** displays rotating banners with app updates and health advice.
    5.  The **Medicine Assistance** section provides direct links to the AI Medicine Assistant and Pharmacist Consultation.

### 3.2. AI Symptom Checker (`/symptom-checker`)

-   **Purpose:** To allow users to get preliminary, AI-powered analysis of their symptoms or learn about specific diseases.
-   **Workflow:**
    1.  User can either type their symptoms (e.g., "fever and headache") into the **Textarea** or select from a list of **Common Topics**.
    2.  **Button: `Get AI Analysis`**:
        -   Triggers an AI flow that analyzes the input.
        -   The results are displayed, showing a potential condition, first-aid advice, recommended diet, potential tests, and the correct specialist to consult.
    3.  **Button: `Book Appointment`** (in results):
        -   If a specialist is recommended (e.g., "Cardiologist"), this button navigates the user to the **Appointments** page, pre-filtered to show only doctors of that specialty.

### 3.3. Appointments (`/appointments`)

-   **Purpose:** A dual-function module to find and book new appointments, and to view and manage past medical history.
-   **Workflow (`Find a Doctor` Tab):**
    1.  User can search for doctors by name, hospital, or specialty using the **Search Bar**.
    2.  They can filter by **Hospital** or click on a **Department** icon to see a list of relevant doctors.
    3.  Each **Doctor Card** displays the doctor's name, specialty, experience, and consultation fee.
        -   **Button: `View Profile`**: Opens a dialog with more details about the doctor.
        -   **Button: `Book`**: Initiates the booking process. This opens a multi-step **Booking Dialog**.
            -   **Step 1: Consultation Type**: User chooses `Online` or `Offline`. If the doctor offers only one, this step is skipped.
            -   **Step 2: Reason for Visit**: User types a new problem or selects a follow-up for an existing one.
            -   **Step 3: Select Time**: User picks an available date and time slot.
            -   **Step 4 & 5: Payment**: User confirms payment details and completes the booking.
        -   Upon completion, the user is navigated to the **Live OPD Status** page.
    -   **Workflow (`Appointments History` Tab):**
        1.  This tab displays a chronological, collapsible list of the user's past health issues (e.g., "Typhoid Fever," "Liver Cirrhosis").
        2.  **Button: `Add Follow-up`**: Opens a form to add a new visit, prescription, or report to an existing health issue.
        3.  Within each issue, users can see all follow-up visits.
            -   **Button: `View Details`**: Expands the follow-up entry to show a detailed summary, prescribed medicines, and lab reports.
            -   **Button: `Upload`**: Opens a dialog to upload a new prescription or lab report image for that specific follow-up.
            -   **Button: `Edit` / `Delete`**: Allows modification or removal of a follow-up entry.
            -   **Button: `AI Analysis` (on reports)**: Triggers an AI analysis of the report content, summarizing it in simple terms.

### 3.4. Live OPD Status (`/opd-queue`)

-   **Purpose:** To provide real-time updates for a patient's booked appointment, reducing wait-time anxiety.
-   **Workflow:**
    1.  The page displays the user's **Token Number** and the token currently being served by the doctor.
    2.  It shows the doctor's live status (e.g., "Available", "In Surgery", "Running 15 mins late").
    3.  An estimated wait time is displayed.
    4.  **`Chat with Clinic`** feature allows for quick, non-urgent communication with the reception staff.
    5.  For online consultations, this page becomes the **Video Call** interface.

### 3.5. Diagnostics & Lab Reports (`/lab-reports`)

-   **Purpose:** To find diagnostic labs and manage all personal medical reports.
-   **Workflow (`Find a Lab` Tab):**
    1.  User can search and filter labs by name, location, or test category.
    2.  **Button: `Book Now`**: Books a specific test at the selected lab.
-   **Workflow (`My Reports` Tab):**
    1.  Displays a chronologically grouped list of all past reports.
    2.  **Button: `Upload New Report`**: Opens a form to add a new report with its details.
    3.  **Button: `View`**: Opens a dialog to view the report image.
    4.  **Button: `AI Analysis`**: Triggers the AI to analyze the report and provide a simplified summary of findings.

### 3.6. My Medicines (`/medicines`)

-   **Purpose:** To manage medication schedules, track adherence, and order refills.
-   **Workflow (`My Schedule` Tab):**
    1.  Displays a list of currently prescribed medicines with dosage and timings.
    2.  **Buttons: `Taken` / `Missed`**: User taps these to log their adherence for each dose reminder.
    3.  **Button: `Add Medicine`**: Opens a form to add a new medication to the schedule.
    4.  **Button: `Get AI Diet Plan`**: Opens a dialog that uses AI to generate a personalized diet plan based on the user's active conditions and medications.
-   **Workflow (`Order from Pharmacy` Tab):**
    1.  User browses a list of local pharmacies.
    2.  **Button: `Order Now`**: Opens a dialog where the user can upload a prescription image and chat with the pharmacist to confirm the order and make a payment.

### 3.7. Emergency Services (`/emergency`)

-   **Purpose:** To provide one-tap access to critical services in an emergency.
-   **Workflow:**
    1.  **Button: `CALL AMBULANCE`**: Immediately initiates a phone call to the local emergency number (108).
    2.  **Button: `Share My Location`**: Opens the phone's native sharing options to send a pre-formatted message with the user's live location to emergency contacts.
    3.  A **Critical Information** card displays the user's name, blood group, and emergency contact number for quick reference.

### 3.8. Profile & Settings (`/profile`, `/settings`)

-   **Purpose:** To manage personal information, app preferences, and account settings.
-   **Workflow:**
    1.  The **Profile** page displays user details like name, contact info, and address.
        -   **Button: `Edit`** (Pencil Icon): Opens a dialog to modify personal information and upload a new profile picture.
    2.  The **Settings** page provides options to:
        -   **Button: `Change Password`**
        -   **Button: `Manage Notifications`**
        -   **Button: `Export My Data`**: Downloads all user data as a file.
        -   **Button: `Delete Account`**
        -   **Toggle Switch:** Change the app's visual theme (Light/Dark mode).

---

## 4. End-to-End User Journey Example

1.  **Symptom to Consultation:**
    -   A user feels unwell and opens the **AI Symptom Checker**.
    -   They type "sharp chest pain and shortness of breath."
    -   The AI analysis suggests a "Possible Cardiac Issue" and recommends consulting a **"Cardiologist."**
    -   The user clicks **"Book Appointment."**
    -   They are taken to the **Appointments** page, which is already filtered to show only Cardiologists.
    -   They choose a doctor, complete the booking, and are directed to the **OPD Queue** page to track their appointment.

2.  **Managing Chronic Illness:**
    -   A user with "Liver Cirrhosis" opens the **Appointments History**.
    -   They expand the "Liver Cirrhosis" section to review their entire treatment history.
    -   They click **"Upload"** on their latest follow-up to add a new `Liver Function Test` report.
    -   They then go to the **My Medicines** page to ensure their medication schedule (`Lactulose`, `Rifaximin`) is up to date.
    -   Finally, they use the **AI Diet Plan** feature to get a diet suitable for their condition.