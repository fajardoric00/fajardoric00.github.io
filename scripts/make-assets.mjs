// Generates site images from the source headshot. Run: npm run assets
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const SRC = 'ProfilePictureLINKEDIN.png';
const ACCENT = '#2dd4bf';
const BG = '#0b1120';

// 1) Square headshot crop (head and shoulders), excluding the watermark in the bottom-right corner.
await sharp(SRC)
  .extract({ left: 130, top: 90, width: 560, height: 560 })
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile('src/assets/headshot.jpg');

// 2) Favicon (SVG) and Apple touch icon (PNG)
const icon = (size) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">
  <rect width="64" height="64" rx="14" fill="${BG}"/>
  <text x="32" y="42" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="700" fill="${ACCENT}">AF</text>
</svg>`;
writeFileSync('public/favicon.svg', icon(64));
await sharp(Buffer.from(icon(180))).png().toFile('public/apple-touch-icon.png');

// 3) Open Graph image 1200x630
const photo = await sharp('src/assets/headshot.jpg')
  .resize(360, 360)
  .composite([{ input: Buffer.from('<svg width="360" height="360"><circle cx="180" cy="180" r="180"/></svg>'), blend: 'dest-in' }])
  .png()
  .toBuffer();
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${BG}"/>
  <rect x="80" y="150" width="6" height="250" rx="3" fill="${ACCENT}"/>
  <text x="120" y="230" font-family="Segoe UI, Arial, sans-serif" font-size="72" font-weight="700" fill="#f1f5f9">Alson Fajardo</text>
  <text x="120" y="300" font-family="Segoe UI, Arial, sans-serif" font-size="38" fill="${ACCENT}">Site Reliability Engineer</text>
  <text x="120" y="365" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#94a3b8">Observability · Cloud &amp; Identity · Microsoft 365</text>
  <circle cx="955" cy="315" r="186" fill="none" stroke="${ACCENT}" stroke-width="4"/>
</svg>`;
await sharp(Buffer.from(og))
  .composite([{ input: photo, left: 775, top: 135 }])
  .png({ compressionLevel: 9 })
  .toFile('public/og.png');

console.log('Assets generated.');
