// Trims the transparent padding off the supplied brand PNGs and emits tight,
// web-sized assets into public/brand/. Re-run after replacing any source logo:
//   node scripts/build-brand-assets.js
// Sources stay where the designer dropped them (public/lmlogo.png, etc.); only
// the files under public/brand/ are referenced by the site.
const sharp = require("sharp");
const fs = require("fs");

const OUT = "public/brand";
fs.mkdirSync(OUT, { recursive: true });

const JOBS = [
  { src: "public/lmlogo.png", out: `${OUT}/leadmighty-lockup.png`, width: 960 },
  { src: "public/lmlogosmall.png", out: `${OUT}/leadmighty-mark.png`, width: 512 },
  { src: "public/leadmightyHR/lmhrlogo.png", out: `${OUT}/leadmighty-hrms-lockup.png`, width: 1100 },
];

(async () => {
  for (const j of JOBS) {
    const buf = await sharp(j.src).trim({ threshold: 1 }).toBuffer();
    const meta = await sharp(buf).metadata();
    await sharp(buf)
      .resize({ width: Math.min(j.width, meta.width), withoutEnlargement: true })
      .png({ compressionLevel: 9 })
      .toFile(j.out);
    const after = await sharp(j.out).metadata();
    console.log(`${j.src} -> ${j.out}  ${meta.width}x${meta.height} => ${after.width}x${after.height}`);
  }
})();
