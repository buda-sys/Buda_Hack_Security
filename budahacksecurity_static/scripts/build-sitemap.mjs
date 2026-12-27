#!/usr/bin/env node
/* ════════════════════════════════════════
   BUDA HACK SECURITY — sitemap.xml generator (no dependencies)

   Reads data/writeups.json and writes sitemap.xml next to index.html.
   Lists the static pages plus one URL per write-up (ver.html?doc=<slug>).
   Runs automatically on Vercel (vercel.json → buildCommand).
   Local preview:  node scripts/build-sitemap.mjs
════════════════════════════════════════ */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const SITE_URL = 'https://www.budahacksecurity.fun';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outPath = path.join(root, 'sitemap.xml');

// Static pages with a priority hint.
const STATIC = [
  ['/', '1.0'],
  ['/writeups.html', '0.9'],
  ['/redteam.html', '0.8'],
  ['/malwarelabs.html', '0.8'],
  ['/about.html', '0.6'],
  ['/projects.html', '0.6'],
  ['/gallery.html', '0.5'],
  ['/updates.html', '0.6'],
  ['/cyberspace.html', '0.5'],
  ['/contact.html', '0.4'],
  ['/disclaimer.html', '0.3'],
];

function xml(value) {
  return String(value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function isDate(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s); }

const today = new Date().toISOString().slice(0, 10);

const urls = [];
for (const [loc, priority] of STATIC) {
  urls.push({ loc: SITE_URL + loc, lastmod: today, priority });
}

let writeups = [];
try {
  writeups = JSON.parse(await readFile(path.join(root, 'data', 'writeups.json'), 'utf8'));
} catch (e) {
  console.error('[sitemap] could not read writeups.json:', e.message);
  process.exit(1);
}

for (const w of writeups) {
  if (!w || !w.slug) continue;
  const loc = `${SITE_URL}/ver.html?doc=${encodeURIComponent(w.slug)}`;
  urls.push({ loc, lastmod: isDate(w.date) ? w.date : today, priority: '0.7' });
}

const body = urls.map(u => (
  '  <url>\n' +
  `    <loc>${xml(u.loc)}</loc>\n` +
  `    <lastmod>${u.lastmod}</lastmod>\n` +
  `    <priority>${u.priority}</priority>\n` +
  '  </url>'
)).join('\n');

const doc = `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

await writeFile(outPath, doc, 'utf8');
console.log(`[sitemap] wrote sitemap.xml with ${urls.length} URL(s)`);
