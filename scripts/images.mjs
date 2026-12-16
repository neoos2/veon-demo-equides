// Builds optimized AVIF/WebP images from the client's raw photos in src-img/ into public/img/.
// Raw files stay outside public/ so they are never published. Run: node scripts/images.mjs
import sharp from "sharp";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SRC = new URL("../src-img/", import.meta.url);
const OUT = new URL("../public/img/", import.meta.url);
mkdirSync(OUT, { recursive: true });

/** name -> [source file, widths, optional crop {width,height,left,top}] */
const jobs = [
  ["hero", "equides-hero-main.webp", [640, 1024, 1440]],
  ["plan", "equides-map-background.webp", [480, 750]],
  ["wellness", "wellness-center-main-photo-opt.webp", [768, 1240], { left: 200, top: 0, width: 1240, height: 500 }],
  ["golf", "golf-center-main-photo-opt.webp", [768, 1440]],
  ["padel", "padel-tenis-main-opt.webp", [768, 1440]],
  ["riding", "15-opt.webp", [413]],
  ["restaurant", "20-07-08-479-web2-opt.webp", [413]],
  ["chalet", "eq2_413x412-opt.webp", [413]],
  ["hall-detail", "19-11-05-288-opt.webp", [413]],
  ["kids", "kids-club-equikids-photo-1024x1024.webp", [480, 800]],
  ["room-chalet", "library/Classic-202-main-2.webp", [768, 1440]],
  ["bungalow", "library/bungalow-with-fireplace-main-2.webp", [768, 1440]],
  ["ballroom", "library/grand-ballroom-1-1.webp", [768, 1280]],
  ["lakeview", "library/terrasa-lake-view-main-photo.webp", [768, 1440]],
];

const sizes = {};
for (const [name, file, widths, crop] of jobs) {
  const src = new URL(file, SRC).pathname;
  const meta = crop ? { width: crop.width, height: crop.height } : await sharp(src).metadata();
  for (const w of widths) {
    const width = Math.min(w, meta.width ?? w);
    const base = (crop ? sharp(src).extract(crop) : sharp(src)).resize({ width, withoutEnlargement: true });
    await base.clone().avif({ quality: 52 }).toFile(new URL(`${name}-${w}.avif`, OUT).pathname);
    await base.clone().webp({ quality: 78 }).toFile(new URL(`${name}-${w}.webp`, OUT).pathname);
  }
  const ratio = (meta.height ?? 1) / (meta.width ?? 1);
  sizes[name] = { widths, w: widths.at(-1), h: Math.round(widths.at(-1) * ratio) };
  console.log(name, sizes[name]);
}

// Logo: client's crest, recoloured for dark backgrounds (monochrome #EDF0EA).
const logo = readFileSync(new URL("logo.svg", SRC), "utf8");
writeFileSync(new URL("logo-light.svg", OUT), logo.replaceAll("#4C6852", "#EDF0EA"));
writeFileSync(new URL("logo.svg", OUT), logo);
writeFileSync(new URL("../src/data/images.json", import.meta.url), JSON.stringify(sizes, null, 1));
