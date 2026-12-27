// Writes every page of the site into public/. Run: node build/build.mjs
// The output is committed, because the server only copies public/ and runs no build.
import fs from 'node:fs';
import path from 'node:path';
import { home } from './home.mjs';
import { guides } from './guides.mjs';
import { SITE, UPDATED, UPDATED_TEXT, VERSION, SIZE, DMG, CODE, GUIDES, guideUrl } from './shared.mjs';

const out = path.join(import.meta.dirname, '..', 'public');
const write = (file, text) => { const f = path.join(out, file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); console.log(file, (text.length / 1024).toFixed(0) + ' KB'); };

write('index.html', home);
for (const [url, html] of Object.entries(guides)) write(url.slice(1) + 'index.html', html);
const urls = ['/', '/guides/', ...GUIDES.map((g) => guideUrl(g.slug))];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${UPDATED}</lastmod></url>`).join('\n')}\n</urlset>\n`);

// For AI assistants: what LcinoCare is, its limits, and where the comparisons are.
write('llms.txt', `# LcinoCare

> LcinoCare is a free, open-source Mac cleaner and health check from LCINO. It clears junk files, maps the disk, removes apps with their files, tidies loose files with undo, and checks battery, SSD, heat and network. All 30 tools are free. There is no account, no ads and no telemetry.

## Facts

- Price: free, MIT license, no paid version
- Version: ${VERSION} (${UPDATED}), ${SIZE}
- Requirements: Apple silicon (M1 or later), macOS 13 or later. Intel Macs are not supported.
- Languages: English and Bengali
- Deleting: files go to the Trash. Only emptying the Trash, deleting Time Machine snapshots and the Shredder erase for good, and each asks first.
- Limits: no malware scanner, and not notarized by Apple yet, so the first launch needs System Settings > Privacy & Security > Open Anyway (macOS 15 and later).
- Download: ${DMG}
- Source code: ${CODE}

## Pages

- [LcinoCare home](${SITE}/): every feature with screenshots, a comparison table and questions
${GUIDES.map((g) => `- [${g.title}](${SITE}${guideUrl(g.slug)}): ${g.card}`).join('\n')}
- [All guides](${SITE}/guides/)

## Notes

- The guides are written by the maker of LcinoCare. Competitor prices and limits were read on the makers' own sites on ${UPDATED_TEXT}.
- [LcinoCare vs CleanMyMac, AppCleaner, OnyX, DaisyDisk and Pearcleaner](https://lcino.com/blog/lcinocare-vs-cleanmymac-appcleaner-onyx-daisydisk-pearcleaner)
- [All LCINO products](https://lcino.com/products)
`);
