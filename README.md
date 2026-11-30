# Coy Discover

Mobile-first React + Express discovery prototype matching the requested folder structure.

## Project structure
- `backend/data/seed.js` generates 30 mock profiles and creates `db.json`.
- `backend/server.js` provides `GET /api/feed`, `POST /api/swipe`, and `GET /api/matches`.
- `frontend/src/App.jsx` contains Home, Discover, and Matches views.
- `frontend/src/index.css` contains Tailwind directives and the app styling.

## Run locally
You need Node.js 18+.

### 1. Start backend
```bash
cd backend
npm install
npm run seed
npm run dev
```
API: `http://localhost:5000`

### 2. Start frontend in another terminal
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

## API
- `GET /api/feed?userId=demo-user` — returns profiles not yet swiped by that user.
- `POST /api/swipe` — JSON body: `{ "userId":"demo-user", "profileId":"profile-001", "direction":"like" }` or `"pass"`.
- `GET /api/matches?userId=demo-user` — returns mutual matches.

## Demo a mutual match
Open `backend/data/db.json` and add `"likedYou": true` to any profile object, restart the backend if needed, then like that profile from the UI. (The server reads the JSON file for each request.)

## Notes
This is a demo, not production-ready dating software. It uses a shared demo user ID and a JSON file store. Production needs authentication, per-user authorization, a real database, abuse controls, moderation/reporting, image hosting, and careful privacy/security review. The seeded profiles are mock data; avatar images are served by pravatar.cc.
