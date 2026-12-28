# Scheduler

A simple, responsive appointment manager that runs entirely in the browser. Create, search, filter, edit, complete, cancel and delete appointments, with instant feedback and native browser reminders. No back-end required.

## Features

- List appointments ordered by the closest date and time, with status badges (Pending, Completed, Canceled)
- Filter by status and search by title or client name, with a friendly empty state
- Create and edit appointments with validation (no past dates, no time conflicts)
- Quick actions on each card: complete, cancel, edit and delete (with confirmation)
- Toast feedback for every action
- Data persisted in Local Storage under a versioned key, with safe reading of corrupted data
- Browser notifications for appointments starting in the next 15 minutes, plus a test button
- English and Portuguese (pt-BR) interface, with the language saved in Local Storage

## Tech stack

| Technology                | Purpose                                  |
| ------------------------- | ---------------------------------------- |
| Vite + React + TypeScript | Build tool and typed UI (strict mode)    |
| Tailwind CSS              | Mobile-first styling                     |
| React Router              | Client-side routing (SPA)                |
| React Context API         | Global appointments state                |
| Zod                       | Schemas, form validation, type inference |
| react-hot-toast           | Toast notifications                      |
| i18next + react-i18next   | Internationalization                     |
| Oxlint + Prettier         | Linting and formatting                   |
| Husky + lint-staged       | Git hooks                                |

## Getting started

### Requirements

- Node.js 20.19 or newer
- npm

### Installation

```bash
git clone https://github.com/itaro-san/scheduler.git
cd scheduler
npm install
```

### Running

```bash
npm run dev
```

Then open `http://localhost:5173/` in your browser.

## Available scripts

| Script                 | Description                                       |
| ---------------------- | ------------------------------------------------- |
| `npm run dev`          | Starts the development server                     |
| `npm run build`        | Type-checks the project and builds for production |
| `npm run preview`      | Serves the production build locally               |
| `npm run lint`         | Runs Oxlint                                       |
| `npm run format`       | Formats all files with Prettier                   |
| `npm run format:check` | Checks formatting without changing files          |

## Git hooks

- **pre-commit:** runs the linter and Prettier on staged files (lint-staged)
- **pre-push:** runs the type check (`tsc --noEmit`) and the production build

Commits follow the [Conventional Commits](https://www.conventionalcommits.org/) standard.

## Routes

| Route                    | Page                                      |
| ------------------------ | ----------------------------------------- |
| `/`                      | Appointments list with search and filters |
| `/new`                   | New appointment form                      |
| `/appointments/:id/edit` | Edit an existing appointment              |
| `/settings`              | Language and notification preferences     |
| `*`                      | 404 page                                  |

## Project structure

```text
src/
├── components/   # Reusable UI (Layout, AppointmentCard, AppointmentForm, StatusBadge)
├── context/      # AppointmentsContext, provider and useAppointments hook
├── hooks/        # Custom hooks (useReminders)
├── i18n/         # i18next setup and translation files (en.json, pt.json)
├── pages/        # Route pages
├── schemas/      # Zod schemas and inferred types
└── utils/        # Local Storage helpers
```

## Notes and limitations

- Reminders are checked once per minute while the app is open in a browser tab. They do not fire when the tab is closed.
- All data lives in the browser's Local Storage, so it is not shared between devices or browsers.
