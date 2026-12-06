# Features — The Puppergram

Product-state notes. Updated when features change, not when instructions change.

## Family

Three grown dogs and seven puppies, ten in all.

- **AeAe** (oldest) and **Callie** (2nd) — the family dogs, in the `aeae-callie` album.
- **Bambi** (3rd, "Mama") — bought from a fish vendor for ₱500; had a litter of seven with a stray. In the `bambi` album.
- **The litter** — seven puppies, all rehomed and mostly renamed, in the `puppies` album:

  | # | Name | New name | Sex |
  |---|---|---|---|
  | 1 | Kuya | Freddie | boy |
  | 2 | Tuldok | Wolvie | boy |
  | 3 | Botchog | Wendy | girl |
  | 4 | Fourth | unknown | boy |
  | 5 | Bambi Jr. | unknown | girl |
  | 6 | Panda | Panda | boy |
  | 7 | Dahlia | Dahlia | girl |

## Pages

Only two content pages (plus a 404):

| Route | What it is |
|---|---|
| `/` | The gallery: masthead, filter chips, and a masonry grid of polaroids (photo + caption). Click a photo for a full-size lightbox with arrow-key navigation. |
| `/about/` | The pups: a section each for AeAe & Callie (one portrait of each, side by side), Bambi (one portrait), and the litter (seven profile cards: photo, name, birth order, both names, a line on character), then the "whole family" section with the family-tree illustration, the litter-together photo, and the group photos. |
| `/404` | Not-found page (not linked in the nav). |

## Behaviours

- **Filtering** (`PhotoGrid.astro`): chips filter the polaroids by dog — All, AeAe, Callie, Bambi, The puppies. A photo tags itself with every dog it shows (`data-dogs`), so a photo of both AeAe and Callie appears under either. Updates a `sr-only` live-region count.
- **Lightbox** (`PhotoGrid.astro`): native `<dialog>` inside a polaroid frame; opens the widest pre-rendered WebP; ArrowLeft/ArrowRight navigate within visible photos; Esc/backdrop/close-button dismiss.
- **No client framework, no theme toggle.** The only script is the gallery filter + lightbox.

## Content model

- `src/data/dogs.ts` — three albums (`aeae-callie`, `bambi`, `puppies`) plus `PUPPIES` (the seven profiles), `FAMILY_META` (three `all-dogs/` pieces), and `DOG_FILTERS`. Photos are globbed from `src/assets/photos/<slug>/`; `whoFor()` names the dog, `dogsFor()` sets the filter tags, `naturalCompare()` sorts. The About page picks its portraits by filename via a small `byFile()` helper.
- `src/data/captions/<album>.ts` — the caption per filename, merged by `captions/index.ts` and read in `dogs.ts`. Falling back to the dog's name if a caption is missing.
- `src/assets/photos/all-dogs/` — not an album; the family-tree and group illustrations plus two real group photos, shown with the litter photo in the "whole family" section.

## Known limits

- Captions were written from looking at each photo; they are descriptive but subjective.
- Source photos are pre-sized to 1440px, so the lightbox image is 1440px at most.
- A video of Bambi was supplied and deliberately left out of the site (photos only).
- The site is light-only by design; there is no dark theme.
