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

> A full-stack app where wildlife photos pin themselves to a shared map using their GPS metadata, with an ML check that only lets real animals through.

## Short description (~50 words)

> WildLens is a community app for sharing wildlife sightings. Upload a photo, and WildLens reads its GPS location from the EXIF data, checks with an image classifier that it really shows wildlife, and pins it to a shared map. Others can filter sightings by species and time, like, comment, and get directions.

## Long description (project page, ~150 words)

> WildLens turns the photos people already take into a shared, living field guide. Instead of dropping pins by hand, users upload a photo and the app reads the location straight from its EXIF metadata, including iPhone HEIC files. Before a post goes live, it passes through a Flask-based image classifier, so the map stays full of foxes and herons, not selfies and screenshots.
>
> Sightings show up on a Google Maps view with species and time-window filters (last 24 hours, 7 days, 30 days) and in a community feed, where every post has its own page for likes and comments. Tap any sighting to get directions to the spot.
>
> It's built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Prisma over SQLite, and NextAuth credentials auth. The ML service is pluggable: Next.js API routes proxy to Flask, and the app keeps working when the model isn't running.

---

## Feature bullets

- **Live sightings map**: Google Maps with a custom marker for every post
- **Species and time filters**: last 24 hours, 7 days, 30 days, or all time
- **Automatic GPS**: location is read from photo EXIF data (JPEG and HEIC) with exifr
- **ML wildlife check**: a Flask classifier, proxied through `/api/ml/*`, blocks photos that aren't wildlife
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

> I built WildLens 🦊📍 Upload a wildlife photo and it pins itself to a shared map using the GPS data already in the image. An ML check makes sure it's actually an animal. Filter by species, like, comment, and get directions to the sighting.
>
> Next.js · Prisma · Tailwind · Flask
> [link]

---

## Files in this folder

| File | Use |
|---|---|
| `index.html` | Standalone project showcase page (no build step; light and dark mode; responsive) |
| `og-image.jpg` / `og-image@2x.jpg` | 1200×630 link preview (Open Graph / Twitter / LinkedIn) |
| `card-square.jpg` / `card-square@2x.jpg` | 1080×1080 portfolio thumbnail or Instagram post |

The app screens in these assets are **illustrated mockups** built in the app's real palette and fonts. If you want real photos, swap in screenshots of the running app.
