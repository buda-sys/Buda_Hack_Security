#!/usr/bin/env node
/* ════════════════════════════════════════
   BUDA HACK SECURITY — light theme generator (no dependencies)

   Every page has its own inline <style> full of hard-coded dark colours.
   This script reads those styles (plus assets/css/main.css) and writes, per
   page, assets/css/light/<page>.css with the same selectors re-coloured for
   a white background, scoped to html[data-theme="light"].

   Runs on Vercel before deploy (vercel.json → buildCommand) and locally:
       node scripts/build-light-theme.mjs
   Hand-written light tweaks live in assets/css/theme-light.css, which is
   loaded AFTER the generated file and therefore wins.

   The colour mapping (convertColor) is mirrored in assets/js/theme.js for
   inline style="" attributes — keep both in sync.
════════════════════════════════════════ */
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'assets', 'css', 'light');
const PREFIX = 'html[data-theme="light"]';

/* Components that intentionally stay dark in light mode */
const KEEP_DARK = /terminal|term-|card-thumb|wu-thumb|proj-thumb|thumb-badges|diff-badge|plat-badge|type-badge|(^|[\s>+~,(])\.t-|loader|code-|cwb-|hljs|(^|[\s>])pre\b|(^|[\s>])code\b|#markdown-container pre/i;

const COLOR_PROPS = /^(color|background|background-color|background-image|border|border-(top|right|bottom|left)|border(-(top|right|bottom|left))?-color|outline|outline-color|box-shadow|fill|stroke|caret-color|text-decoration-color|column-rule-color|scrollbar-color)$/i;

/* ── colour maths ── */
const NAMED = { white: [255, 255, 255, 1], black: [0, 0, 0, 1] };
const LITERAL_RE = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black)\b/g;

function parse(lit) {
  lit = lit.toLowerCase();
  if (NAMED[lit]) return NAMED[lit].slice();
  if (lit[0] === '#') {
    let h = lit.slice(1);
    if (h.length === 3 || h.length === 4) h = h.split('').map((c) => c + c).join('');
    if (h.length !== 6 && h.length !== 8) return null;
    const n = (i) => parseInt(h.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
  }
  const parts = lit.replace(/rgba?\(|\)/g, '').split(/[\s,/]+/).filter(Boolean);
  if (parts.length < 3) return null;
  const ch = (v) => (v.endsWith('%') ? parseFloat(v) * 2.55 : parseFloat(v));
  const a = parts[3] === undefined ? 1 : (parts[3].endsWith('%') ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]));
  const out = [ch(parts[0]), ch(parts[1]), ch(parts[2]), a];
  return out.some(Number.isNaN) ? null : out;
}

function toHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [h * 60, s, l];
}

function fromHsl(h, s, l) {
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0) * 255, f(8) * 255, f(4) * 255];
}

function fmt([r, g, b, a]) {
  r = Math.round(r); g = Math.round(g); b = Math.round(b);
  if (a >= 0.999) return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
  return `rgba(${r},${g},${b},${+a.toFixed(3)})`;
}

function luminance([r, g, b]) {
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
const PAGE_LUM = luminance([245, 246, 248]);
const contrast = (rgb) => (PAGE_LUM + 0.05) / (luminance(rgb) + 0.05);

const INK = [13, 17, 23], BODY = [57, 65, 80], MUTED = [91, 100, 114], FAINT = [170, 178, 191], LINE = [15, 23, 42];

/* kind: 'bg' | 'text' | 'border' | 'shadow' */
export function convertColor(lit, kind) {
  const c = parse(lit);
  if (!c) return lit;
  const [r, g, b, a] = c;
  if (a === 0) return lit;
  const [h, s, l] = toHsl(c);
  const neutral = s < 0.25 || Math.max(r, g, b) - Math.min(r, g, b) < 30;

  if (kind === 'text') {
    if (neutral) {
      if (l < 0.08) return lit;                       /* black text on bright fills */
      if (l >= 0.85) return fmt([...INK, a]);
      if (l >= 0.6) return fmt([...BODY, a]);
      if (l >= 0.27) return fmt([...MUTED, a]);
      return fmt([...FAINT, a]);
    }
    /* darken until it reaches >= 4.6:1 against the light page background */
    let L = Math.min(l, 0.5), rgb = fromHsl(h, Math.min(1, s), L);
    while (contrast(rgb) < 4.6 && L > 0.05) { L -= 0.01; rgb = fromHsl(h, Math.min(1, s), L); }
    return fmt([...rgb, a]);
  }

  if (kind === 'bg') {
    if (neutral) {
      if (l < 0.5) {                                   /* dark surface → light surface */
        const v = Math.max(0.86, Math.min(1, 0.985 - l * 0.45)) * 255;
        return fmt([v - 2, v - 1, v, a]);
      }
      if (a >= 0.9) return lit;                        /* solid white fills stay */
      return fmt([...LINE, Math.min(a * 1.2, 0.12)]);   /* faint white wash → faint grey wash */
    }
    if (l < 0.2) {                                     /* near-black tinted surface */
      const v = Math.max(0.88, 0.985 - l * 0.45) * 255;
      return fmt([v - 2, v - 1, v, a]);
    }
    return lit;                                        /* coloured tints/fills read fine on white */
  }

  if (kind === 'border') {
    if (neutral) {
      if (l >= 0.5) return fmt([...LINE, Math.min(Math.max(a * 1.5, 0.08), 0.28)]);
      return fmt([213, 218, 225, a]);
    }
    const maxL = h >= 38 && h <= 70 ? 0.3 : 0.38;
    return fmt([...fromHsl(h, s, Math.min(l, maxL)), a]);
  }

  /* shadow / glow */
  if (neutral && l < 0.5) return fmt([...LINE, Math.min(a, 0.12)]);
  if (neutral) return fmt([...LINE, Math.min(a * 0.3, 0.1)]);
  return fmt([r, g, b, a * 0.45]);
}

function kindFor(prop) {
  prop = prop.toLowerCase();
  if (prop === 'box-shadow') return 'shadow';
  if (prop.startsWith('background')) return 'bg';
  if (prop.startsWith('border') || prop.startsWith('outline') || prop === 'column-rule-color') return 'border';
  return 'text';
}

/* ── tiny CSS parser: rules, @media/@supports (recursed), other at-rules skipped ── */
function parseBlocks(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const out = [];
  let i = 0;
  function readBlock(start) {           /* returns index after matching } */
    let depth = 0;
    for (let j = start; j < css.length; j++) {
      if (css[j] === '{') depth++;
      else if (css[j] === '}') { depth--; if (depth === 0) return j + 1; }
    }
    return css.length;
  }
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open === -1) break;
    const head = css.slice(i, open).trim();
    const end = readBlock(open);
    const body = css.slice(open + 1, end - 1);
    if (head.startsWith('@media') || head.startsWith('@supports')) {
      out.push({ at: head, children: parseBlocks(body) });
    } else if (!head.startsWith('@')) {
      out.push({ selector: head.replace(/^[;\s}]+/, ''), body });
    }
    i = end;
  }
  return out;
}

