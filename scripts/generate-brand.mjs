import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const fontkit = require('fontkit');
const sharp = require('sharp');
const root = process.cwd();
const font = fontkit.openSync(
  path.join(root, 'node_modules/@fontsource/manrope/files/manrope-latin-700-normal.woff'),
);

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

const monogram =
  '<path d="M7 47V17h8l13 16 13-16h8v30h-8V29L28 45 15 29v18H7Z"/><path d="M49 17h8v29c0 8-5 13-13 13-5 0-9-2-12-6l6-5c2 2 3 3 6 3 3 0 5-2 5-5V17Z"/>';
await fs.mkdir(path.join(root, 'public/brand'), { recursive: true });
for (const [name, color, muted, accent] of [
  ['mj-wordmark', '#f4f3f7', '#a4a3ad', '#a88bfa'],
  ['mj-wordmark-dark', '#11121a', '#575564', '#7651db'],
]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 64" fill="none"><title>Maria Jeelani Digital</title><g fill="${color}">${monogram}</g><g fill="${color}">${outline('maria jeelani', 24, 76, 38, -0.65)}</g><circle cx="231" cy="36" r="2.2" fill="${accent}"/><g fill="${muted}">${outline('DIGITAL', 7, 78, 53, 2.8)}</g></svg>`;
  await fs.writeFile(path.join(root, `public/brand/${name}.svg`), svg);
}

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs><radialGradient id="glow"><stop stop-color="#33204e"/><stop offset="1" stop-color="#08090d"/></radialGradient><linearGradient id="text"><stop stop-color="#b69aff"/><stop offset="1" stop-color="#8ce9f5"/></linearGradient></defs><rect width="1200" height="630" fill="#08090d"/><ellipse cx="940" cy="320" rx="390" ry="350" fill="url(#glow)"/><g fill="#f4f3f7" transform="translate(78 65) scale(.8)">${monogram}</g><g fill="#f4f3f7">${outline('maria jeelani', 26, 145, 99, -0.6)}</g><circle cx="314" cy="97" r="2.4" fill="#a88bfa"/><g fill="#f4f3f7">${outline('Beyond the', 78, 80, 250, -2)}${outline('ordinary.', 78, 80, 338, -2)}</g><g fill="url(#text)">${outline('Built for the', 78, 80, 426, -2)}${outline('extraordinary.', 78, 80, 514, -2)}</g><g fill="#a2a1ad">${outline('THOUGHTFUL DESIGN. PRACTICAL ENGINEERING.', 13, 82, 575, 1.2)}</g></svg>`;
await sharp(Buffer.from(og))
  .composite([
    {
      input: await sharp(path.join(root, 'public/images/hero-sculpture.webp'))
        .resize(590, 590)
        .toBuffer(),
      left: 650,
      top: 20,
    },
  ])
  .png()
  .toFile(path.join(root, 'public/og-image.png'));
console.log('Generated outlined wordmarks and Open Graph image.');
