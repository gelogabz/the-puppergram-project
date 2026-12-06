import type { ImageMetadata } from 'astro';
import { CAPTIONS } from './captions';

/**
 * Photo manifest.
 *
 * Each album is a folder under `src/assets/photos/`. The glob imports every
 * file as `ImageMetadata` so `astro:assets` can emit responsive variants at
 * build time. `all-dogs/` is not an album — it holds the group photographs and
 * illustrations used in the family section on the About page.
 */
const files = import.meta.glob<ImageMetadata>('../assets/photos/**/*.{jpg,jpeg,png}', {
  eager: true,
  import: 'default',
});

type AlbumSeed = {
  slug: string;
  name: string;
  tagline: string;
  blurb: string;
  coverFile: string;
};

const SEEDS: AlbumSeed[] = [
  {
    slug: 'aeae-callie',
    name: 'AeAe & Callie',
    tagline: 'The family pair',
    blurb:
      'The two dogs who started all of this: AeAe, the eldest, and Callie a year behind. Clingy, ridiculous, and never far from the camera.',
    coverFile: 'AeCallie5.jpg',
  },
  {
    slug: 'bambi',
    name: 'Bambi',
    tagline: 'The newest, and now a mother',
    blurb:
      'Bought from a fish vendor for ₱500 and part of the family ever since. She had a litter of seven with a stray, and turned out to be a very patient mother.',
    coverFile: '6DEC6FD4-D539-45CC-AD04-93B6FFF069B8.jpg',
  },
  {
    slug: 'puppies',
    name: 'The puppies',
    tagline: "Bambi's litter of seven",
    blurb:
      'Seven puppies, born to Bambi and a stray, all now rehomed and mostly renamed. Here is who they were — and who they became.',
    coverFile: 'IMG_0122.jpeg',
  },
];

export type Photo = {
  /** Filename on disk, e.g. `IMG_0377.jpeg`. */
  file: string;
  /** URL-safe id, unique across the site. */
  slug: string;
  /** Which dog(s) the photo shows. */
  who: string;
  /** The fun line printed under the photo. */
  caption: string;
  /** Album slug this photo belongs to. */
  album: string;
  /** Dogs to match against the gallery filter. */
  dogs: string[];
  src: ImageMetadata;
};

export type Album = AlbumSeed & { cover: Photo; photos: Photo[] };

export type PuppyProfile = {
  file: string;
  /** The name they had here. */
  name: string;
  /** The name their new owner gave them, or null if unknown. */
  newName: string | null;
  /** Birth order, 1 to 7. */
  order: number;
  sex: 'boy' | 'girl';
  blurb: string;
};

/** The litter, in birth order. */
export const PUPPIES: PuppyProfile[] = [
  {
    file: 'IMG_0377.jpeg',
    name: 'Kuya',
    newName: 'Freddie',
    order: 1,
    sex: 'boy',
    blurb: 'The eldest, and the most chill of the bunch. If he is not asleep, he is eating.',
  },
  {
    file: 'IMG_0384.jpeg',
    name: 'Tuldok',
    newName: 'Wolvie',
    order: 2,
    sex: 'boy',
    blurb: 'Feisty and protective — the first one to bark.',
  },
  {
    file: 'IMG_0386.jpeg',
    name: 'Botchog',
    newName: 'Wendy',
    order: 3,
    sex: 'girl',
    blurb: 'The silent bully. She will come to you for belly rubs, then playbite every one of her siblings.',
  },
  {
    file: 'IMG_0378.jpeg',
    name: 'Fourth',
    newName: null,
    order: 4,
    sex: 'boy',
    blurb: 'The crybaby, and the one the others picked on. He will cry over anything.',
  },
  {
    file: 'IMG_0382.jpeg',
    name: 'Bambi Jr.',
    newName: null,
    order: 5,
    sex: 'girl',
    blurb: "The fiercest of the litter, and Bambi's twin. The only one who growls and playbites her mother without fear.",
  },
  {
    file: 'IMG_0389.jpeg',
    name: 'Panda',
    newName: 'Panda',
    order: 6,
    sex: 'boy',
    blurb: 'The hungry one. First to eat solid food, and the fattest before they were all rehomed.',
  },
  {
    file: 'IMG_0277.jpeg',
    name: 'Dahlia',
    newName: 'Dahlia',
    order: 7,
    sex: 'girl',
    blurb: 'The youngest, pampered by both her mom and the humans in the house. First to open her eyes.',
  },
];

