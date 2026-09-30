#!/usr/bin/env node
/* ════════════════════════════════════════
   BUDA HACK SECURITY — rss.xml generator (no dependencies)

   Reads data/updates.json and writes rss.xml next to index.html.
   Runs automatically on Vercel (vercel.json → buildCommand).
   Local preview:  node scripts/build-rss.mjs

   Invalid data makes the build fail on purpose, so a broken
   updates.json never reaches production (the last good deploy stays live).
════════════════════════════════════════ */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const SITE_URL = 'https://www.budahacksecurity.fun/';
const FEED_TITLE = 'Buda Hack Security — Updates';
const FEED_DESCRIPTION = 'New labs, write-ups and Red Team docs from Buda Hack Security.';
const MAX_ITEMS = 50;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = path.join(root, 'data', 'updates.json');
const outPath = path.join(root, 'rss.xml');

function xml(value) {
  return String(value)
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function absoluteUrl(link) {
  const url = new URL(link, SITE_URL);
  if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error(`unsupported link protocol: ${link}`);
  return url.href;
}

function rfc822(isoDate) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!m) throw new Error(`date must be YYYY-MM-DD, got "${isoDate}"`);
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12));
  if (Number.isNaN(d.getTime())) throw new Error(`invalid date "${isoDate}"`);
  return d.toUTCString();
}

function validate(entries) {
  if (!Array.isArray(entries)) throw new Error('"entries" must be an array');
  const ids = new Set();
  entries.forEach((e, i) => {
    const where = `entries[${i}]`;
    for (const field of ['id', 'date', 'title']) {
      if (!e || typeof e[field] !== 'string' || !e[field].trim()) throw new Error(`${where}.${field} is required`);
    }
    if (!/^[A-Za-z0-9_-]+$/.test(e.id)) throw new Error(`${where}.id may only contain letters, numbers, "-" and "_"`);
    if (ids.has(e.id)) throw new Error(`${where}.id "${e.id}" is duplicated`);
    ids.add(e.id);
    rfc822(e.date);
    if (e.link) absoluteUrl(e.link);
  });
}

async function main() {
  const data = JSON.parse(await readFile(dataPath, 'utf8'));
  validate(data.entries);

  const entries = [...data.entries]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, MAX_ITEMS);

  const updatesPage = absoluteUrl('updates.html');
  const items = entries.map((e) => {
    const permalink = `${updatesPage}#${e.id}`;
    const link = e.link ? absoluteUrl(e.link) : permalink;
    return [
      '    <item>',
      `      <title>${xml(e.title)}</title>`,
      `      <link>${xml(link)}</link>`,
      `      <guid isPermaLink="true">${xml(permalink)}</guid>`,
      `      <pubDate>${rfc822(e.date)}</pubDate>`,
      e.description ? `      <description>${xml(e.description)}</description>` : null,
      '    </item>'
    ].filter(Boolean).join('\n');
  });

  const feedUrl = absoluteUrl('rss.xml');
  const lastBuild = entries.length ? rfc822(entries[0].date) : new Date().toUTCString();
  const out = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(FEED_TITLE)}</title>
    <link>${xml(updatesPage)}</link>
    <description>${xml(FEED_DESCRIPTION)}</description>
    <language>en</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <atom:link href="${xml(feedUrl)}" rel="self" type="application/rss+xml"/>
${items.join('\n')}
  </channel>
</rss>
`;
  await writeFile(outPath, out, 'utf8');
  console.log(`[rss] wrote ${path.relative(root, outPath)} with ${entries.length} item(s)`);
}

main().catch((err) => {
  console.error(`[rss] build failed: ${err.message}`);
  process.exit(1);
});
