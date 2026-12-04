# WildLens: project facts

Checked against the source code (December 2026). Everything below is in the code or was shown working in a production build.

## In one sentence

A full-stack web app where people share wildlife photos. Each photo's GPS location is read from its EXIF metadata and pinned to a shared Google Map, with a community feed for likes and comments.

## Links

- Code: https://github.com/hummus03/wildlens (make sure the repository is public before you link it)
- Project page / demo videos: [add the URL of your personal site]

## Tech stack

- **Frontend:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Radix UI primitives, lucide icons
- **Backend:** Next.js API routes (REST): posts, users, profiles, animals (species), uploads, auth, ML proxy, status
- **Database:** Prisma ORM over SQLite, with 5 models: User, Post, Animal (species), Comment, and a likes join table
- **Auth:** NextAuth credentials provider, passwords hashed with bcrypt
- **Maps and geodata:** Google Maps JavaScript API (@react-google-maps/api); exifr reads GPS from JPEG and iPhone HEIC photos
- **ML (optional):** Next.js API routes `/api/ml/predict` and `/api/ml/ping` proxy to a separate Flask image classifier. The app keeps working when that service is offline.
- **Size:** about 2,300 lines of TypeScript/TSX

## Features (all working, all captured in the screenshots and videos)

- **Interactive sightings map:** a marker for every post; clicking one opens an info window with the photo, the species, who posted it and when, plus a Google Maps directions link
- **Filters:** by species (catalog of about 90 animals) and by time window (last 24 hours, 7 days, 30 days)
- **Automatic geotagging:** the upload form reads latitude and longitude from the photo's EXIF data. When a photo has no location, the form shows step-by-step help.
- **Community feed:** a grid of recent sightings, each with its own page for likes and threaded comments
- **Accounts:** sign up, log in, a profile page listing your sightings, and avatar upload
- **Responsive design:** a phone layout with bottom navigation, and a custom visual design (Fraunces and DM Sans fonts, forest and sage palette)

## Engineering details worth mentioning (pick what fits the job)

- Built a relational data model with Prisma (users, posts, species, comments, likes as a many-to-many relation) and REST endpoints for it
- Pulled location metadata out of photos in the browser, including the HEIC format iPhones use, so users never drop pins by hand
- Designed the ML check as a pluggable service behind an API proxy, with a fallback so the core app never depends on it
- Fixed problems that only showed up in production builds: authentication redirects that broke rendering, and uploaded files that returned 404 errors under `next start`. The fix serves uploads through a validated API route that blocks path traversal and accepts only image types.

## Confirm with me (the AI should ask these before writing)

1. Did you build WildLens on your own, or with a team? If with a team, which parts were yours?
2. WildLens is a redesign of an earlier project ("Trackur"). Should the resume mention that, and what was your role in the original?
3. Did you build or train the Flask ML classifier, or only integrate it?
4. When did you work on it (month and year), and was it for a class, a hackathon, or a personal project?
5. Is it deployed with a public URL? Does it have any real users or numbers you can stand behind?
6. Should the production-build fixes count as your work? Some were made with AI coding help.
7. What kind of role are you targeting (full-stack, frontend, ML, other)?

## Images (`images/` folder)

All are real screenshots of the running app; the usernames and captions in them are demo data.

| File | What it shows | Good for |
|---|---|---|
| `og-image.jpg` | Map and phone feed with the headline (1200×630) | LinkedIn post or link preview |
| `card-square.jpg` | Square project card (1080×1080) | Portfolio grid thumbnail |
| `map-sighting.jpg` | Desktop map with a sighting's info window open | The main screenshot |
| `new-post.jpg` | Upload form with the location filled in from EXIF | Showing the GPS feature |
| `phone-feed.jpg` | The feed on a phone | Showing the responsive design |

Wildlife photos in the screenshots come from iNaturalist (CC0 / CC BY / CC BY-SA). If you publish the images, keep the credits that are on the promo page.
