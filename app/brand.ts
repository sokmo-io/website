/**
 * The files that people can download from /brand. The page shows them, and `npm run brand` puts them
 * in one ZIP. The logos are unchanged copies from design/logo/ of the sokmo and the pitu repository.
 */
export interface Logo {
  file: string;
  title: string;
  text: string;
  /** What it is, for the names of the download links. */
  label: string;
  /** The background it is for. */
  on: "white" | "dark" | "teal";
}

export const logos: Logo[] = [
  { file: "sokmo-logo-on-light", title: "On light", text: "Deep teal, near-black", label: "the logo for light backgrounds", on: "white" },
  { file: "sokmo-logo-on-dark", title: "On dark", text: "Teal, white", label: "the logo for dark backgrounds", on: "dark" },
];

export const marks: Logo[] = [
  { file: "sokmo-mark-on-light", title: "Deep teal", text: "On light, or when unsure", label: "the mark in deep teal", on: "white" },
  { file: "sokmo-mark-on-dark", title: "Teal", text: "Only on dark", label: "the mark in teal", on: "dark" },
  { file: "sokmo-mark-black", title: "Near-black", text: "One colour, on light", label: "the mark in near-black", on: "white" },
  { file: "sokmo-mark-white", title: "White", text: "One colour, on dark or teal", label: "the mark in white", on: "teal" },
];

export const pitu: Logo[] = [
  { file: "pitu-logo-on-light", title: "Logo", text: "On light", label: "the Pitu logo for light backgrounds", on: "white" },
  { file: "pitu-logo-on-dark", title: "Logo", text: "On dark", label: "the Pitu logo for dark backgrounds", on: "dark" },
  { file: "pitu-icon-on-light", title: "Icon", text: "On light", label: "the Pitu icon for light backgrounds", on: "white" },
  { file: "pitu-icon-on-dark", title: "Icon", text: "On dark", label: "the Pitu icon for dark backgrounds", on: "dark" },
];

/** The pictures of the home page, from public/images: name, width and height. */
export const pictures = {
  desktop: { title: "Desktop", size: [2880, 1800] },
  phone: { title: "Phone", size: [1170, 2532] },
} as const;

/**
 * The PNG of each picture is made from the WebP that the home page shows. This is a sum of those four
 * WebP files; a test compares it, so the page never offers an older panel than the home page.
 */
export const pictureSum = "03f5c7a89d";

export const zip = { file: "sokmo-brand.zip", size: "1.8 MB" };

/** Every file of the ZIP: its name in there, and where it is in this repository. */
export const files: [name: string, from: string][] = [
  ["README.txt", "public/brand/README.txt"],
  ...[...logos, ...marks, ...pitu].flatMap(({ file }) =>
    ["svg", "png"].map((type): [string, string] => [
      `${file.split("-")[0]}/${file}.${type}`,
      `public/brand/${file}.${type}`,
    ]),
  ),
  ...Object.keys(pictures).flatMap((device) =>
    ["light", "dark"].flatMap((theme): [string, string][] => [
      [`pictures/sokmo-${device}-${theme}.png`, `public/brand/sokmo-${device}-${theme}.png`],
      [`pictures/sokmo-${device}-${theme}.webp`, `public/images/${device}-${theme}.webp`],
    ]),
  ),
];
