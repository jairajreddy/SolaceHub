# SolaceHub

SolaceHub uses React for the existing interface, Express and Node.js to serve the app, and Mongoose to connect to MongoDB. The original interface and client-side feature behavior are preserved. The MongoDB connection is checked at startup and exposed through `GET /api/health`. Existing features do not write user data to MongoDB.

## Run locally

Use Node.js 22.13 or newer and a running MongoDB instance.

1. Run `npm ci` from this directory.
2. Copy `.env.example` to `.env`. For local MongoDB, use the example URI. For Atlas, set `MONGODB_URI` to your database connection string and configure network access for the app host.
3. Run `npm run dev:api` and `npm run dev` in separate terminals. The Vite API proxy uses port 3000.
4. To run the full app from Express, run `npm run build` and then `npm start`.

Set `MONGODB_URI` through the deployment host’s secret settings. The built React app and API run together on a Node-capable host.
