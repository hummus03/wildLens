# WildLens: promo copy kit

Ready-to-paste text for a personal site, portfolio, résumé, or social post. Mix and match.

---

## Name and taglines

**WildLens**: community wildlife mapping

Pick one tagline:
- Every sighting finds its place on the map.
- Your photos, pinned to the wild.
- A living field guide, written by everyone who looks closer.
- Snap it. Pin it. Share the wild.

---

## One-liner (portfolio card, ~20 words)

> A full-stack app where wildlife photos pin themselves to a shared map using their GPS metadata, with an optional ML check that keeps non-wildlife photos off the map.

## Short description (~50 words)

> WildLens is a community app for sharing wildlife sightings. Upload a photo, and WildLens reads its GPS location from the EXIF data, can check it with an optional image classifier, and pins it to a shared map. Others can filter sightings by species and time, like, comment, and get directions.

## Long description (project page, ~150 words)

> WildLens turns the photos people already take into a shared, living field guide. Instead of dropping pins by hand, users upload a photo and the app reads the location straight from its EXIF metadata, including iPhone HEIC files. An optional Flask-based image classifier can screen posts before they go live, so the map stays full of foxes and herons, not selfies and screenshots.
>
> Sightings show up on a Google Maps view with species and time-window filters (last 24 hours, 7 days, 30 days) and in a community feed, where every post has its own page for likes and comments. Tap any sighting to get directions to the spot.
>
> It's built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Prisma over SQLite, and NextAuth credentials auth. The ML service is pluggable: Next.js API routes proxy to Flask, and the app keeps working when the model isn't running.

---

## Feature bullets

- **Live sightings map**: Google Maps with a custom marker for every post
- **Species and time filters**: last 24 hours, 7 days, 30 days, or all time
- **Automatic GPS**: location is read from photo EXIF data (JPEG and HEIC) with exifr
- **Optional ML wildlife check**: a Flask classifier, proxied through `/api/ml/*`, can block photos that aren't wildlife
- **Community feed**: likes and comments on every sighting
- **Directions**: route from where you are to any sighting
- **Accounts and profiles**: NextAuth credentials with bcrypt and avatar uploads

## Tech stack

Next.js 14 · React 18 · TypeScript · Tailwind CSS · Prisma · SQLite · NextAuth · Google Maps JavaScript API · exifr · Flask (ML service)

---

## Résumé bullets

- Built **WildLens**, a full-stack wildlife sighting platform in Next.js 14, TypeScript, and Prisma, where photo uploads are automatically geotagged from EXIF metadata and plotted on an interactive Google Maps view with species and time filters.
- Integrated a Flask image-classification service through Next.js API proxy routes to reject photos that aren't wildlife, and designed a graceful fallback so the app runs without the ML service.
- Designed the relational data model for users, posts, species, comments, and likes, and implemented credentials auth with NextAuth and bcrypt.

---

## Social post

> I built WildLens 🦊📍 Upload a wildlife photo and it pins itself to a shared map using the GPS data already in the image. An optional ML check can screen out photos that aren't animals. Filter by species, like, comment, and get directions to the sighting.
>
> Next.js · Prisma · Tailwind · Flask
> [link]

---

## Files in this folder

Everything here was captured from the real app: a production build (`next build` + `next start`) running against the live Google Maps API, with every sighting posted through the app's own upload form.

| File | Use |
|---|---|
| `index.html` | Standalone project showcase page (no build step; light and dark mode; responsive). Copy it with the `media/` folder. |
| `og-image.jpg` / `og-image@2x.jpg` | 1200×630 link preview (Open Graph / Twitter / LinkedIn) |
| `card-square.jpg` / `card-square@2x.jpg` | 1080×1080 portfolio thumbnail or Instagram post |
| `media/explore-map-and-feed.mp4` / `.webm` | 34 s desktop walkthrough: map, filters, sighting popup, feed, post page |
| `media/post-a-sighting.mp4` / `.webm` | 23 s recording of uploading a photo; the location fills in from its EXIF GPS |
| `media/mobile-tour.mp4` / `.webm` | 16 s phone-width tour (feed, post, map) |
| `media/*-poster.jpg` | First-frame posters for the videos |
| `media/map-sighting.jpg`, `map.jpg`, `feed.jpg`, `post.jpg`, `new-post.jpg`, `profile.jpg`, `login.jpg` | Desktop screenshots, 1920 px wide |
| `media/phone-feed.jpg`, `phone-map.jpg`, `phone-post.jpg` | Phone screenshots, 780 px wide |

### Notes before publishing

- **Demo data.** Usernames, captions and comments are made up for the demo. Wildlife photos come from iNaturalist under CC0 / CC BY / CC BY-SA licences; the credits are in the page footer and must stay with the photos.
- **ML check.** The recordings were made with the ML service off (`NEXT_PUBLIC_ML_OPTIONAL=true`), so the classifier isn't shown. The copy above calls it optional for that reason.
- **"View the code" link** points to `github.com/hummus03/wildlens`, so make the repository public (or change the link).
