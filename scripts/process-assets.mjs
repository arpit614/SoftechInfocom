// Generates web-ready brand assets from the source files in the project root.
// Run with: node scripts/process-assets.mjs
import sharp from 'sharp';
import ffmpegPath from 'ffmpeg-static';
import { execFileSync } from 'node:child_process';
import { mkdirSync, existsSync } from 'node:fs';

const SOFTECH_SRC = 'WhatsApp Image 2026-12-10 at 11.29.23 PM.jpeg';
const CONVERSANT_SRC = 'conversant-logo.png';
const GIF_SRC = 'softech_logo_premium.gif';

mkdirSync('public/brand', { recursive: true });
mkdirSync('public/media', { recursive: true });

/**
 * Removes a white background (GIMP-style "color to alpha") and optionally
 * recolours every pixel (e.g. to white for use on dark backgrounds).
 */
async function whiteToAlpha(input, region, out, { tint } = {}) {
  let img = sharp(input).removeAlpha();
  if (region) img = img.extract(region);
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const px = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    let a = Math.max(255 - r, 255 - g, 255 - b) / 255;
    // Clean up near-white JPEG noise.
    if (a < 0.06) a = 0;
    a = Math.min(1, a * 1.08);
    if (a === 0) continue;
    if (tint) {
      px[j] = tint[0]; px[j + 1] = tint[1]; px[j + 2] = tint[2];
    } else {
      px[j] = Math.max(0, Math.min(255, Math.round(255 - (255 - r) / a)));
      px[j + 1] = Math.max(0, Math.min(255, Math.round(255 - (255 - g) / a)));
      px[j + 2] = Math.max(0, Math.min(255, Math.round(255 - (255 - b) / a)));
    }
    px[j + 3] = Math.round(a * 255);
  }
  await sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 1 })
    .png({ compressionLevel: 9 })
    .toFile(out);
  console.log('✔', out);
}

const WHITE = [255, 255, 255];

// Softech Infocom — mark (SI), wordmark (text + "PRIVATE LIMITED"), full stacked logo.
const mark = { left: 500, top: 195, width: 510, height: 375 };
const wordmark = { left: 160, top: 610, width: 1220, height: 190 };
const full = { left: 150, top: 190, width: 1240, height: 615 };

await whiteToAlpha(SOFTECH_SRC, mark, 'public/brand/softech-mark.png');
await whiteToAlpha(SOFTECH_SRC, mark, 'public/brand/softech-mark-white.png', { tint: WHITE });
await whiteToAlpha(SOFTECH_SRC, wordmark, 'public/brand/softech-wordmark.png');
await whiteToAlpha(SOFTECH_SRC, wordmark, 'public/brand/softech-wordmark-white.png', { tint: WHITE });
await whiteToAlpha(SOFTECH_SRC, full, 'public/brand/softech-logo.png');
await whiteToAlpha(SOFTECH_SRC, full, 'public/brand/softech-logo-white.png', { tint: WHITE });

// Conversant (HR & Payroll Portal) — mark and full logo.
await whiteToAlpha(CONVERSANT_SRC, { left: 255, top: 275, width: 515, height: 320 }, 'public/brand/conversant-mark.png');
await whiteToAlpha(CONVERSANT_SRC, { left: 190, top: 275, width: 640, height: 460 }, 'public/brand/conversant-logo.png');

// Favicons from the SI mark, centred on a square canvas.
const markBuf = await sharp('public/brand/softech-mark.png').toBuffer();
for (const size of [32, 180, 512]) {
  const inner = Math.round(size * 0.86);
  const resized = await sharp(markBuf).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  const bg = size === 180 ? { r: 255, g: 255, b: 255, alpha: 1 } : { r: 0, g: 0, b: 0, alpha: 0 };
  const name = size === 180 ? 'apple-touch-icon.png' : `favicon-${size}.png`;
  await sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: resized, gravity: 'center' }])
    .png()
    .toFile(`public/${name}`);
  console.log('✔', `public/${name}`);
}

// Social share image (1200x630).
const logoForOg = await sharp('public/brand/softech-logo.png').resize(760, 380, { fit: 'inside' }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#ffffff' } })
  .composite([{ input: logoForOg, gravity: 'center' }])
  .jpeg({ quality: 88 })
  .toFile('public/og-image.jpg');
console.log('✔ public/og-image.jpg');

// Animated intro: 27 MB GIF -> lightweight WebM + MP4 (sped up 1.4x) + poster.
if (existsSync(GIF_SRC)) {
  const speed = 'setpts=PTS/1.4,fps=30,scale=960:-2:flags=lanczos,format=yuv420p';
  const run = (args) => execFileSync(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
  run(['-i', GIF_SRC, '-vf', speed, '-an', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '36', '-row-mt', '1', 'public/media/intro.webm']);
  run(['-i', GIF_SRC, '-vf', speed, '-an', '-c:v', 'libx264', '-crf', '26', '-preset', 'slow', '-movflags', '+faststart', 'public/media/intro.mp4']);
  run(['-sseof', '-0.2', '-i', GIF_SRC, '-frames:v', '1', '-vf', 'scale=960:-2', '-q:v', '3', 'public/media/intro-poster.jpg']);
  console.log('✔ public/media/intro.webm, intro.mp4, intro-poster.jpg');
}
