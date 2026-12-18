// Adds the share tags to the static export after `npm run build`.
// The protected index.html is the platform's and is left alone; this only edits dist/index.html.
// Run: node scripts/share-tags.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../dist/index.html', import.meta.url);
let html = readFileSync(file, 'utf8');
const icon = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='%230b1219'/><circle cx='32' cy='20' r='9' fill='%23ffb44c'/><path d='M22 30h20l-3 22H25z' fill='%23c8352b'/><path d='M23 38h18v5H23z' fill='%23e8eef2'/><path d='M8 54c8-5 16 5 24 0s16 5 24 0' stroke='%23e8eef2' stroke-width='4' fill='none'/></svg>";
const description = 'STORM: a 3D sailing game. Relight three buoys across a storm-wracked bay and reach harbour before the tide turns.';
const tags = [
  `<meta name="description" content="${description}" />`,
  '<meta name="theme-color" content="#0b1219" />',
  `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${icon}" />`,
  '<meta property="og:type" content="website" />',
  '<meta property="og:title" content="STORM" />',
  `<meta property="og:description" content="${description}" />`,
  '<meta property="og:image" content="./og.png" />',
  '<meta name="twitter:card" content="summary_large_image" />',
].join('\n    ');
html = html.replace(/<title>[^<]*<\/title>/, '<title>STORM: relight the buoys before the tide turns</title>');
html = html.replace(/\n\s*<meta name="description"[\s\S]*?summary_large_image" \/>/, '');
html = html.replace('</title>', `</title>\n    ${tags}`);
writeFileSync(file, html);
console.log('share tags written to dist/index.html');
