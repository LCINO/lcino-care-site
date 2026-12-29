import { G } from './icons.mjs';

// The one place for the version line, dates and links. Change it here, then run: node build/build.mjs
export const VERSION = '1.37.0';
export const SIZE = '130 MB';
export const UPDATED = '2026-12-29';
export const UPDATED_TEXT = '29 December 2026';
export const SITE = 'https://care.lcino.com';
export const DMG = 'https://github.com/LCINO/lcinocare/releases/latest/download/LcinoCare-arm64.dmg';
export const CODE = 'https://github.com/LCINO/lcinocare';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

export function icon(key, size = 20, color = '#fff') {
  if (!G[key]) throw new Error('no icon ' + key);
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${G[key].replace(/#fff/g, color)}</svg>`;
}
export const tile = (key, cls = '') => `<span class="tile ${cls}">${icon(key)}</span>`;
export const shot = (name, alt, eager) => `<img data-shot="${name}" src="/assets/screens/light-${name}.webp" width="2440" height="1600" alt="${esc(alt)}" ${eager ? '' : 'loading="lazy" '}decoding="async" />`;

export const GUIDES = [
  { slug: 'best-mac-cleaner-software', title: '7 Best Mac Cleaner Apps in 2027 (Free and Paid, Compared)', short: '7 best Mac cleaner apps in 2027', card: 'Prices, limits and the right pick for each kind of Mac owner, in one table.' },
  { slug: 'best-cleanmymac-alternatives', title: 'Best CleanMyMac Alternatives for Mac in 2027', short: 'Best CleanMyMac alternatives', card: 'For people who want the cleaning without the yearly bill.' },
  { slug: 'best-mackeeper-alternatives', title: 'Best MacKeeper Alternatives for Mac in 2027', short: 'Best MacKeeper alternatives', card: 'Split the antivirus from the cleaner and pay only for what you use.' },
  { slug: 'best-ccleaner-for-mac-alternatives', title: 'Best CCleaner for Mac Alternatives in 2027', short: 'Best CCleaner for Mac alternatives', card: 'Cleaners that list current macOS versions and open every tool.' },
  { slug: 'best-daisydisk-alternatives', title: 'Best DaisyDisk Alternatives for Mac in 2027', short: 'Best DaisyDisk alternatives', card: 'Free disk maps, and apps that also clean what the map shows.' },
  { slug: 'best-onyx-alternatives', title: 'Best OnyX Alternatives for Mac in 2027', short: 'Best OnyX alternatives', card: 'Same upkeep jobs, with plainer words and fewer risky switches.' }
];
export const guideUrl = (slug) => `/guides/${slug}/`;

// The brand mark with the motion of the lcino.com logo: the lid rises once, then the
// pulse keeps beating. The same drawing as public/assets/img/logo.svg, which stays still.
let marks = 0;
export function logo(size) {
  const id = `mark-${++marks}`;
  return `<svg class="logo" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="3" y1="1.5" x2="21" y2="22.5" gradientUnits="userSpaceOnUse"><stop stop-color="#ff5fd2"/><stop offset=".55" stop-color="#c41fbf"/><stop offset="1" stop-color="#5a0a8c"/></linearGradient></defs><rect x="1" y="1" width="22" height="22" rx="5.2" fill="url(#${id})"/><path d="M2.6 7.2C6.4 3.8 17.6 3.8 21.4 7.2 17.6 5.2 6.4 5.2 2.6 7.2z" fill="#fff" opacity=".2"/><g class="logo-lid"><rect x="5.3" y="6.2" width="13.4" height="9.4" rx=".95" fill="#fff"/><rect x="6.1" y="7" width="11.8" height="7.8" rx=".45" fill="#1d0533"/><path class="logo-pulse" d="M7.1 11h2.5l.8-1.6 1.3 3.5 1-2.5.7.7h2.7" stroke="#ff7ae0" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M3.6 16.4h16.8a.4.4 0 0 1 .4.4v.2c0 .7-.6 1.2-1.3 1.2H4.5c-.7 0-1.3-.5-1.3-1.2v-.2a.4.4 0 0 1 .4-.4z" fill="#f3e9fb"/></svg>`;
}
const brand = (size) => `<a class="brand" href="/" aria-label="LcinoCare home">${logo(size)}<span class="name" aria-hidden="true">${[...'LcinoCare'].map((c, i) => `<i${i > 4 ? ' class="c"' : ''} style="--i:${i}">${c}</i>`).join('')}</span></a>`;

const LINE = {
  help: '<circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.500 2.300c-.8.4-1.100.9-1.100 1.700M12 16.600h.01"/>',
  book: '<path d="M6.500 4H18v16H6.500A1.500 1.500 0 0 1 5 18.500v-13A1.500 1.500 0 0 1 6.500 4zM5 17.500A1.500 1.500 0 0 1 6.500 16H18"/>',
  star: '<path d="M12 3l2.200 5.800L20 11l-5.800 2.200L12 19l-2.200-5.800L4 11l5.800-2.200z"/>',
  down: '<path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"/>',
  bug: '<path d="M4 5h16v11H9l-5 4zM12 8.500v3M12 13.600h.01"/>',
  up: '<path d="M5 12l7-7 7 7M12 19V5"/>'
};
const line = (k, size = 16) => LINE[k] ? `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LINE[k]}</svg>` : icon(k, size, 'currentColor');
const column = (title, links) => `<nav aria-label="${title}"><b>${title}</b>${links.map(([k, text, url]) => `<a href="${url}"><i>${line(k)}</i>${text}</a>`).join('')}</nav>`;

const LOOK = `<div class="look" role="group" aria-label="Appearance"><button type="button" data-look="light" aria-label="Light" title="Light" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.800v2.400M12 18.800v2.400M2.800 12h2.400M18.800 12h2.400M5.500 5.500l1.700 1.700M16.800 16.800l1.700 1.700M18.500 5.500l-1.700 1.700M7.200 16.800l-1.700 1.700"/></svg></button><button type="button" data-look="dark" aria-label="Dark" title="Dark" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.200A8.300 8.300 0 0 1 9.800 4a8.300 8.300 0 1 0 10.200 10.200z"/></svg></button></div>`;

export function page({ path, title, description, image = '/assets/screens/og.jpg', type = 'website', schema, body, scripts = '' }) {
  const url = SITE + path;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <link rel="canonical" href="${url}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="${type}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}${image}" />
  <meta property="og:site_name" content="LcinoCare" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${SITE}${image}" />
  <meta name="theme-color" content="#21093F" />
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }).replace(/</g, '\\u003c')}</script>
  <link rel="icon" type="image/svg+xml" href="/assets/img/logo.svg" />
  <script>
    // light or dark before the first paint: the visitor's choice, else the system's
    document.documentElement.dataset.theme = (() => { try { return localStorage.getItem('look'); } catch { return null; } })() || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  </script>
  <link rel="stylesheet" href="/assets/css/style.css" />
