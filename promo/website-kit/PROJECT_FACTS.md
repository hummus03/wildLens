# WildLens: project facts

Checked against the source code (December 2026). Everything below is in the code or was shown working in a production build.

## In one sentence

A full-stack web app where people share wildlife photos. Each photo's GPS location is read from its EXIF metadata and pinned to a shared Google Map, with a community feed for likes and comments.

## Links

- Code: https://github.com/hummus03/wildlens (the repository must be public before you link it)
- Live demo: none yet. The screen recordings are the demo.

## Tech stack

- **Frontend:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Radix UI primitives, lucide icons
- **Backend:** Next.js API routes (REST): posts, users, profiles, animals (species), uploads, auth, ML proxy, status
- **Database:** Prisma ORM over SQLite, with 5 models: User, Post, Animal (species), Comment, and a likes join table
- **Auth:** NextAuth credentials provider, passwords hashed with bcrypt
- **Maps and geodata:** Google Maps JavaScript API (@react-google-maps/api); exifr reads GPS from JPEG and iPhone HEIC photos
- **ML (optional):** API routes `/api/ml/predict` and `/api/ml/ping` proxy to a separate Flask image classifier (not in this repository). The app keeps working when it's offline.
- **Size:** about 2,300 lines of TypeScript/TSX

## Features (all working, all shown in the screenshots and videos)

- **Interactive sightings map:** a marker for every post; clicking one opens an info window with the photo, species, poster and time, plus a Google Maps directions link
- **Filters:** by species (catalog of about 90 animals) and by time window (last 24 hours, 7 days, 30 days)
- **Automatic geotagging:** the upload form reads latitude and longitude from the photo's EXIF data. When a photo has no location, the form shows step-by-step help.
- **Community feed:** a grid of recent sightings, each with its own page for likes and threaded comments
- **Accounts:** sign up, log in, a profile page listing your sightings, avatar upload
- **Responsive design:** a phone layout with bottom navigation; custom visual design (Fraunces and DM Sans fonts, forest and sage palette)

## Engineering details worth highlighting

- A relational data model in Prisma (users, posts, species, comments, likes as a many-to-many relation) behind REST endpoints
- Location metadata extracted from photos in the browser, including the HEIC format iPhones use, so users never drop pins by hand
- The ML check designed as a pluggable service behind an API proxy, with a fallback so the core app never depends on it
- Production-only bugs fixed: authentication redirects that broke rendering, and uploads that returned 404 under `next start`. The fix serves uploads through a validated API route that blocks path traversal and accepts only image types.

## Media (`showcase/media/` unless noted)

| File | Shows | Suggested alt text |
|---|---|---|
| `explore-map-and-feed.mp4` / `.webm` (34 s, desktop) | Filtering the map, opening a sighting, browsing the feed and a post page | WildLens walkthrough: filtering the sightings map, opening a sighting, and browsing the community feed |
| `post-a-sighting.mp4` / `.webm` (23 s, desktop) | Uploading a hummingbird photo; the location fills in from EXIF; the post appears | Posting a sighting in WildLens: the photo's GPS location fills in automatically |
| `mobile-tour.mp4` / `.webm` (16 s, phone) | Feed, post page and map on a phone | WildLens on a phone: feed, sighting page and map |
| `*-poster.jpg` | First frame of each video | (use as the video poster) |
| `map-sighting.jpg` | Map with a sighting's info window open | Sightings map with a great horned owl sighting open |
| `map.jpg` | Map with filters and markers | Sightings map with species and time filters |
| `feed.jpg` | Community feed grid | Community feed showing recent wildlife sightings |
| `post.jpg` | Post page with likes and comments | Sighting page with likes and comments |
| `new-post.jpg` | Upload form with coordinates filled in | New post form with latitude and longitude read from the photo |
| `profile.jpg` | Profile with avatar and the user's posts | Profile page with the user's sightings |
| `login.jpg` | Login form | WildLens login page |
| `phone-feed.jpg`, `phone-map.jpg`, `phone-post.jpg` | Phone screens | WildLens feed / map / sighting page on a phone |
| `showcase/og-image.jpg` (+ `@2x`) | 1200×630 preview card | (use for og:image) |
| `showcase/card-square.jpg` (+ `@2x`) | 1080×1080 project card | WildLens project card |
