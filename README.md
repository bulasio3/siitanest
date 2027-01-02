# Siita Nest Website (Express + MongoDB + Render)

## Project Structure
- `server.js` — Express API + static frontend server
- `seed.js` — Seeds the initial admin user and 5 core pillars (no secondary/university pathway)
- `models/` — Mongoose schemas (`Pillar`, `Submission`, `AdminUser`)
- `middleware/auth.js` — JWT bearer auth middleware
- `routes/` — `auth.js`, `pillars.js`, `submissions.js`
- `public/index.html` — Homepage with Nursery–P.7 school spotlight, partner/volunteer CTAs, quiet donate link, and Admin Portal modal

## Local Setup
1. `npm install`
2. Copy `.env.example` to `.env` and set `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
3. `npm run seed`
4. `npm start`

## Deploy on Render (via GitHub)
1. Push this folder to GitHub.
2. Create a **MongoDB Atlas** cluster and copy its connection string.
3. On **Render**, create a **Web Service** connected to your repo:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variables:** `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `NODE_ENV=production`
4. Run `node seed.js` once against your Atlas database (via Render Shell or locally with Atlas `MONGODB_URI`) to create the admin account and pillars.
