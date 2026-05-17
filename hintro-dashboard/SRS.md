# Software Requirements Specification
## Hintro Mock Dashboard — Frontend Assignment

**Version:** 1.0
**Date:** May 15, 2026
**Base API URL:** `https://mock-backend-hintro.vercel.app/`

---

## 1. Introduction
This document defines the functional and UI requirements for the Hintro Mock Dashboard. The project is built using React, TypeScript, and Vite.

## 2. Functional Requirements
- **Authentication**: Mock login for user `u1` (empty state) and `u2` (filled state).
- **Dashboard**: Display call stats and history from the mock API.
- **Feedback**: Multi-step modal for gathering user feedback, stored in `localStorage`.
- **Logout**: Confirmation modal and session clearing.
- **Responsiveness**: Support for mobile, tablet, and desktop views.

## 3. API Integration
- `GET /api/auth/profile`
- `GET /api/auth/dashboard`
- `GET /api/call-sessions/stats`
- `GET /api/call-sessions`

## 4. Design System
- Global CSS variables used for colors, fonts, and spacing.
- Responsive design with collapsible sidebar on mobile.

---
*End of SRS*
