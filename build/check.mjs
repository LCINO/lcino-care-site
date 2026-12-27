// Checks the built pages: links, images, anchors, schema, titles. Run after build.mjs.
import fs from 'node:fs';
import path from 'node:path';
const root = path.join(import.meta.dirname, '..', 'public');
const pages = ['index.html', 'guides/index.html', ...fs.readdirSync(path.join(root, 'guides'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => `guides/${d.name}/index.html`)];
const html = Object.fromEntries(pages.map((p) => ['/' + p.replace(/index\.html$/, ''), fs.readFileSync(path.join(root, p), 'utf8')]));
const bad = []; const seen = new Set(); const into = {}; const external = new Set();
for (const [url, h] of Object.entries(html)) {
  const say = (m) => bad.push(`${url}: ${m}`);
  const one = (re) => (h.match(re) || [])[1];
  const title = one(/<title>(.*?)<\/title>/), desc = one(/name="description" content="(.*?)"/);
  if (seen.has(title) || seen.has(desc)) say('title or description used twice'); seen.add(title).add(desc);
  if (title.length > 65) say(`title ${title.length} letters`); if (desc.length > 165 || desc.length < 70) say(`description ${desc.length} letters`);
  if ((h.match(/<h1/g) || []).length !== 1) say('needs exactly one h1');
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); if (new Set(ids).size !== ids.length) say('same id twice: ' + ids.filter((x, i) => ids.indexOf(x) !== i));
  for (const [, u] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (u.startsWith('http')) { external.add(u); continue; }
    const [p, hash] = u.split('#'); const target = p || url;
    if (target.endsWith('/')) { if (!html[target]) say('dead link ' + u); else { if (target !== url) (into[target] ??= new Set()).add(url); if (hash && !html[target].includes(`id="${hash}"`)) say('dead anchor ' + u); } } else if (!fs.existsSync(path.join(root, target))) say('missing file ' + u);
  }
  for (const [, n] of h.matchAll(/data-shot="([^"]+)"/g)) if (!fs.existsSync(path.join(root, `assets/screens/dark-${n}.webp`))) say('no dark picture ' + n);
  const og = one(/og:image" content="https:\/\/care\.lcino\.com([^"]+)"/); if (!fs.existsSync(path.join(root, og))) say('missing ' + og);
  const g = JSON.parse(one(/ld\+json">(.*?)<\/script>/))['@graph'];
  for (const q of g.find((x) => x['@type'] === 'FAQPage')?.mainEntity || []) if (!h.includes(`<summary>${q.name}</summary>`)) say('schema question not on the page: ' + q.name);
  if (/undefined|NaN|\[object/.test(h.replace(/<script[\s\S]*?<\/script>/g, ''))) say('undefined on the page');
  console.log(url, h.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').split(/\s+/).length, 'words,', g.map((x) => x['@type']).join(' '), ', linked from', (into[url] || new Set()).size);
}
for (const u of Object.keys(html)) console.log('in-links', u, into[u]?.size || 0);
console.log(bad.length ? bad.join('\n') : 'all good'); if (process.argv[2] === '--external') console.log([...external].join('\n'));
process.exit(bad.length ? 1 : 0);
