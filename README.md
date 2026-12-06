# WildLens

**Community wildlife mapping: every sighting finds its place on the map.**

A full-stack app where wildlife photos pin themselves to a shared map using their GPS metadata, with an
optional ML check that keeps non-wildlife photos off the map.

![Sightings map with a great horned owl sighting open](promo/media/map-sighting.jpg)

Project page with screen recordings: https://hummus03.github.io/JarrarMajeed/projects/wildlens/

## What it does

Upload a photo and WildLens reads the location straight from its EXIF metadata, including iPhone HEIC
files, so nobody drops pins by hand. Sightings appear on a Google Maps view and in a community feed, where
every post has its own page for likes and comments.

- **Live sightings map:** a marker for every post; clicking one shows the photo, species, poster and time, plus a Google Maps directions link
- **Filters:** by species (a catalog of about 90 animals) and by time window (last 24 hours, 7 days, 30 days, or all time)
- **Automatic geotagging:** the upload form reads latitude and longitude from the photo (JPEG and HEIC) with exifr; when a photo has no location, it shows step-by-step help
- **Community feed:** likes and comments on every sighting
- **Accounts and profiles:** sign up, log in, a profile listing your sightings, avatar upload
- **Optional ML wildlife check:** `/api/ml/predict` and `/api/ml/ping` proxy to a separate Flask image classifier (not in this repository) that can block photos that aren't wildlife; the app keeps working when it's offline
- **Responsive:** a phone layout with bottom navigation

| Post a sighting | Feed | On a phone |
|---|---|---|
| ![New post form with latitude and longitude read from the photo](promo/media/new-post.jpg) | ![Community feed showing recent wildlife sightings](promo/media/feed.jpg) | ![WildLens map on a phone](promo/media/phone-map.jpg) |

Screen recordings: [map and feed walkthrough](promo/media/explore-map-and-feed.mp4) ·
[posting a sighting](promo/media/post-a-sighting.mp4) · [phone tour](promo/media/mobile-tour.mp4)

## Tech stack

| | |
|---|---|
| Frontend | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Radix UI primitives, lucide icons |
| Backend | Next.js API routes (REST): posts, users, profiles, species, uploads, auth, ML proxy, status |
| Database | Prisma ORM over SQLite, with 5 models: User, Post, Animal (species), Comment, and a likes join table |
| Auth | NextAuth credentials provider, passwords hashed with bcrypt |
| Maps and geodata | Google Maps JavaScript API (@react-google-maps/api); exifr for GPS from JPEG and HEIC |
| ML (optional) | API routes proxy to a separate Flask image classifier |

### Engineering notes

- The ML check is a pluggable service behind an API proxy, with a fallback so the core app never depends on it.
- Uploads are served through a validated API route (`src/app/api/uploads/[file]/route.ts`) that blocks path traversal and accepts only image types. This fixed uploads returning 404 under `next start`.
- Authentication redirects that broke rendering in production builds are fixed.

## Run it locally

You need Node.js 18+ and a Google Maps JavaScript API key. The database is a local SQLite file; there is no
database server to set up.

```bash
cp .env.example .env
```

Edit `.env`: set `NEXTAUTH_SECRET` to a long random string and paste your key into
`NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`. Restrict the key to your own domains (HTTP referrers) and to the
Maps JavaScript API in Google Cloud Console; it is visible in the browser by design. If you aren't running the
Flask classifier, set `NEXT_PUBLIC_ML_OPTIONAL=true` so posting still works.

```bash
npm install
npx prisma migrate dev
npm run dev
```

Open http://localhost:3000 (it redirects to `/map`). For a production build: `npm run build && npm start`.

Never commit `.env`; it is already in `.gitignore`.

## Photo credits

The wildlife photos in the screenshots and recordings are from iNaturalist:

- Gray fox: iNaturalist observation [119372267](https://www.inaturalist.org/observations/119372267), CC0
- California ground squirrel: © Skyler K, [iNaturalist](https://www.inaturalist.org/observations/292980807), CC BY
- Great horned owl: © zr217, [iNaturalist](https://www.inaturalist.org/observations/280448060), CC BY
- Mule deer: © Hawk T., [iNaturalist](https://www.inaturalist.org/observations/105755435), CC BY
- Mallard ducklings: © Nicole, [iNaturalist](https://www.inaturalist.org/observations/145138965), CC BY
- Anna's hummingbird: © Hawk T., [iNaturalist](https://www.inaturalist.org/observations/105821443), CC BY
- Monarch: iNaturalist observation [17954220](https://www.inaturalist.org/observations/17954220), CC0
- Raccoon: © Hawk T., [iNaturalist](https://www.inaturalist.org/observations/135637531), CC BY
- Pond turtle: iNaturalist observation [176211036](https://www.inaturalist.org/observations/176211036), CC0
- Desert cottontail: © Hawk T., [iNaturalist](https://www.inaturalist.org/observations/110714268), CC BY
- Coyote: © Millie Basden, [iNaturalist](https://www.inaturalist.org/observations/253326509), CC BY
- Great blue heron: © Hawk T., [iNaturalist](https://www.inaturalist.org/observations/141873111), CC BY
- Acorn woodpeckers: iNaturalist observation [383734244](https://www.inaturalist.org/observations/383734244), CC0

*Photos are resized from the originals. The usernames, captions, likes and comments are demo data created for
these recordings; map data © Google. The recordings were made with the ML service off, so the classifier isn't shown.*

The `promo/` folder holds the screenshots, recordings and a kit for adding WildLens to a portfolio site.
