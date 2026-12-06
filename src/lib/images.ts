/**
 * One width ladder and one quality for every responsive photograph.
 *
 * Every call site uses the same `widths` array so the image service emits a
 * single encoding per photo and size. Sources are downscaled to 1440px, so the
 * ladder tops out there — a bigger width would be ignored.
 */
export const IMAGE_WIDTHS = [320, 480, 720, 1080, 1440];

export const IMAGE_QUALITY = 80;

/** Widest variant we build; the lightbox opens this instead of the source file. */
export const LIGHTBOX_WIDTH = IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
