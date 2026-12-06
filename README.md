# The Puppergram

A photo album for the family dogs: AeAe, Callie, Bambi, and her litter of seven puppies. Every photo sits in a polaroid — a thin white border with a thicker foot — and carries a short caption written underneath. Two pages: the gallery and the story.

![Gallery](docs/screenshots/gallery.jpg)

## What it does

- **Gallery** — all 83 photos in a masonry grid of polaroids, filterable by dog (AeAe, Callie, Bambi, the puppies) with a live count. Click any photo for a full-size view with arrow-key navigation.
- **Captions** — every photo has its own short, playful caption describing what is actually in the frame, not just the dog's name.
- **About** — who the dogs are: AeAe & Callie, then Bambi, then the whole litter, each puppy listed with its birth order, both names, and a line on its character. Ends with the illustrated family tree.
- **Responsive** — a single column on a phone; the whole album sits in a centred column with wide margins.

## Stack

| Layer | Choice |
|---|---|
| Framework | Astro 7 (static output, no adapter) |
| Language | TypeScript (strict) |
| Styling | Hand-written CSS, design tokens in `src/styles/global.css` |
| Images | `astro:assets` — build-time WebP, responsive `srcset`, lazy loading |
| Type | Bricolage Grotesque (display), Caveat (captions), Hanken Grotesk (body) |
| Deploy | GitHub Pages (`.github/workflows/deploy.yml`) |

## Screenshots

| | |
|---|---|
| ![Gallery](docs/screenshots/gallery.jpg) | ![Gallery, scrolled](docs/screenshots/gallery-mid.jpg) |
| The gallery and its filters | The polaroid grid |
| ![Lightbox](docs/screenshots/lightbox.jpg) | ![The pups](docs/screenshots/about.jpg) |
| A photo, full size | The pups |
| ![The puppies](docs/screenshots/about-puppies.jpg) | ![The whole family](docs/screenshots/about-family.jpg) |
| The litter, in birth order | The family tree |

On a phone:

![Gallery on a phone](docs/screenshots/gallery-mobile.jpg)

## Design notes

The site is stationery, not a website — an album seen from above. A shaded, grained surface sits behind; the album itself is a large panel with a hairline border, a stitched **binding spine** down the left edge, an inner printed rule, and a layered shadow, so it reads as a bound book lying on a desk. Inside, each section sits on its own **matted panel**, and photographs are mounted as polaroids — a thin white border with a thicker foot — in a masonry grid. A fine paper grain runs across the page and panels.

The palette is album paper (`#f4eee1`) on a surface (`#a79c84`), with warm ink (`#23201a`) and a single collar red (`#b03a1e`) for anything interactive. Type does the hierarchy: Bricolage Grotesque for the wordmark and headings, **Caveat** for the handwritten captions under each photo, and Hanken Grotesk for everything else. Borders and soft shadows do the work that colour usually would.

## Running it

```sh
npm install
npm run dev       # local dev server
npm run build     # static build to dist/
npm run preview   # preview the production build
npm run check     # astro check (types)
```

Node 22 or newer. These are real family dogs, and the photos are ours.

## Deploying

The site is a static build, published to GitHub Pages by the workflow in `.github/workflows/deploy.yml` (the official [`withastro/action`](https://github.com/withastro/action)).

1. Push the project to a GitHub repository named `the-puppergram-project`.
2. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow builds and publishes the site at `https://gelogabz.github.io/the-puppergram-project/`.

`site` and `base` are set for that URL in `astro.config.mjs`; every internal link goes through `url()` (`src/lib/url.ts`), so nothing needs the prefix hand-written. For a custom domain, add a `public/CNAME` file with the domain and remove `base`.

## Layout

```
src/
  assets/
    photos/<album-slug>/   album photos, globbed by src/data/dogs.ts
    photos/all-dogs/       group photos + family-tree and group illustrations
    brand/                 the logo (also the favicon), doghouse, thank-you dog
  components/              Header, Footer, SEO, Polaroid, PhotoGrid
  data/
    dogs.ts                albums, puppy profiles, family pieces, filters
    captions/              the per-photo captions, one file per album
  layouts/BaseLayout.astro fonts + chrome
  lib/                     base-path.ts, url.ts, images.ts
  pages/                   index (the gallery), about, 404
  styles/global.css        the whole design system
docs/screenshots/          README images
```

## Notes

- **Captions live beside the data.** `src/data/captions/` holds one file per album, keyed by filename; `dogs.ts` falls back to the dog's name if a caption is missing. Adding a photo means dropping it in the album folder and adding one caption line.
- **Optimized at build time.** Sources are pre-sized to 1440px, then `astro:assets` emits WebP at five widths per photo, with the widest variant reused for the lightbox so the original file is never published.
- **Almost no JavaScript.** The only client script is the lightbox and gallery filter; the page works without it.
- **Accessible by default.** One `h1` per page, alt text on every photo, labelled controls, AA contrast, visible focus, `prefers-reduced-motion` respected, and no horizontal scroll from 320px up.
- **The logo is the favicon.** `src/assets/brand/logo.jpg` is the project's own mark; it is rendered in the header and exported as `public/favicon.png`.
