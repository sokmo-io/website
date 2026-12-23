/** A sum of every file in public/images, set in vite.config.ts. */
declare const __IMAGES__: string;

/** The address of a picture in public/images. It changes with the pictures, because browsers keep them for 30 days. */
export function image(name: string) {
  return `/images/${name}?v=${__IMAGES__}`;
}
