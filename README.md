# FIXTRACK – Frontend

FIXTRACK is a web-based asset maintenance management system. This repository contains the React frontend, which communicates with the Django REST API backend.

The application provides a role-based interface for reporting faulty assets, managing maintenance assignments, tracking repairs, receiving notifications, and viewing analytics.

## Features

- User authentication using JWT.
- Role-based dashboards and navigation.
- Asset listing and viewing.
- Issue reporting and management.
- Report approval and rejection.
- Technician assignment and reassignment.
- Maintenance activity recording.
- Issue resolution tracking.
- Notifications and read/unread management.
- Analytics dashboard.

## User Roles

- **Reporter:** Submit issues and track their reports.
- **Supervisor:** Review reports and assign technicians.
- **Technician:** View assignments, record maintenance, and resolve issues.
- **Administrator:** Oversee system operations.

## Technology Stack

- React
- Vite
- JavaScript
- Axios
- React Router
- React Icons
- CSS

## Backend Repository

The frontend communicates with the Django REST API:

https://github.com/phelistus003/FIXTRACK

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/phelistus003/FIXTRACK-FRONTEND.git
cd FIXTRACK-FRONTEND
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a template.

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api/
```

Make sure the Django backend is running and accessible at the configured URL.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

http://localhost:5173/

## Application Structure

```text
src/
├── assets/
├── components/
│   └── ProtectedRoute.jsx
├── context/
│   └── AuthContext.jsx
├── layouts/
│   └── DashboardLayout.jsx
├── pages/
│   ├── AnalyticsPage.jsx
│   ├── AssetsPage.jsx
│   ├── AssignmentsPage.jsx
│   ├── DashboardPage.jsx
│   ├── LoginPage.jsx
│   ├── MaintenancePage.jsx
│   ├── NotificationsPage.jsx
│   └── ReportsPage.jsx
├── services/
│   ├── api.js
│   └── authService.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Maintenance Workflow

1. A reporter submits an issue.
2. A supervisor reviews the issue.
3. The supervisor assigns a technician.
4. The technician records maintenance activities.
5. The technician resolves the issue.
6. Relevant users receive notifications and can track progress.

## Running the Full System

Run the Django backend and React frontend in separate terminals.

**Backend:**

```bash
python manage.py runserver
```

**Frontend:**

```bash
npm run dev
```

## Project Status

The core frontend pages and end-to-end maintenance workflow have been implemented and tested locally.

## Author

Developed as a software engineering project.
