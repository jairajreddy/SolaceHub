# SolaceHub

SolaceHub is a mental wellness app built with MongoDB, Express, React, and Node.js. It includes browser-based mood check-ins, an optional community board, guided breathing, and a wellbeing library.

## Run locally

Use Node.js 22.13+ and MongoDB. A local database or MongoDB Atlas works.

1. Run `npm ci` in this directory.
2. Copy `.env.example` to `.env` and set `MONGODB_URI` for your database.
3. Run `npm run dev:api` and `npm run dev` in separate terminals. Open the URL printed by Vite. Its API proxy expects port 3000.
4. Run `npm run lint` and `npm run build` to check the app.

For a single process, run `npm run build` followed by `npm start`. Express serves the React build and API on the same origin. Deploy it to a Node-capable host with MongoDB and set `NODE_ENV=production` behind HTTPS. Production cookies require HTTPS.

## Data and community

Mood check-ins store a mood and the local calendar date. A random, HTTP-only browser cookie keeps ownership separate between browsers. Clearing cookies or changing browsers removes access to previous check-ins. Users can remove their recent check-ins from the dashboard.

The community board is off by default. Set `COMMUNITY_ENABLED=true` to open it once a moderation process is in place. Posts are public and displayed without names. Reports hide posts immediately. Operators can review posts where `reported: true` in the MongoDB `posts` collection, then restore or delete them. If deploying behind a reverse proxy, configure Express's trusted proxy setting for your hosting setup before opening the board so request limits apply to the intended client.

The previous Firebase setup hosted the static frontend. The repository did not contain a Firebase data integration to migrate.

Home photo by [Luca Bravo on Unsplash](https://unsplash.com/photos/green-leafed-tree-on-forest-ESkw2ayO2As).