export type FamilyPhoto = { file: string; caption: string; alt: string; src: ImageMetadata };

const FAMILY_META = [
  {
    file: 'dog-fam-tree-updated.jpeg',
    caption: 'Where everybody fits, drawn out',
    alt: 'An illustrated family tree of the three grown dogs and the seven puppies, with their names and birth order.',
  },
  {
    file: 'puppies-dogs-art.jpeg',
    caption: 'All ten of them, painted for the wall',
    alt: 'An illustration of the three grown dogs and the seven puppies gathered together.',
  },
  {
    file: 'IMG_7347.jpeg',
    caption: 'All gathered at the door, just in case',
    alt: 'AeAe, Callie, and Bambi waiting together at a screen door.',
  },
  {
    file: 'IMG_9875.jpeg',
    caption: 'Turned into stickers, obviously',
    alt: 'Three die-cut stickers of AeAe, Bambi, and Callie on a dark surface.',
  },
];

/** Gallery filter chips, in display order. */
export const DOG_FILTERS = [
  { key: 'AeAe', label: 'AeAe' },
  { key: 'Callie', label: 'Callie' },
  { key: 'Bambi', label: 'Bambi' },
  { key: 'Puppies', label: 'The puppies' },
] as const;

/** Sort filenames the way a person reads them: IMG_2 before IMG_10. */
function naturalCompare(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
}

/** Which dog(s) a photo shows, derived from its filename. */
function whoFor(file: string, albumSlug: string): string {
  if (albumSlug === 'bambi') return 'Bambi';
  if (albumSlug === 'puppies') {
    if (file === 'IMG_0122.jpeg') return 'The litter';
    return PUPPIES.find((puppy) => puppy.file === file)?.name ?? 'A puppy';
  }
  const base = file.replace(/\.(jpe?g|png)$/i, '');
  if (/^AeCallie/.test(base)) return 'AeAe & Callie';
  if (/^AePup|^AeAe|^Aeae/.test(base)) return 'AeAe';
  if (/^Callie/.test(base)) return 'Callie';
  return 'AeAe & Callie';
}

/** Which filter keys a photo should match. */
function dogsFor(file: string, albumSlug: string): string[] {
  if (albumSlug === 'bambi') return ['Bambi'];
  if (albumSlug === 'puppies') return ['Puppies'];
  const base = file.replace(/\.(jpe?g|png)$/i, '');
  if (/^AeCallie/.test(base)) return ['AeAe', 'Callie'];
  if (/^Callie/.test(base)) return ['Callie'];
  if (/^AePup|^AeAe|^Aeae/.test(base)) return ['AeAe'];
  return ['AeAe', 'Callie'];
}

function photosIn(albumSlug: string): Photo[] {
  const prefix = `../assets/photos/${albumSlug}/`;
  return Object.entries(files)
    .filter(([path]) => path.startsWith(prefix))
    .map(([path, src]) => {
      const file = path.slice(prefix.length);
      const who = whoFor(file, albumSlug);
      return {
        file,
        slug: `${albumSlug}--${file.replace(/\.(jpe?g|png)$/i, '').toLowerCase()}`,
        who,
        caption: CAPTIONS[file] ?? who,
        album: albumSlug,
        dogs: dogsFor(file, albumSlug),
        src,
      };
    })
    .sort((a, b) => naturalCompare(a.file, b.file));
}

export const albums: Album[] = SEEDS.map((seed) => {
  const photos = photosIn(seed.slug);
  const cover = photos.find((photo) => photo.file === seed.coverFile) ?? photos[0];
  if (!cover) throw new Error(`Album "${seed.slug}" has no photos.`);
  return { ...seed, cover, photos };
});

export const allPhotos: Photo[] = albums.flatMap((album) => album.photos);

export const family: FamilyPhoto[] = FAMILY_META.map((meta) => {
  const src = files[`../assets/photos/all-dogs/${meta.file}`];
  if (!src) throw new Error(`Missing family photo: ${meta.file}`);
  return { ...meta, src };
});

/** Three grown dogs and seven puppies. */
export const TOTAL_DOGS = 3 + PUPPIES.length;
