// Downloads the original ranakami.com assets into public/images.
// The old WordPress host has an expired TLS certificate, so verification is
// disabled for that single host only. Re-run safely: existing files are skipped.
import https from "node:https";
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const BASE = "https://ranakami.com/wp-content/uploads/";
const OUT = path.join(process.cwd(), "public", "images");
const agent = new https.Agent({ rejectUnauthorized: false });

// local name -> candidate remote paths (first that succeeds wins)
const ASSETS = {
  // brand
  "logo.png": ["ranakami-logo-6-x-3-cm-350-x-100-px.png"],
  "favicon.jpg": ["ranakami-favicon-1-512-x-512-px.jpg"],
  "ylang-2.png": ["ylang-2.png"],
  "ylang-3.png": ["ylang-3.png"],
  "leaf-2.png": ["leaf-2.png"],
  "leaf-5.png": ["leaf-5.png"],
  "line.png": ["line-e1622624773406.png"],

  // sanctuary / home
  "sanctuary-7592.webp": ["IMG_7592-scaled.webp"],
  "sanctuary-7595.webp": ["IMG_7595-scaled.webp"],
  "sanctuary-7601.webp": ["IMG_7601-scaled.webp"],
  "sanctuary-7608.webp": ["IMG_7608-scaled.webp"],
  "sanctuary-7609.webp": ["IMG_7609-scaled.webp"],
  "sanctuary-7613.webp": ["IMG_7613-scaled.webp"],
  "sanctuary-7614.webp": ["IMG_7614-scaled.webp"],
  "sanctuary-7621.webp": ["IMG_7621-scaled.webp"],
  "sanctuary-7623.webp": ["IMG_7623-scaled.webp"],
  "sanctuary-7624.webp": ["IMG_7624-scaled.webp"],
  "sanctuary-7626.webp": ["IMG_7626-scaled.webp"],
  "sanctuary-7628.webp": ["IMG_7628-scaled.webp"],
  "sanctuary-7629.webp": ["IMG_7629-scaled.webp"],
  "sanctuary-7630.webp": ["IMG_7630-scaled.webp"],
  "story.jpg": ["bf9f327d-e4a4-455b-b1c1-8d75cb018241.jpg"],
  "homebase.jpg": ["IMG_6293-scaled.jpg", "IMG_6293.jpg"],

  // services
  "access-bars.webp": ["IMG_1311-1-scaled.webp"],
  "energetic-facelift.jpg": ["IMG_0295.jpg"],
  "chakra-silhouette.webp": ["silhouette-of-a-person-doing-yoga-with-the-root-ch-2025-02-02-14-56-03-utc-scaled.webp"],
  "chakra-crystals.webp": ["healing-chakra-crystal-grid-therapy-rituals-with-2025-02-21-13-43-42-utc-scaled.webp"],
  "pranic-healing.jpg": ["side-view-therapist-helping-woman-heal-scaled.jpg"],
  "pranic-hands.jpg": ["cropentropycstinysrgbfitmaxfmjpgixidM3w1Mzc1fDB8MXxzZWFyY2h8MXx8cHJhbmljJTIwaGVhbGluZ3xlbnwwfHx8fDE3MzE1NzAwMTF8MAixlibrb-4.0.3q80w1080type.jpg"],
  "reiki.jpg": ["young-woman-receiving-reiki-treatment-2024-10-16-03-49-08-utc-1-scaled.jpg"],
  "reiki-balance.jpg": ["concept-of-balance-and-harmony-stone-stack-on-th-2024-10-23-07-54-39-utc-1-1-scaled.jpg"],
  "hatha-yoga.webp": ["d77543c2-7bc9-4e5a-8e1a-d05a1b9550df.webp"],
  "hatha-yoga-2.jpg": ["d77543c2-7bc9-4e5a-8e1a-d05a1b9550df-2.jpg"],
  "mat-pilates.webp": ["parivrtta-janu-sirsasana-exercices-2024-10-18-05-47-51-utc-1.webp"],
  "mat-pilates-2.jpg": ["cropentropycstinysrgbfitmaxfmjpgixidMnw1Mzc1fDB8MXxzZWFyY2h8MTE5fHxoZWFsdGh5fGVufDB8fHx8MTY0OTE0Mjc3NQixlibrb-1.2.1q80w1080type.jpg"],
  "qigong.jpg": ["PHOTO-2025-04-18-16-00-56.jpg"],
  "rhasa-movement.jpg": ["portrait-of-beautiful-woman-in-white-dress-and-man-2025-03-09-03-51-57-utc-scaled.jpg"],
  "soul-reading.jpg": ["young-woman-in-yoga-pose-sitting-near-waterfall-2025-01-16-14-23-27-utc-1-scaled.jpg"],
  "soul-reading-2.jpg": ["meditating-at-home-with-incense-sticks-fingers-in-2024-10-18-09-57-58-utc-1-scaled.jpg"],
  "tarot.jpg": ["fortune-teller-with-tarot-cards-2025-01-27-05-53-40-utc-2-scaled.jpg"],
  "tarot-2.jpg": ["assorted-tarot-cards-scattered-on-a-table-seamles-2025-03-27-02-26-30-utc-1-scaled.jpg"],
  "sound-journey.jpg": ["singing-bowl-placed-tree-log-surrounded-by-autumn-leaves-scaled.jpg"],
  "guasha.jpg": ["skin-care-concept-with-face-roller-on-wooden-table-2025-03-25-23-43-16-utc-1-scaled.jpg"],
  "water-purification.webp": ["IMG_9031-scaled.webp"],
  "water-purification-2.jpg": ["IMG_2996.jpg"],
  "om-chanting.jpg": ["spiritual-accessories-and-yoga-meditation-2024-10-12-04-47-48-utc-3.jpg"],
  "inner-child.webp": ["soul-theraphy-scaled.webp"],
  "nature-mandala.jpg": ["natural-materials-for-creativity-mandalas-from-na-2024-10-18-05-17-26-utc-1-scaled.jpg"],
  "nature-mandala-2.jpeg": ["WhatsApp-Image-2025-11-22-at-14.49.42.jpeg"],
  "cacao.webp": ["person-giving-ceremonial-cacao-in-cup-chocolate-d-2025-03-06-01-26-36-utc-scaled.webp"],

  // journal
  "journal-ubud.webp": ["declan-young-LUkYii8R7uI-unsplash-scaled.webp", "declan-young-LUkYii8R7uI-unsplash.webp", "declan-young-LUkYii8R7uI-unsplash-2048x1365.webp"],
  "journal-temple.jpg": ["floating-temple-in-bali-indonesia-2022-11-16-15-25-04-utc-scaled.jpg", "floating-temple-in-bali-indonesia-2022-11-16-15-25-04-utc.jpg", "floating-temple-in-bali-indonesia-2022-11-16-15-25-04-utc-2048x1365.jpg"],
};

function get(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { agent, headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error(`${res.statusCode} ${url}`));
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks)));
      })
      .on("error", reject);
  });
}

const exists = (p) => access(p).then(() => true, () => false);

await mkdir(OUT, { recursive: true });
let failed = 0;
for (const [name, candidates] of Object.entries(ASSETS)) {
  const dest = path.join(OUT, name);
  if (await exists(dest)) continue;
  let ok = false;
  for (const remote of candidates) {
    try {
      await writeFile(dest, await get(BASE + remote));
      console.log(`✓ ${name}  <- ${remote}`);
      ok = true;
      break;
    } catch {}
  }
  if (!ok) {
    failed++;
    console.error(`✗ ${name}`);
  }
}
process.exitCode = failed ? 1 : 0;
