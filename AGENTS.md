# AGENTS.md — the-puppergram-project

> **Handoff rule:** after a milestone, or before ending a session, update **`contexts/features.md`** so the next agent can resume.

A photo album for the family dogs: AeAe, Callie, Bambi, and her litter of seven puppies (all now rehomed). Every photo is a polaroid with a caption underneath. Two pages only — the gallery and the about page. This is a rebuild of Gelo's first-ever website (2022), kept for the portfolio.

## Stack

| Layer | Choice |
|---|---|
| Framework | Astro 7 (static output, no adapter) |
| Language | TypeScript (strict) |
| Styling | Hand-written CSS with design tokens — `src/styles/global.css` |
| Images | `astro:assets` (`<Image>` / `getImage`) — build-time WebP + responsive `srcset` |
| Fonts | `@fontsource-variable/bricolage-grotesque` (display), `@fontsource-variable/caveat` (captions), `@fontsource-variable/hanken-grotesk` (body) |
| Deploy | GitHub Pages via `.github/workflows/deploy.yml` (`withastro/action`) |

## Commands

```sh
npm install
npm run dev       # local dev server
npm run build     # static build to dist/
npm run preview   # preview the build
npm run check     # astro check (types)
```

## Layout

```
src/
  assets/
    photos/<album-slug>/   album photos, globbed by src/data/dogs.ts
    photos/all-dogs/       group photos + family-tree and group illustrations
    brand/                 logo (also the favicon), doghouse, thank-you dog
  components/              Header, Footer, SEO, Polaroid, PhotoGrid
  data/
    dogs.ts                albums, puppy profiles, family pieces, filters
    captions/              per-photo captions, one file per album (index.ts merges)
  layouts/BaseLayout.astro fonts + chrome
  lib/                     base-path.ts, url.ts, images.ts
  pages/                   index (gallery), about, 404
  styles/global.css        the whole design system
```

## Rules for this project

1. **Never run a writing git operation** (add, commit, push, restore, stash). File changes only.
2. **Keep it to two pages.** The gallery (`/`) and the about page (`/about/`). Do not add nav items or extra content pages; anything technical belongs in this file or the README.
3. **Every photo has a caption.** `src/data/captions/<album>.ts` maps filename → a short, fun line describing what is in the frame; `dogs.ts` falls back to the dog's name if one is missing. Captions must be specific to the photo, never just the name.
4. **Content lives in `src/data/`.** Adding a photo = drop the file in `src/assets/photos/<album>/` and add one caption line. `whoFor()` labels the dog, `dogsFor()` sets the gallery filter.
5. **Pre-size source photos to 1440px.** The width ladder in `src/lib/images.ts` tops out at 1440 on purpose; Astro emits the source as the `src` fallback, so an oversized source bloats `dist/`. Downscale first: `sips -Z 1440 -s formatOptions 80 file`.
6. **`all-dogs/` is not an album.** It feeds the family section on the About page via `FAMILY_META` in `dogs.ts`.
7. **Base path is `/the-puppergram-project`.** Every internal link goes through `url()` from `src/lib/url.ts`.
8. **Accessibility is a gate.** Visible focus, AA contrast, alt text on every photo, `prefers-reduced-motion` respected, no horizontal scroll 320–1440px.

## Design language

"Stationery." The whole site is one album seen from above: a shaded, grained surface behind, and a large `.album` panel with a hairline border, a stitched **binding spine** down the left edge (`.album::before`), an inner printed rule (`.album::after`), a fine paper grain (`--grain`, an inline SVG), and a layered shadow. Sections sit on **matted panels** (`.panel`, and `.dog` on the About page). Photographs are mounted as polaroids — a thin white border with a thicker foot for the caption — in a masonry grid. Album paper `#f4eee1` on surface `#a79c84`, panels `#fbf7ef`, warm ink `#23201a`, one collar red `#b03a1e` for interactives. Bricolage Grotesque for the wordmark and headings, **Caveat** for the handwritten captions, Hanken Grotesk for body. Light only, no theme toggle. The logo (`src/assets/brand/logo.jpg`) sits above the wordmark in the header (blended with `mix-blend-mode: multiply`) and is the favicon.

## Where this came from

The original lives at `../WD20P-Mini-Project-1A/` (Bootstrap 5.2 + Masonry.js, 2022). Its content was copied into `src/data/` and `src/assets/`; its markup was not carried over, and the albums that are no longer part of the family were dropped entirely.
