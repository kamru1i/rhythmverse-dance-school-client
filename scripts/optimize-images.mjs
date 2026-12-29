import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const BANNER_DIR = path.join(ROOT, "src", "assets", "home", "banner");
const PUBLIC_DIR = path.join(ROOT, "public");

const KEEP_BASENAMES = new Set([
  "Contemporary-Fusion-dance",
  "hip-hop-dance",
  "Street-Dance",
  "ballet-dance",
  "folk-culture-dance",
  "ballroom-dance",
  "jaaz-dance",
  "latin-dance",
  "Musical-Theater-Dance",
  "Contemporary-dance-2",
]);

async function optimizeBanners() {
  const files = await fs.readdir(BANNER_DIR);
  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of files) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;
    const fullPath = path.join(BANNER_DIR, file);
    const stat = await fs.stat(fullPath);
    const base = file.replace(/\.(jpe?g|png)$/i, "");
    totalBefore += stat.size;

    if (!KEEP_BASENAMES.has(base)) {
      await fs.unlink(fullPath);
      console.log(`Removed unused duplicate: ${file}`);
      continue;
    }

    const outPath = path.join(BANNER_DIR, `${base}.webp`);
    await sharp(fullPath)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outPath);

    const outStat = await fs.stat(outPath);
    totalAfter += outStat.size;
    await fs.unlink(fullPath);
    console.log(
      `Converted ${file}: ${(stat.size / 1024).toFixed(0)} KB -> ${(
        outStat.size / 1024
      ).toFixed(0)} KB`
    );
  }

  console.log(
    `Total banners: ${(totalBefore / 1024 / 1024).toFixed(2)} MB -> ${(
      totalAfter /
      1024 /
      1024
    ).toFixed(2)} MB`
  );
}

async function generateOgImage() {
  await fs.mkdir(PUBLIC_DIR, { recursive: true });
  const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0f0d13" />
        <stop offset="55%" stop-color="#2a1126" />
        <stop offset="100%" stop-color="#be185d" />
      </linearGradient>
      <radialGradient id="glow" cx="82%" cy="22%" r="48%">
        <stop offset="0%" stop-color="#fdd8d6" stop-opacity="0.32" />
        <stop offset="100%" stop-color="#fdd8d6" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)" />
    <rect width="1200" height="630" fill="url(#glow)" />
    <rect x="64" y="64" width="1072" height="502" rx="28" fill="none" stroke="#fdd8d6" stroke-opacity="0.28" stroke-width="2" />
    <text x="110" y="185" fill="#fdd8d6" font-family="Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="8">RHYTHMVERSE ACADEMY</text>
    <text x="110" y="290" fill="#ffffff" font-family="Georgia, serif" font-size="78" font-weight="700">RhythmVerse</text>
    <text x="110" y="372" fill="#fdd8d6" font-family="Georgia, serif" font-size="60" font-weight="600">Dance School</text>
    <text x="110" y="446" fill="#f3e8ee" font-family="Arial, sans-serif" font-size="28" font-weight="400">Master classical, contemporary &amp; street movement with world-class mentors.</text>
    <rect x="110" y="488" width="210" height="44" rx="22" fill="#fdd8d6" />
    <text x="215" y="517" text-anchor="middle" fill="#181420" font-family="Arial, sans-serif" font-size="18" font-weight="700">Explore Classes</text>
    <text x="355" y="517" fill="#f3e8ee" font-family="Arial, sans-serif" font-size="20">rhythmverse-dance-school.web.app</text>
  </svg>`;

  await sharp(Buffer.from(svg))
    .png({ compressionLevel: 9 })
    .toFile(path.join(PUBLIC_DIR, "og-image.png"));
  console.log("Generated public/og-image.png (1200x630)");
}

await optimizeBanners();
await generateOgImage();
