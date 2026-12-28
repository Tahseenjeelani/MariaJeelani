import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const fontkit = require('fontkit');
const sharp = require('sharp');
const root = process.cwd();
const sourcePath = path.join(root, 'assets/brand/jmt-core-logo-original.png');
const outputDirectory = path.join(root, 'public/brand');
const font = fontkit.openSync(
  path.join(root, 'node_modules/@fontsource/manrope/files/manrope-latin-700-normal.woff'),
);

/** Convert text to outlines so the social card does not depend on viewer fonts. */
function outline(text, size, x, y, tracking = 0) {
  const run = font.layout(text);
  const scale = size / font.unitsPerEm;
  let cursor = x;
  return run.glyphs
    .map((glyph, index) => {
      const position = run.positions[index];
      const result = `<path d="${glyph.path.toSVG()}" transform="translate(${cursor + position.xOffset * scale} ${y - position.yOffset * scale}) scale(${scale} ${-scale})"/>`;
      cursor += position.xAdvance * scale + tracking;
      return result;
    })
    .join('');
}

const { data, info } = await sharp(sourcePath).raw().toBuffer({ resolveWithObject: true });
if (info.channels !== 4) throw new Error('The authoritative logo must have an alpha channel.');

function contentBounds(xStart = 0, xEnd = info.width) {
  let minX = info.width;
  let minY = info.height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < info.height; y += 1) {
    for (let x = xStart; x < xEnd; x += 1) {
      const alpha = data[(y * info.width + x) * info.channels + 3];
      if (alpha <= 10) continue;
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }
  if (maxX < 0) throw new Error('No visible logo pixels were found.');
  return { minX, minY, maxX, maxY };
}

function paddedCrop(bounds, padding = 16) {
  const left = Math.max(0, bounds.minX - padding);
  const top = Math.max(0, bounds.minY - padding);
  const right = Math.min(info.width, bounds.maxX + padding + 1);
  const bottom = Math.min(info.height, bounds.maxY + padding + 1);
  return { left, top, width: right - left, height: bottom - top };
}

const fullCrop = paddedCrop(contentBounds());
// The supplied lockup has its standalone mark on the left and wordmark on the right.
// Stop at the transparent gap before the wordmark/tagline; padding on the right would
// otherwise pull a sliver of the neighbouring lettering into the standalone mark.
const markBounds = contentBounds(0, Math.floor(info.width * 0.52));
const markCrop = {
  left: Math.max(0, markBounds.minX - 20),
  top: Math.max(0, markBounds.minY - 20),
  width: Math.floor(info.width * 0.52) - Math.max(0, markBounds.minX - 20),
  height: Math.min(info.height, markBounds.maxY + 21) - Math.max(0, markBounds.minY - 20),
};

await fs.mkdir(outputDirectory, { recursive: true });
const fullLogo = await sharp(sourcePath)
  .extract(fullCrop)
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toBuffer();
const markLogo = await sharp(sourcePath)
  .extract(markCrop)
  .resize(512, 512, {
    fit: 'contain',
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toBuffer();

await sharp(fullLogo).toFile(path.join(outputDirectory, 'jmt-core-logo.png'));
await sharp(fullLogo)
  .webp({ quality: 90, effort: 5 })
  .toFile(path.join(outputDirectory, 'jmt-core-logo.webp'));
await sharp(markLogo).toFile(path.join(outputDirectory, 'jmt-core-mark.png'));
await sharp(markLogo)
  .webp({ quality: 90, effort: 5 })
  .toFile(path.join(outputDirectory, 'jmt-core-mark.webp'));
await sharp(markLogo).resize(64, 64).png().toFile(path.join(root, 'public/icon.png'));
await sharp(markLogo).resize(180, 180).png().toFile(path.join(root, 'public/apple-touch-icon.png'));

// Open Graph artwork uses the unmodified, cropped lockup rather than a vector approximation.
const ogLogo = await sharp(fullLogo).resize({ width: 570 }).png().toBuffer();
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="85%" cy="20%" r="80%">
      <stop stop-color="#123d63" stop-opacity=".85"/>
      <stop offset="1" stop-color="#08090d" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="text" x1="0" y1="0" x2="1" y2="0">
      <stop stop-color="#f4f3f7"/>
      <stop offset="1" stop-color="#8fd3ff"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#08090d"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <path d="M0 310H1200M0 560H1200M80 0V630M1120 0V630" stroke="#8fd3ff" stroke-opacity=".08"/>
  <g fill="#f4f3f7">${outline('Digital solutions.', 62, 70, 372, -1.5)}</g>
  <g fill="url(#text)">${outline('Real business impact.', 62, 70, 462, -1.5)}</g>
  <g fill="#a9b7c7">${outline('MULTIDISCIPLINARY BUSINESS & TECHNOLOGY SOLUTIONS', 14, 74, 548, 1.4)}</g>
</svg>`;
await sharp(Buffer.from(og))
  .composite([{ input: ogLogo, left: 64, top: 42 }])
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(path.join(root, 'public/og-image.png'));

console.log('Generated JMT Core transparent logo, mark, icons and Open Graph image.');
