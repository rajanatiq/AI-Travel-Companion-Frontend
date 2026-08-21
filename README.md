# Wanderlust AI - Frontend (React + Vite)

This is the frontend application for Wanderlust AI, built with React and Vite. It provides a beautiful, responsive, and highly interactive user interface for planning trips, managing budgets, and discovering AI-generated travel spots.

## ? Features
- **Vite & React:** Lightning-fast HMR and modern component architecture.
- **Premium UI/UX:** Custom glassmorphic design, dynamic light/dark mode, and interactive dashboards.
- **Dynamic City Artwork:** Trip cards and hero banners automatically load rich, real-world photography matching the exact destination city via the backend's smart image resolver (no hardcoded mock photos).
- **Dynamic Loading States:** Beautiful spinning compass animations and engaging cycling messages during AI orchestration.
- **Smart Currency Module:** Precise full-word boundary matching prevents incorrect locale detection, automatically showing correct exchange rates.
- **Offline Sync:** Automatically queues expenses and trip edits when offline, and syncs them when connectivity is restored.
- **Google Maps Integration:** Click "Show in Map" to open turn-by-turn directions.
- **Star Ratings:** Embedded trip rating system.

## ??? Prerequisites
- Node.js (v18+)
- npm or yarn

## ?? Installation & Setup

1. **Clone or Navigate to the directory:**
   `ash
   cd "C:\Users\mq202\PycharmProjects\AI Travel Companion Frontend"
   `

2. **Install Dependencies:**
   `ash
   npm install
   `

3. **Environment Configuration:**
   Ensure your API client connects to the correct backend port (defaults to http://localhost:8000).

## ?? How to Run

Start the Vite development server:
`ash
npm run dev
`

The application will start and automatically open in your browser, typically at:
- http://localhost:3000 or http://localhost:5173

## ?? Project Structure
- src/api/ - Axios client and API wrapper logic.
- src/components/ - Reusable UI components (buttons, modals, forms).
- src/context/ - React Context providers for Auth and Travel state.
- src/views/ - Main page views (Dashboard, Planner, TripDetails).
- src/index.css - Global styling system and custom CSS variables.