</head>
<body>
  <a class="skip" href="#content">Skip to content</a>
  <header class="nav" id="top">
    ${brand(30)}
    <nav aria-label="Main"><a href="/#features">Features</a><a href="/#tools">All tools</a><a href="/#compare">Compare</a><a href="/guides/">Guides</a><a href="/#faq">Questions</a></nav>
    ${LOOK}
    <a class="btn small" data-dl href="${DMG}">Download</a>
  </header>

  <main id="content">
${body}
  </main>

  <footer>
    <p class="wordmark" aria-hidden="true">LcinoCare</p>
    <div class="foot">
      <div class="foot-about">
        ${brand(34)}
        <p>Therapy for your Mac. A free, open-source cleaner and health check.</p>
        <a class="btn small" data-dl href="${DMG}">Download for Mac</a>
      </div>
      ${column('Product', [['star', 'Features', '/#features'], ['applications', 'All 30 tools', '/#tools'], ['shield', 'Safety', '/#safety'], ['activity', 'Compare', '/#compare'], ['help', 'Questions', '/#faq'], ['down', 'All versions', CODE + '/releases']])}
      ${column('Guides', GUIDES.map((g) => ['book', g.short, guideUrl(g.slug)]))}
      ${column('Company', [['globe', 'LCINO', 'https://lcino.com'], ['code', 'Source code', CODE], ['bug', 'Report a problem', CODE + '/issues'], ['mail', 'Contact', 'https://lcino.com/contact'], ['protected', 'Privacy', 'https://lcino.com/privacy'], ['files', 'Terms', 'https://lcino.com/terms']])}
    </div>
    <div class="foot-end">
      <p>${logo(18)}<span>© 2026 <strong>LcinoCare</strong>. Developed by <a href="https://lcino.com">LCINO</a>. Open source under the MIT license.</span></p>
      <div><span class="tag"><u></u><span>LcinoCare</span><em>therapy for your Mac.</em></span><a class="to-top" href="#" aria-label="Back to top">${line('up')}</a></div>
    </div>
    <p class="fine">Mac and macOS are trademarks of Apple Inc. Other product names belong to their owners. LcinoCare is independent and not affiliated with Apple or any other company named on this site.</p>
  </footer>
  ${scripts}<script src="/assets/js/main.js"></script>
</body>
</html>
`;
}

export const ORG = { '@type': 'Organization', '@id': 'https://lcino.com/#org', name: 'LCINO', url: 'https://lcino.com', logo: SITE + '/assets/img/logo.svg', sameAs: ['https://github.com/LCINO'] };
export const faqSchema = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
export const faqHtml = (faq, open = 0) => `<div class="card">${faq.map(([q, a], i) => `<details${i === open ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
