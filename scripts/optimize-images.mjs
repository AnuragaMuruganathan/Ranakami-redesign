// Shrinks public/images for deployment: every photo becomes a WebP no longer
// than 1920px on its long edge, decorative PNGs become small alpha WebPs.
// Run after fetch-assets.mjs. Safe to re-run: files already optimised are skipped.
// Originals are moved to .image-originals/ (git-ignored), never deleted.
import sharp from "sharp";
import { readdir, readFile, stat, rename, mkdir, copyFile } from "node:fs/promises";
import path from "node:path";

sharp.cache(false);

const DIR = path.join(process.cwd(), "public", "images");
const ARCHIVE = path.join(process.cwd(), ".image-originals");
// assets the site no longer references
const UNUSED = new Set([
  "leaf-2.png",
  "ylang-3.png",
  "energetic-facelift.webp",
  "reiki-balance.webp",
  "sanctuary-7613.webp",
  "sanctuary-7624.webp",
  "sanctuary-7626.webp",
]);
// phone shots whose pool reads electric blue next to the plum palette
const GRADE = { "sanctuary-7621.webp": 0.85, "sanctuary-7623.webp": 0.8 };
const MAX = 1920;
// brand files referenced by exact name elsewhere (metadata, JSON-LD)
const KEEP = new Set(["favicon.jpg", "logo.png"]);
// decorative cut-outs: rendered at most ~320 CSS px wide
const DECOR = { "ylang-2.png": 512, "leaf-5.png": 640, "line.png": 640 };

const kb = (n) => `${Math.round(n / 1024)}KB`;
let before = 0;
let after = 0;

await mkdir(ARCHIVE, { recursive: true });

for (const name of (await readdir(DIR)).sort()) {
  if (KEEP.has(name) || name.endsWith(".tmp")) continue;
  const src = path.join(DIR, name);
  if (UNUSED.has(name)) {
    // never overwrite an original that is already archived under this name
    const kept = await stat(path.join(ARCHIVE, name)).then(() => true, () => false);
    await rename(src, path.join(ARCHIVE, kept ? `${name}.optimised` : name));
    console.log(`${name.padEnd(28)} unused, archived`);
    continue;
  }
  const out = path.join(DIR, name.replace(/\.(jpe?g|png|webp)$/i, ".webp"));
  const size = (await stat(src)).size;
  const input = await readFile(src);
  const meta = await sharp(input).metadata();
  const decor = DECOR[name];
  const longEdge = Math.max(meta.width, meta.height);

  if (!decor && meta.format === "webp" && longEdge <= MAX) {
    before += size;
    after += size;
    continue;
  }

  const img = sharp(input).rotate();
  if (decor) img.resize({ width: decor, withoutEnlargement: true });
  else img.resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true });
  if (GRADE[name]) img.modulate({ saturation: GRADE[name] });
  const tmp = `${out}.tmp`;
  await img.webp(decor ? { quality: 82, alphaQuality: 90, effort: 6 } : { quality: 78, effort: 6 }).toFile(tmp);

  if (src === out) await copyFile(src, path.join(ARCHIVE, name));
  else await rename(src, path.join(ARCHIVE, name));
  await rename(tmp, out);
  const next = (await stat(out)).size;
  before += size;
  after += next;
  console.log(`${name.padEnd(28)} ${kb(size).padStart(7)} -> ${kb(next).padStart(6)}  ${path.basename(out)}`);
}

console.log(`\nTotal ${kb(before)} -> ${kb(after)}`);
