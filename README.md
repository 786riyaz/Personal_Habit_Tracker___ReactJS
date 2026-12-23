<h1 align="center">Personal Activity Tracker</h1>

<p align="center">
  An installable, offline-capable web application for daily routines, weekly commitments and to-do lists.<br />
  No account, no server: your data stays in your browser.
</p>

<p align="center">
  <a href="https://786riyaz.github.io/Personal_Habit_Tracker___ReactJS/"><b>Live Demo</b></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite 7" />
  <img src="https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white" alt="React Router 7" />
  <img src="https://img.shields.io/badge/PWA-offline_ready-5A0FC8?logo=pwa&logoColor=white" alt="PWA" />
  <img src="https://img.shields.io/badge/GitHub_Actions-Pages-2088FF?logo=githubactions&logoColor=white" alt="GitHub Actions" />
</p>

<p align="center"><img src="00_UT/01_Activity_Tracker_Purple_Theme.png" width="90%" alt="Activity Tracker" /></p>

## Table of Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Architectural Decisions](#architectural-decisions)
- [Frontend Architecture](#frontend-architecture)
- [Data Storage and Schema](#data-storage-and-schema)
- [Progressive Web App](#progressive-web-app)
- [Security and Privacy](#security-and-privacy)
- [Error Handling and Validation](#error-handling-and-validation)
- [Performance](#performance)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Code Quality](#code-quality)
- [Developer](#developer)

## Overview

Personal Activity Tracker brings a structured daily routine, weekday-specific activities and a categorised to-do list into one interface. Users tick off activities for any date, review past performance in a dashboard and a month grid, and tailor the routine to their own schedule.

The application is a client-side single-page application. It starts with a ready-made routine of 25 daily and 13 weekly activities, all of which can be removed or extended. It is deployed as static files and can be installed on desktop and mobile devices.

## Screenshots

### Themes

<table>
  <tr>
    <td width="33%" align="center" valign="top"><img src="00_UT/01_Activity_Tracker_Purple_Theme.png" width="100%" alt="Purple" /><br /><sub><b>Purple</b></sub></td>
    <td width="33%" align="center" valign="top"><img src="00_UT/01_Activity_Tracker_Black_Theme.png" width="100%" alt="Dark" /><br /><sub><b>Dark</b></sub></td>
    <td width="33%" align="center" valign="top"><img src="00_UT/01_Activity_Tracker_White_Theme.png" width="100%" alt="Light" /><br /><sub><b>Light</b></sub></td>
  </tr>
</table>

### Tracking and Planning

<table>
  <tr>
    <td width="50%" align="center" valign="top"><img src="00_UT/02_Activity_Tracker_Task_Marking.png" width="100%" alt="Marking activities" /><br /><sub><b>Marking activities</b></sub></td>
    <td width="50%" align="center" valign="top"><img src="00_UT/03_To_Do_List.png" width="100%" alt="To-do list" /><br /><sub><b>To-do list</b></sub></td>
  </tr>
</table>

### Review and Insights

<table>
  <tr>
    <td width="50%" align="center" valign="top"><img src="00_UT/04_Dashboard_Page_Review.png" width="100%" alt="Dashboard review" /><br /><sub><b>Dashboard review</b></sub></td>
    <td width="50%" align="center" valign="top"><img src="00_UT/05_Month_View.png" width="100%" alt="Month view" /><br /><sub><b>Month view</b></sub></td>
  </tr>
</table>

### Configuration

<table>
  <tr>
    <td width="50%" align="center" valign="top"><img src="00_UT/05_Setup_Page_Daily_Task.png" width="100%" alt="Daily activity setup" /><br /><sub><b>Daily activity setup</b></sub></td>
    <td width="50%" align="center" valign="top"><img src="00_UT/05_Setup_Page_Weekly_Task.png" width="100%" alt="Weekly activity setup" /><br /><sub><b>Weekly activity setup</b></sub></td>
  </tr>
</table>

### Installed Application

<table>
  <tr>
    <td width="33%" align="center" valign="top"><img src="00_UT/06_PWA_Installation.png" width="100%" alt="Installation" /><br /><sub><b>Installation</b></sub></td>
    <td width="33%" align="center" valign="top"><img src="00_UT/07_PWA_Tracker.png" width="100%" alt="Tracker" /><br /><sub><b>Tracker</b></sub></td>
    <td width="33%" align="center" valign="top"><img src="00_UT/07_PWA_ToDo.png" width="100%" alt="To-do list" /><br /><sub><b>To-do list</b></sub></td>
  </tr>
</table>

### Backup and Restore

<table>
  <tr>
    <td width="50%" align="center" valign="top"><img src="00_UT/08_Expot_Data.png" width="100%" alt="Export" /><br /><sub><b>Export</b></sub></td>
    <td width="50%" align="center" valign="top"><img src="00_UT/09_Import_Data.png" width="100%" alt="Import" /><br /><sub><b>Import</b></sub></td>
  </tr>
</table>

## Key Features

| Area | Capabilities |
| --- | --- |
| Tracker | Daily checklist, weekday-based weekly checklist, date navigation, completion counters |
| To-Do | Tasks in five categories, completion toggle, deletion |
| Dashboard | History by date, completion percentage, done and missed detail |
| Month View | Day-by-day completion grid for any month |
| Setup | Add and remove activities, edit daily name, category and time |
| Personalisation | Purple, Dark and Light themes |
| Data | JSON export and import |
| Platform | Installable, offline support |

The header also provides a **Download App** link to the [companion mobile app release](https://github.com/786riyaz/React_Native___Projects/releases/tag/Habit_Tracker_1).

## Technology Stack

| Layer | Technology |
| --- | --- |
| UI library | React 19 |
| Routing | React Router 7 (`HashRouter`) |
| Build tool | Vite 7 with `@vitejs/plugin-react` |
| Language | JavaScript (ES modules, JSX) |
| Styling | Plain CSS with custom properties |
| Persistence | Web Storage API (`localStorage`) |
| Offline support | Service Worker, Cache Storage, Web App Manifest |
| Linting | ESLint 9 |
| CI/CD | GitHub Actions, GitHub Pages |

## System Architecture

All application logic runs in the browser. GitHub Pages serves the static build, and the service worker caches it for offline use.

```mermaid
flowchart LR
    Dev[Push to main] --> CI[GitHub Actions build]
    CI --> Pages[GitHub Pages]
    Pages --> SW[Service Worker]
    subgraph Browser
        SW <--> Cache[(Cache Storage)]
        SW --> UI[React application]
        UI <--> LS[(localStorage)]
        UI <--> File[JSON backup file]
    end
```

## Architectural Decisions

| Decision | Rationale |
| --- | --- |
| Client-only design | No sign-up, hosting cost or server maintenance, and personal data stays on the device |
| Hash-based routing | Deep links and refreshes work on static hosting without rewrite rules |
| State held in `App` | A single source of truth shared by Tracker, Dashboard, Month View and Setup, without a state library |
| Self-contained To-Do module | Tasks have their own state and storage key, independent of activity tracking |
| Build-time service worker | A small Vite plugin generates the precache list, with no extra dependencies |
| Relative manifest paths | Installation works under the GitHub Pages repository sub-path |

## Frontend Architecture

### Component Hierarchy

```mermaid
flowchart TD
    Main[main.jsx: HashRouter] --> App
    App --> Navbar
    App --> Tracker
    App --> Todo[ToDo]
    App --> Dashboard
    App --> MonthView
    App --> Setup
    Tracker --> Pill[CategoryPill]
    Dashboard --> Pill
    MonthView --> Pill
    Setup --> Pill
```

### Routes

| Route | Component | Purpose |
| --- | --- | --- |
| `#/` | `Tracker` | Record activities for a date |
| `#/todo` | `ToDo` | Manage tasks |
| `#/dashboard` | `Dashboard` | Review history |
| `#/month-view` | `MonthView` | Monthly grid |
| `#/setup` | `Setup` | Configure activities |

Unknown routes redirect to the Tracker.

### State and Data Flow

```mermaid
sequenceDiagram
    actor User
    participant Tracker
    participant App
    participant Storage as localStorage
    User->>Tracker: Tick an activity
    Tracker->>App: updateDayStatus(type, name, value)
    App->>App: Update history for selected date
    App->>Storage: Save activity_history
    App-->>Tracker: Re-render counters and rows
```

On first load, `App` reads saved data. If no activities are stored, it loads the default routine. An `initialized` flag prevents empty initial state from overwriting saved data. Each later state change is persisted by a dedicated effect.

### Feature Implementation

**Tracker.** Shows every daily activity and those weekly activities whose `days` include the selected weekday. The **D** and **W** counters reflect completed and scheduled items. Users can step by day, choose a date or return to today.

**Dashboard.** Lists dates with recorded history, newest first. The progress circle for a selected date is the number of completed activities divided by all configured daily and weekly activities.

**Month View.** Builds one column per day of the chosen month and separate tables for daily and weekly activities. Each cell is *done*, *not done* (the date has a record) or *empty* (no record). The activity column stays fixed while scrolling.

**Setup.** Daily activities are sorted by time, with untimed entries last. Edits to category and time are stored as per-activity overrides. Weekly activities require a name and at least one weekday.

**To-Do.** Tasks are grouped into Learning, Notes, Doubt, Work and Personal, each with a task count.

**Themes.** The header button cycles Light, Dark and Purple by switching a class on `<body>`, which changes the CSS custom properties. Purple is the default.

<details>
<summary><b>Activity categories</b></summary>

Salah, Health, Islamic Learning, Programming, Learning, Work, Aptitude, English / Interview, Family &amp; Social, Life Skills, Personal, Reflection / Night, Other / Custom.

Each category has its own icon and colour, defined in `activityConfig.js`.

</details>

## Data Storage and Schema

The browser's `localStorage` is the application's data store.

| Key | Content |
| --- | --- |
| `activities` | Configured daily and weekly activities |
| `activity_history` | Completion records by date |
| `activity_meta` | Category and time overrides |
| `personal-tracker-todos` | To-do tasks |
| `theme` | `light`, `dark` or `purple` |

```mermaid
erDiagram
    ACTIVITY ||--o{ COMPLETION : "recorded by name"
    ACTIVITY ||--o| OVERRIDE : "customised by name"
    ACTIVITY {
        string name
        array days "weekly only"
    }
    COMPLETION {
        string date "YYYY-MM-DD"
        boolean done
    }
    OVERRIDE {
        string category
        string time "HH:mm"
    }
```

<details>
<summary><b>JSON structures</b></summary>

`activities`

```json
{
  "daily": ["Fajr Salah", "Work Session 1"],
  "weekly": [{ "name": "Habit Tracking Review", "days": ["Sun"] }]
}
```

`activity_history`

```json
{
  "2026-12-22": {
    "daily": { "Fajr Salah": true },
    "weekly": {}
  }
}
```

`activity_meta`

```json
{
  "Work Session 1": { "category": "Work", "time": "10:00" }
}
```

`personal-tracker-todos`

```json
[
  {
    "id": 1797900000000,
    "task": "Revise React hooks",
    "category": "Learning",
    "completed": false,
    "createdAt": "2026-12-22T00:40:00.000Z"
  }
]
```

</details>

Activity names act as identifiers, so completion history is linked to the name in use when it was recorded.

### Backup and Restore

**Export** downloads `activity_backup.json` containing `activities`, `history`, `customMeta` and an `exportedAt` timestamp. **Import** replaces the current activities, history and overrides with the file's contents. To-do tasks and the theme preference are not part of the backup.

## Progressive Web App

| Component | Implementation |
| --- | --- |
| Manifest | `public/manifest.webmanifest`: standalone display, 192 px, 512 px and maskable icons |
| Service worker | Generated as `dist/sw.js` by `pwa-plugin.js` |
| Registration | `src/main.jsx`, production builds only |
| Cache versioning | Cache name derived from a SHA-256 hash of the build |

| Request | Strategy |
| --- | --- |
| Page navigation | Network first, cached `index.html` when offline |
| Other files within the app scope | Cache first, network fallback |

A new service worker activates immediately and removes this application's earlier caches.

**Installing**

- **Android and desktop (Chrome, Edge):** choose *Install app* from the address bar or browser menu.
- **iPhone and iPad:** open the site in Safari, tap *Share*, then *Add to Home Screen*.

## Security and Privacy

- The application has no accounts or authentication, and does not send user data to a server.
- Data is stored unencrypted in the browser profile. Anyone with access to that profile can read it, and clearing site data removes it.
- React escapes user-entered text when rendering.
- The external app link uses `rel="noopener noreferrer"`.
- The service worker handles only `GET` requests within its own scope.
- The deployment workflow declares limited permissions: read contents, write Pages and request an identity token.

## Error Handling and Validation

| Scenario | Behaviour |
| --- | --- |
| Empty activity or task name | Ignored |
| Duplicate name when adding | Not added |
| Weekly activity without a weekday | Not added |
| Backup file that is not valid JSON | "Invalid backup file." message |
| Invalid saved theme | Falls back to Purple |
| To-do storage read or write failure | Caught and logged |
| Service worker registration failure | Caught and logged; the app continues online |

## Performance

- Production JavaScript is about 90 KB and CSS about 5 KB when gzipped.
- `useMemo` caches the sorted activity list, month days and dashboard progress.
- Hashed build assets and icons are precached for fast repeat visits.

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # Build and deploy pipeline
├── 00_UT/                         # Application screenshots
├── public/
│   ├── icons/                     # Application icons
│   └── manifest.webmanifest
├── src/
│   ├── styles/ToDo.css
│   ├── App.jsx                    # State, persistence, routes, header
│   ├── Tracker.jsx
│   ├── ToDo.jsx
│   ├── Dashboard.jsx
│   ├── MonthView.jsx
│   ├── Setup.jsx
│   ├── Navbar.jsx
│   ├── CategoryPill.jsx
│   ├── ActivityForm.jsx           # Auxiliary component
│   ├── ActivityList.jsx           # Auxiliary component
│   ├── ActivityItem.jsx           # Auxiliary component
│   ├── activityConfig.js          # Categories and default routine
│   ├── styles.css
│   └── main.jsx                   # Entry point
├── eslint.config.js
├── index.html
├── package.json
├── pwa-plugin.js                  # Service worker generator
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

No environment variables or external services are required.

### Production Build

From the project root:

```bash
npm i
npm run build
npm start
```

Open `http://localhost:4173/Personal_Habit_Tracker___ReactJS/`.

### Development

```bash
npm i
npm run dev
```

Open the URL printed by Vite. The service worker is active only in production builds.

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm start` / `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Deployment

The workflow in `.github/workflows/deploy.yml` runs on every push to `main` and can also be started manually.

**Live application:** [https://786riyaz.github.io/Personal_Habit_Tracker___ReactJS/](https://786riyaz.github.io/Personal_Habit_Tracker___ReactJS/)

```mermaid
flowchart LR
    A[Checkout] --> B[Node.js 22] --> C[npm ci] --> D[npm run build] --> E[Upload dist] --> F[Deploy to Pages]
```

The `base` value in `vite.config.js` is `/Personal_Habit_Tracker___ReactJS/` and must match the repository name. In the repository settings, the Pages source is **GitHub Actions**.

## Code Quality

ESLint 9 is configured with the recommended JavaScript, React Hooks and React Refresh rules:

```bash
npm run lint
```

## Developer

Developed by [**786riyaz**](https://github.com/786riyaz).
