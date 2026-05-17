# Hintro Dashboard

A responsive, Vite-powered React + TypeScript dashboard built for the Hintro frontend assignment.

## Overview
This project simulates a modern meeting dashboard experience using local state and mock API data. It includes:
- protected client-side routing
- login states for two user profiles
- dynamic dashboard cards and recent call history
- feedback collection via modal
- a mobile-friendly sidebar and topbar UI

The app is implemented with React 19, TypeScript, React Router v7, and uses `localStorage` to persist auth state.

## Tech Stack
- React 19
- TypeScript 6
- Vite 8
- React Router DOM 7
- Lucide React icons
- ESLint with React hooks plugin

## Getting Started
1. Open a terminal and go to the dashboard folder:
   `cd hintro-dashboard`
2. Install dependencies:
   `npm install`
3. Start the development server:
   `npm run dev`
4. Visit the local URL printed in the terminal.

## Available Scripts
- `npm run dev` - Start the Vite development server
- `npm run build` - Run TypeScript build and generate production assets
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint over the source files

## Docker
The project includes a `Dockerfile` for containerized development with Vite.

### Build and run locally
1. Build the Docker image:
   `docker build -t hintro-dashboard .`
2. Run the container:
   `docker run --rm -p 4173:4173 --name hintro-dashboard hintro-dashboard`
3. Open the app in your browser at `http://localhost:4173`.

### Run as a detached container
1. Start detached:
   `docker run -d -p 4173:4173 --name hintro-dashboard hintro-dashboard`
2. Stop the container:
   `docker stop hintro-dashboard`
3. Remove the container if needed:
   `docker rm hintro-dashboard`

### Container details
- Base image: `node:20-alpine`
- Working directory: `/app`
- Exposes port `4173`
- Starts the Vite dev server with `npm run dev -- --host 0.0.0.0 --port 4173`

## App Flow
- `/login` - Login page with two role buttons
- `/dashboard` - Protected dashboard page
- `/` - Redirects to `/dashboard`

If a user is not authenticated, `/dashboard` redirects to `/login`.

## Login States
The app supports two mocked user roles:
- `u1` - empty state user, representative of a new or minimal dataset
- `u2` - active state user, representative of a populated dashboard with recent calls and stats

Login state is stored in `localStorage` under `hintro_user_id` and restored on page refresh.

## Project Structure
- `src/`
  - `App.tsx` - router setup, protected route logic, and global modal state
  - `components/` - shared UI building blocks
    - `Button.tsx`
    - `Modal.tsx`
    - `FeedbackModal.tsx`
    - `Sidebar.tsx`
    - `Topbar.tsx`
    - `StarRating.tsx`
    - `StatCard.tsx`
    - `CallRow.tsx`
  - `pages/`
    - `LoginPage.tsx` - login UI with email/password inputs and demo roles
    - `DashboardPage.tsx` - main dashboard, data loading, stats, recent calls, and logout modal
  - `context/`
    - `AuthContext.tsx` - authentication state provider and hooks
  - `services/`
    - `api.ts` - mock data service for profile, stats, and call history
  - `types/`
    - `api.ts` - shared data model definitions
  - `utils/`
    - `formatters.ts` - date, time, and string formatting helpers
  - `styles/`
    - `theme.css` - global CSS variables and base theme styles

## Key Features
- Protected routing with React Router and `Navigate`
- Role-based UI states (`u1`, `u2`)
- Dashboard cards for total sessions, average duration, AI usage, and last session
- Grouped recent calls by date with formatted call details
- Mobile-first responsive sidebar and topbar
- Feedback modal overlay accessible from the sidebar
- Logout confirmation modal

## Styling & UX
- Layout uses CSS variables for colors and spacing
- Components are styled for desktop and mobile breakpoints
- Icons are provided by `lucide-react`
- Login form includes password visibility toggle

## Notes
- No backend service is connected; data is retrieved from a local mock API in `src/services/api.ts`.
- This project is intended as a frontend assignment implementation and demonstration of UI/UX flows.
- The app is built to be easy to extend with real API integration later.
