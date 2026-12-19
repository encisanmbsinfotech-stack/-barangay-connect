# BarangayConnect

### A Web-Based Barangay Resident Services Portal

![React](https://img.shields.io/badge/React-UI-61DAFB)
![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E)
![CSS](https://img.shields.io/badge/CSS-Responsive-1572B6)
![Status](https://img.shields.io/badge/Status-Completed-047857)
![Type](https://img.shields.io/badge/Type-Academic%20Prototype-orange)

---

## Student Information

| Information | Details |
|---|---|
| Student Name | Nico Marlon Encisa |
| Section | 3-A |
| Subject | Web Development |
| Project Title | BarangayConnect |
| Project Type | Web-Based UI Prototype |
| Development Type | Group Project |

---

## 1. Project Overview

BarangayConnect is a responsive web-based barangay resident
services portal developed as an academic user interface
prototype using React.

The prototype demonstrates how residents can access barangay
services, browse available documents, complete simulated
document applications, track request statuses, report
community concerns, view announcements, and access resident
support information through a centralized digital platform.

The system focuses on user interface design, accessibility,
responsive layouts, reusable components, and interactive
navigation.

All resident information, transactions, announcements,
locations, and records used in the prototype are fictional
and intended exclusively for academic demonstration.

---

## 2. Project Objectives

- Provide a centralized interface for barangay resident services.
- Demonstrate a simplified document application process.
- Present illustrative document request tracking.
- Demonstrate community concern reporting and tracking.
- Provide accessible barangay announcements and information.
- Maintain a consistent and responsive user interface.
- Demonstrate reusable React components and organized code.
- Provide a complete clickable user flow with simulated outcomes.

---

## 3. System Features

### Public Portal

- Public landing page
- Barangay service information
- Community announcements
- Service process overview
- Simulated resident login

### Resident Dashboard

- Personalized resident welcome banner
- Request statistics
- Quick service navigation
- Recent document requests
- Community updates
- Barangay office information

### Document Services

The prototype provides three illustrative document services:

- Barangay Clearance
- Certificate of Residency
- Certificate of Indigency

Each service includes sample requirements, estimated fees,
processing information, and access to a simulated application.

### Document Application

- Pre-filled fictional resident information
- Document purpose selection
- Number of copies selection
- Illustrative fee calculation
- Sample data autofill
- Form validation
- Declaration checkbox
- Application review
- Simulated confirmation
- Temporary request tracking preview

### My Requests

- Fictional document request history
- Request statistics
- Search functionality
- Status and document filters
- Request details
- Illustrative status timelines

### Community Concerns

- Concern category selection
- Simulated concern submission form
- Sample data autofill
- Form validation
- Concern review
- Simulated confirmation
- Temporary concern tracking preview
- Fictional concern history
- Search and category filters
- Concern details and status timelines

### Barangay Announcements

- Featured announcements
- Announcement cards
- Search functionality
- Category filters
- Announcement details
- Related announcements
- Barangay office information

### My Profile

- Fictional resident information
- Residency information
- Account information
- Privacy and security information
- Quick access links

### Help and Support

- Frequently asked questions
- FAQ search
- Category filtering
- Expandable FAQ answers
- Service guides
- Barangay office information
- Privacy information

### Resident Navigation

- Responsive sidebar
- Mobile navigation
- Notification dropdown
- Simulated notification read status
- Profile dropdown
- Simulated logout

---

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| Vite | Development server and build tool |
| JavaScript | Application logic and interactions |
| CSS | Styling and responsive layouts |
| React Router DOM | Client-side navigation |
| Lucide React | Interface icons |
| ESLint | Source code quality checking |
| Git | Version control |
| GitHub | Source code repository |

---

## 5. Installation and Running Instructions

### Prerequisites

Before running the prototype, ensure that the following
software is installed:

- Node.js (version 24 recommended)
- npm
- Git, if cloning the repository
- A modern web browser

### Step 1: Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/encisanmbsinfotech-stack/-barangay-connect.git
```

Alternatively, download the repository source files
from GitHub.

### Step 2: Open the Project Directory

```bash
cd barangay-connect
```

### Step 3: Install Dependencies

```bash
npm ci
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open the Prototype

Open the local address displayed in the terminal.

The default development address is:

```text
http://localhost:5173/
```

---

## 6. Demonstration Account

Use the following fictional credentials to access
the resident portal:

| Field | Demonstration Value |
|---|---|
| Resident ID | RES-DEMO-001 |
| Password | Demo1234 |
| Resident Name | Demo Resident |
| Barangay | Barangay Malaya |

These credentials are intended for UI simulation only.

The prototype does not implement real authentication,
authorization, or account security.

---

## 7. Functional Requirement-to-Screen Checklist

The following checklist maps the implemented functional
requirements to their corresponding prototype screens,
components, and interactive sections.

| Status | ID | Functional Requirement | Corresponding Screen or Section | Route |
|---|---|---|---|---|
| [x] | FR-01 | Access the public barangay portal | Home Page | `/` |
| [x] | FR-02 | Browse public service information | Home - Services Section | `/#services` |
| [x] | FR-03 | View public announcements | Home - Announcements Section | `/#announcements` |
| [x] | FR-04 | View the service process overview | Home - How It Works Section | `/#how-it-works` |
| [x] | FR-05 | Simulate resident login | Resident Login | `/login` |
| [x] | FR-06 | View resident service overview | Resident Dashboard | `/dashboard` |
| [x] | FR-07 | View request statistics | Dashboard - Statistics Cards | `/dashboard` |
| [x] | FR-08 | Access quick service links | Dashboard - Quick Actions | `/dashboard` |
| [x] | FR-09 | View recent requests | Dashboard - Recent Requests | `/dashboard` |
| [x] | FR-10 | View community updates | Dashboard - Community Updates | `/dashboard` |
| [x] | FR-11 | Browse available document services | Document Services | `/services` |
| [x] | FR-12 | View document requirements and fees | Document Service Cards | `/services` |
| [x] | FR-13 | Complete a Barangay Clearance application | Document Application Form | `/services/request/barangay-clearance` |
| [x] | FR-14 | Complete a Certificate of Residency application | Document Application Form | `/services/request/certificate-of-residency` |
| [x] | FR-15 | Complete a Certificate of Indigency application | Document Application Form | `/services/request/certificate-of-indigency` |
| [x] | FR-16 | Populate fictional application data | Application Form - Sample Data | `/services/request/:documentId` |
| [x] | FR-17 | Calculate illustrative document fees | Application Summary | `/services/request/:documentId` |
| [x] | FR-18 | Validate required application information | Document Application Form | `/services/request/:documentId` |
| [x] | FR-19 | Review application information | Application Review | `/services/request/:documentId` |
| [x] | FR-20 | View simulated application confirmation | Request Confirmation | `/services/request/:documentId` |
| [x] | FR-21 | Track a simulated document application | Request Tracking Preview | `/requests` |
| [x] | FR-22 | View fictional document request history | My Requests | `/requests` |
| [x] | FR-23 | Search and filter document requests | Request Filters | `/requests` |
| [x] | FR-24 | View document request details | Request Details | `/requests?request=:id` |
| [x] | FR-25 | View illustrative request progress | Request Status Timeline | `/requests?request=:id` |
| [x] | FR-26 | Browse community concern categories | Community Concerns | `/concerns` |
| [x] | FR-27 | View recent community concerns | Recent Concerns Section | `/concerns` |
| [x] | FR-28 | Complete a simulated concern report | Concern Submission Form | `/concerns/submit` |
| [x] | FR-29 | Populate fictional concern information | Concern Form - Sample Data | `/concerns/submit` |
| [x] | FR-30 | Validate required concern information | Concern Submission Form | `/concerns/submit` |
| [x] | FR-31 | Review concern information | Concern Review | `/concerns/submit` |
| [x] | FR-32 | View simulated concern confirmation | Concern Confirmation | `/concerns/submit` |
| [x] | FR-33 | Track a simulated concern | Concern Tracking Preview | `/concerns` |
| [x] | FR-34 | View fictional concern history | My Concern History | `/concerns/history` |
| [x] | FR-35 | Search and filter concern records | Concern Filters | `/concerns/history` |
| [x] | FR-36 | View concern details | Concern Details | `/concerns/history?concern=:id` |
| [x] | FR-37 | View illustrative concern progress | Concern Status Timeline | `/concerns/history?concern=:id` |
| [x] | FR-38 | Browse barangay announcements | Announcements | `/announcements` |
| [x] | FR-39 | Search and filter announcements | Announcement Filters | `/announcements` |
| [x] | FR-40 | View announcement details | Announcement Details | `/announcements?announcement=:id` |
| [x] | FR-41 | View related announcements | Related Announcements Section | `/announcements?announcement=:id` |
| [x] | FR-42 | View fictional resident information | My Profile | `/profile` |
| [x] | FR-43 | View residency and account information | Profile Information Sections | `/profile` |
| [x] | FR-44 | Access frequently asked questions | Help and Support | `/help` |
| [x] | FR-45 | Search and filter FAQs | FAQ Search and Categories | `/help` |
| [x] | FR-46 | Expand and collapse FAQ answers | FAQ Accordion | `/help` |
| [x] | FR-47 | Access resident service guides | Service Guides | `/help` |
| [x] | FR-48 | View barangay office information | Help and Support - Office Information | `/help` |
| [x] | FR-49 | Navigate between resident modules | Resident Sidebar | Resident Portal |
| [x] | FR-50 | Access mobile navigation | Responsive Sidebar | Resident Portal |
| [x] | FR-51 | View sample notifications | Notification Dropdown | Resident Topbar |
| [x] | FR-52 | Simulate marking notifications as read | Notification Dropdown | Resident Topbar |
| [x] | FR-53 | Access resident account options | Profile Dropdown | Resident Topbar |
| [x] | FR-54 | Simulate resident logout | Logout Navigation | Resident Portal |

**Legend:** `[x]` indicates that the corresponding
user interface feature has been implemented.

All submission, tracking, login, logout, and notification
interactions are simulations for academic demonstration.

Route parameters such as `:documentId` and `:id` represent
the selected fictional document or record.

---

## 8. Main User Flow

### Primary Flow: Barangay Clearance Application

```text
Public Home Page
        |
        v
Simulated Resident Login
        |
        v
Resident Dashboard
        |
        v
Document Services
        |
        v
Select Barangay Clearance
        |
        v
Complete Application Form
        |
        v
Review Application
        |
        v
Simulated Confirmation
        |
        v
Track My Request
        |
        v
Pending Review Status
```

This flow demonstrates a complete clickable interaction
from initial portal access to a simulated application outcome.

### Secondary Flow: Community Concern Reporting

```text
Resident Dashboard
        |
        v
Community Concerns
        |
        v
Select Concern Category
        |
        v
Complete Concern Form
        |
        v
Review Concern
        |
        v
Simulated Confirmation
        |
        v
Track My Concern
        |
        v
Concern Submitted Status
```

---

## 9. Project Structure

```text
barangay-connect/
|
|-- public/
|   |-- favicon.svg
|
|-- src/
|   |-- components/
|   |-- data/
|   |-- layouts/
|   |-- pages/
|   |-- styles/
|   |-- App.jsx
|   |-- App.css
|   |-- index.css
|   |-- main.jsx
|
|-- .gitignore
|-- eslint.config.js
|-- index.html
|-- package.json
|-- package-lock.json
|-- vite.config.js
|-- README.md
```

### Directory Responsibilities

| Directory | Responsibility |
|---|---|
| `public/` | Public application assets |
| `src/components/` | Reusable interface components |
| `src/data/` | Fictional records and demonstration data |
| `src/layouts/` | Shared resident portal layouts |
| `src/pages/` | Main application screens |
| `src/styles/` | Component and page styling |

---

## 10. Responsive Design

BarangayConnect is designed to support different
screen sizes, including:

- Mobile phones
- Tablets
- Laptops
- Desktop computers

Responsive verification was performed using browser
developer tools at viewport widths of 320px, 375px,
430px, 768px, 1024px, 1366px, and 1920px.

The interface uses responsive grids, flexible layouts,
mobile navigation, readable forms, and horizontally
scrollable record tables where appropriate.

---

## 11. Testing and Quality Assurance

The prototype underwent manual interface and
functional verification during development.

| Testing Activity | Result |
|---|---|
| Public Portal Navigation | Passed |
| Simulated Login | Passed |
| Resident Navigation | Passed |
| Document Application Flow | Passed |
| Document Request Tracking | Passed |
| Community Concern Reporting | Passed |
| Concern Tracking | Passed |
| Announcement Navigation | Passed |
| Resident Profile | Passed |
| Help and Support | Passed |
| Responsive Layout Testing | Passed |
| ESLint Validation | Passed |
| Production Build | Passed |
| Production Preview | Passed |

### Run ESLint

```bash
npm run lint
```

### Generate Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

The default production preview address is:

```text
http://localhost:4173/
```

---

## 12. Prototype Scope and Limitations

BarangayConnect is an academic user interface prototype,
not a production-ready barangay management system.

The following limitations are intentional:

- No database integration.
- No backend server.
- No external API integration.
- No real authentication or authorization.
- No permanent transaction storage.
- No actual document issuance.
- No real payment processing.
- No actual concern submission to government offices.
- No administrative approval processing.
- No barangay staff or administrator portal.

Application and concern submissions demonstrate
temporary simulated outcomes.

All request histories, concern histories, notifications,
resident information, and announcements are based on
fictional demonstration data.

---

## 13. Privacy and Academic Disclaimer

BarangayConnect was developed exclusively for academic
and educational purposes.

The prototype does not represent an official government
website or an operational barangay information system.

All names, resident identification numbers, addresses,
transactions, locations, and other sample records are
fictional.

No real resident records or confidential government
information are collected, processed, or stored.

---

## 14. Developer

**Nico Marlon Encisa, Lester Soriano, Salic Mamao, John Vilmar Amarille, Rodel Estorco**

Web Development Student

**Section: 3-A** YOUR SECTION

Group Academic Project

---

### BarangayConnect

*Barangay Services, Closer to You.*

Developed for academic demonstration purposes.