function splitDecls(body) {
  const decls = [];
  let buf = '', depth = 0;
  for (const ch of body) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { decls.push(buf); buf = ''; } else buf += ch;
  }
  if (buf.trim()) decls.push(buf);
  return decls.map((d) => {
    const k = d.indexOf(':');
    if (k === -1) return null;
    return { prop: d.slice(0, k).trim(), value: d.slice(k + 1).trim() };
  }).filter(Boolean);
}

function scopeSelector(sel) {
  return sel.split(',').map((s) => s.trim()).filter(Boolean).map((s) => {
    if (/^(html|:root)\b/i.test(s)) return s.replace(/^(html|:root)/i, PREFIX);
    if (/^body\b/i.test(s)) return `${PREFIX} ${s}`;
    return `${PREFIX} ${s}`;
  }).join(',\n');
}

function transform(blocks, indent = '') {
  const lines = [];
  for (const b of blocks) {
    if (b.children) {
      const inner = transform(b.children, indent + '  ');
      if (inner.length) lines.push(`${indent}${b.at} {`, ...inner, `${indent}}`);
      continue;
    }
    if (!b.selector || /^:root$/i.test(b.selector) || /(^|,)\s*::?-webkit-scrollbar/.test(b.selector)) continue;
    const selectors = b.selector.split(',').map((s) => s.trim()).filter((s) => s && !KEEP_DARK.test(s));
    if (!selectors.length) continue;
    const decls = splitDecls(b.body)
      .filter((d) => COLOR_PROPS.test(d.prop) && /#[0-9a-f]{3,8}\b|rgba?\(|\bwhite\b|\bblack\b|var\(--/i.test(d.value));
    if (!decls.length) continue;
    const body = decls.map((d) => {
      const kind = kindFor(d.prop);
      let value = d.value.replace(LITERAL_RE, (m) => convertColor(m, kind));
      /* the accent vars turn dark amber for text; as a FILL the brand yellow stays */
      if (kind === 'bg') value = value.replace(/var\(--(?:green|g|y|yellow|y2|green-glow)\)/g, '#ffe600');
      return `${indent}  ${d.prop}: ${value};`;
    });
    lines.push(`${indent}${scopeSelector(selectors.join(', ')).replace(/\n/g, '\n' + indent)} {`, ...body, `${indent}}`);
  }
  return lines;
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const pages = (await readdir(root)).filter((f) => f.endsWith('.html'));
  const sources = [{ name: 'main', css: await readFile(path.join(root, 'assets/css/main.css'), 'utf8') }];
  for (const page of pages) {
    const html = await readFile(path.join(root, page), 'utf8');
    const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
    sources.push({ name: page.replace(/\.html$/, ''), css });
  }
  for (const src of sources) {
    const rules = transform(parseBlocks(src.css));
    const header = `/* AUTO-GENERATED by scripts/build-light-theme.mjs from ${src.name === 'main' ? 'assets/css/main.css' : src.name + '.html'} — do not edit */\n`;
    await writeFile(path.join(outDir, `${src.name}.css`), header + rules.join('\n') + '\n', 'utf8');
  }
  console.log(`[light-theme] generated ${sources.length} file(s) in assets/css/light/`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(`[light-theme] build failed: ${err.message}`);
    process.exit(1);
  });
}
