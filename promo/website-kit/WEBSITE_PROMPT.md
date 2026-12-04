# Prompt: add WildLens to my personal website

Paste everything below the line into your AI coding assistant (Claude, ChatGPT, Cursor, etc.) and attach this zip, or open your website's code with the unzipped folder next to it.

---

I'm adding a project called **WildLens** to my personal website. Recruiters will open the site from my resume, so it has to look professional, load fast, and be accurate. Attached is a kit with everything you need:

- `PROJECT_FACTS.md`: verified facts about the project. This is the source of truth for every claim.
- `COPY.md`: ready-made text (taglines, short and long descriptions, feature bullets).
- `CREDITS.md`: photo credits that **must** appear wherever the screenshots or videos are shown.
- `showcase/`: a finished, standalone project page (`index.html`) with all of its media: real screen recordings, real screenshots, and social preview images.

## What I want

1. **First, look at my website's code** and tell me what it's built with (plain HTML, React, Next.js, Astro, Vue, a template, etc.) and how existing projects are shown. If you can't see my code, ask me for it.
2. **Add a WildLens card** to my projects list or grid, matching the style of the other cards:
   - image: `showcase/card-square.jpg` (square) or `showcase/og-image.jpg` (wide), whichever matches the existing cards
   - title, the one-liner from `COPY.md`, 3–5 stack tags (Next.js, TypeScript, Prisma, Google Maps API, Tailwind CSS)
   - links to the project page and to the code
3. **Add a WildLens project page.** Pick one option and tell me which you chose and why:
   - **Option A (quickest):** host `showcase/` as it is at a path like `/projects/wildlens/`. It's a self-contained page (no build step; supports light and dark mode; responsive). Only change the nav and footer so it links back to my site, and change the fonts and colours if they clash with my site.
   - **Option B (best fit):** rebuild the page inside my site's own layout and components, using the media in `showcase/media/` and the text from `COPY.md` and `PROJECT_FACTS.md`. Keep this order: a short intro with links, the desktop walkthrough video, the "post a sighting" video with its 3 steps, the phone video, a screenshot gallery, features, tech stack, then photo credits.
4. **Social previews:** set the project page's `og:image` to `og-image.jpg` with an **absolute** URL (`https://my-site.com/...`), plus `og:title`, `og:description` and `twitter:card` = `summary_large_image`.

## Technical rules for the media

- **Videos:** use `<video autoplay muted loop playsinline preload="metadata" poster="...-poster.jpg">` with the `.mp4` source first and the `.webm` second. Don't autoplay with sound. Respect `prefers-reduced-motion`: show the poster with controls instead of autoplaying.
- Load videos and images lower on the page lazily (`loading="lazy"` on images, or only start videos when they scroll into view).
- Give every screenshot real alt text describing what it shows, using the table in `PROJECT_FACTS.md`.
- The phone recordings and screenshots are tall: keep their aspect ratio (390 × 664 for the video, natural size for the images) and put them in a phone frame or a rounded card; never stretch them.
- The page must work at phone width (about 390 px) with no sideways scrolling.
- If my host limits file size, the largest file is `explore-map-and-feed.mp4` (3.7 MB). Keep the files as they are; don't commit them through Git LFS unless my host needs that.

## Honesty rules

- Use only facts from `PROJECT_FACTS.md`, `COPY.md`, or my answers. Don't invent users, metrics, awards, team sizes or a live deployment.
- The screenshots show demo data (made-up usernames and captions). Keep the note in `CREDITS.md` that says so, and keep the photo credits; CC BY photos legally require them.
- The ML image check is optional and isn't shown in the recordings. Describe it the way `COPY.md` does ("optional"); don't say I trained a model unless I tell you I did.
- **Before you finish, ask me:**
  1. Is the GitHub repository (https://github.com/hummus03/wildlens) public? If not, should the code link be hidden or point somewhere else?
  2. Is there a live demo URL? If not, don't add a "Live demo" button; the videos are the demo.
  3. Did I build this alone or with a team? If with a team, the page should say so and describe my part.

## When you're done

Give me a short checklist: the files you added or changed, where the media lives, the URL of the new page, and anything I still need to fill in (like my domain in the og:image URL).
