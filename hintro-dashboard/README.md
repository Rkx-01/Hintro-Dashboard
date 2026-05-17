# Hintro Dashboard

A responsive, Vite-powered React + TypeScript dashboard built for the Hintro frontend assignment.

## Overview
This project simulates a modern meeting dashboard using local state and mock API responses. It includes:
- authenticated client-side routing
- two user roles (`u1` and `u2`) to represent empty and active data states
- dashboard metrics, call history, and insights cards
- a feedback modal for user ratings
- responsive layout for mobile and desktop

The app is built with React 19, TypeScript, Vite, and React Router v7. It uses `localStorage` to persist auth state across browser refreshes.

## Tech Stack
- React 19
- TypeScript 6
- Vite 8
- React Router DOM 7
- Lucide React icons
- ESLint

## Prerequisites
- Node.js 20.x installed
- npm 10.x installed
- Docker installed if using container mode

## Setup
1. Open a terminal and change into the dashboard project:
   ```bash
   cd hintro-dashboard
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Run Locally
Start the development server:
```bash
npm run dev
```
Then open the URL shown in the terminal (default: `http://localhost:4173`).

## Production Build
Build the app for production:
```bash
npm run build
```
Preview the production build:
```bash
npm run preview
```

## Linting
Run ESLint to validate source code:
```bash
npm run lint
```

## Docker
This project includes a `Dockerfile` for containerized development.

### Build the Docker image
```bash
docker build -t hintro-dashboard .
```

### Run the container in the foreground
```bash
docker run --rm -p 4173:4173 --name hintro-dashboard hintro-dashboard
```

### Run the container in detached mode
```bash
docker run -d -p 4173:4173 --name hintro-dashboard hintro-dashboard
```

### Stop and remove the detached container
```bash
docker stop hintro-dashboard
docker rm hintro-dashboard
```

### Docker container details
- Base image: `node:20-alpine`
- Work directory: `/app`
- Exposed port: `4173`
- Startup command: `npm run dev -- --host 0.0.0.0 --port 4173`

## App Flow
- `/login` - login screen with two demo user roles
- `/dashboard` - protected main dashboard
- `/` - redirects to `/dashboard`

If the user is not authenticated, `/dashboard` will redirect to `/login`.

## Login Roles
The app includes two mock login roles to demonstrate different UI states:
- `u1` — empty or onboarding state with fewer dashboard items
- `u2` — active state with filled metrics and recent call history

The selected role is saved in `localStorage` under `hintro_user_id`.

## Project Structure
- `src/`
  - `App.tsx` - application router and global modal state
  - `pages/`
    - `LoginPage.tsx` - login page with email/password inputs and demo role buttons
    - `DashboardPage.tsx` - main dashboard, data fetch logic, cards, call history, and logout modal
  - `components/`
    - `Button.tsx` - button component with multiple variants
    - `Modal.tsx` - generic dialog wrapper
    - `FeedbackModal.tsx` - rating and feedback form overlay
    - `Sidebar.tsx` - responsive sidebar with navigation actions
    - `Topbar.tsx` - top navigation bar with logout and menu buttons
    - `StarRating.tsx` - rating input component
    - `StatCard.tsx` - metric card component
    - `CallRow.tsx` - recent call row inside call history
  - `context/`
    - `AuthContext.tsx` - auth provider and hooks for user state
  - `services/`
    - `api.ts` - mock dashboard data service for profile, stats, and call history
  - `types/`
    - `api.ts` - TypeScript interfaces for API models
  - `utils/`
    - `formatters.ts` - helper functions for dates, times, and strings
  - `styles/`
    - `theme.css` - CSS variables and global theme styles

## Conventions
- `src/` contains all client-side application code
- UI components are stored in `src/components/`
- route-specific pages are stored in `src/pages/`
- shared state is provided through React Context in `src/context/`
- mock API behavior is implemented in `src/services/api.ts`
- `localStorage` is used only for persisting authentication role state
- CSS variables in `src/styles/theme.css` control spacing, colors, and typography

## Assumptions
- This repository is a frontend-only assignment and does not include a real backend.
- Mock data is returned from the local API service rather than a network service.
- User login is not validated against real credentials; role buttons simulate login.
- The dashboard routes and UI are designed to match the assignment’s expected flows.
- The application uses browser `localStorage` to preserve the selected demo user role.

## Key Features
- Protected client-side routing via React Router
- Role-based dashboards for empty and active states
- Dashboard metric cards and grouped recent calls
- Feedback modal popup
- Logout confirmation modal
- Responsive mobile and desktop layouts

## Notes
- The app is intended for demonstration and can be extended with real API integration.
- `npm run build` generates optimized assets for production.
- Docker mode runs the Vite dev server inside a container for local preview.
