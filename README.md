# WildLens

Redesigned wildlife sighting app: map, feed, posts with GPS + species, comments, likes, and optional Flask ML check. Built with **Next.js 14**, **Tailwind CSS**, **Prisma**, and **NextAuth**.

The older **Trackur-main** project in this repo is kept for reference; **this folder (`wildlens/`) is the new UI and codebase.**

## Setup

The database is **SQLite** — a single file `prisma/dev.db` on your machine. No Postgres, no cloud DB, no credentials to connect.

1. Copy environment variables:

   ```bash
   cp .env.example .env
   ```

   Default `DATABASE_URL` is `file:./dev.db` (leave it). Set `NEXTAUTH_SECRET` to something random. Add `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` for the map.

2. Install and create the local DB:

   ```bash
   npm install
   npx prisma migrate dev
   ```

3. Run the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) (redirects to `/map`).

4. **Optional:** Flask classifier for `/api/ml/*` — run the `Trackur-main/flask` service or point `FLASK_SERVER_URL` at your ML API. Without it, the ML proxy returns a dev fallback when the model is missing.

## Features (parity with Trackur)

- Sign up / log in (credentials)
- Map with filters (species, time window), markers, directions
- Feed grid and post detail with likes and comments
- New post: EXIF GPS, caption, species, ML gate via `/api/ml/predict`
- Profile and avatar upload
- Terms page

## Design

- Fraunces + DM Sans typography, forest/sage palette, soft cards and floating bottom navigation
- Responsive layout; map shows a clear message if the Maps API key is missing
