/**
 * GitHub Pages no longer hosts the documentation: the official docs live on
 * https://splugins.net/docs and are built from the docs/ folder of this repo.
 *
 * This script writes one small redirect page per old URL. GitHub Pages cannot
 * send an HTTP 301, so each page uses an instant meta refresh plus a canonical
 * link, which search engines treat as a permanent redirect.
 *
 * static/ is still published as is, because images are linked from outside.
 *
 * Usage: node scripts/build-redirects.mjs   (output: build/)
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'build');
const SITE = 'https://splugins.net';

/** Old path (no slashes at either end) -> new path. */
const redirects = new Map([
  ['', '/docs'],
  ['purchase', '/plugins'],
  ['blackfriday', '/plugins'],
  ['discord', '/docs'],
  ['sitemap', '/docs'],
  ['example-custom-tags', '/docs'],
  ['example-link-preview', '/docs'],
  ['example-unlisted-page', '/docs'],
  // Old page that never had a docs/ file of its own under this name.
  ['tools-for-all-plugins/variables', '/docs/tools-for-all-plugins-score/score-variables'],
]);

function add(from, to) {
  if (!redirects.has(from)) redirects.set(from, to);
}

function walk(dir, rel) {
  const entries = fs.readdirSync(dir, {withFileTypes: true});
  // Only folders with an index file had a page of their own.
  if (rel && entries.some((e) => /^index\.mdx?$/.test(e.name))) add(rel, `/docs/${rel}`);
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('_')) walk(path.join(dir, entry.name), path.posix.join(rel, entry.name));
    } else if (/\.mdx?$/.test(entry.name) && !entry.name.startsWith('_')) {
      const name = entry.name.replace(/\.mdx?$/, '');
      if (name !== 'index') add(path.posix.join(rel, name), `/docs/${path.posix.join(rel, name)}`);
    }
  }
}

walk(path.join(ROOT, 'docs'), '');

// The wiki also answered on tools-for-all-plugins/ (without "-score").
for (const [from, to] of [...redirects]) {
  if (from.startsWith('tools-for-all-plugins-score/')) {
    add(from.replace('tools-for-all-plugins-score/', 'tools-for-all-plugins/'), to);
  }
}

const encode = (p) => p.split('/').map(encodeURIComponent).join('/');

function page(target) {
  const url = SITE + encode(target);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>This page moved to splugins.net</title>
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=${url}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>location.replace(${JSON.stringify(url)} + location.search + location.hash)</script>
</head>
<body>
<p>The SPlugins documentation moved. Continue to <a href="${url}">${url}</a></p>
</body>
</html>
`;
}

fs.rmSync(OUT, {recursive: true, force: true});
fs.cpSync(path.join(ROOT, 'static'), OUT, {recursive: true});
for (const [from, to] of redirects) {
  const dir = path.join(OUT, from);
  fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(path.join(dir, 'index.html'), page(to));
}
fs.writeFileSync(
  path.join(OUT, '404.html'),
  page('/docs').replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex">'),
);

console.log(`${redirects.size} redirects written to build/`);
if (process.argv.includes('--list')) {
  for (const [from, to] of redirects) console.log(`/${from}\t${encode(to)}`);
}
