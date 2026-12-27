import { G } from './icons.mjs';

// The one place for the version line, dates and links. Change it here, then run: node build/build.mjs
export const VERSION = '1.36.0';
export const SIZE = '130 MB';
export const UPDATED = '2026-12-27';
export const UPDATED_TEXT = '27 December 2026';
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
    <a class="brand" href="/"><img src="/assets/img/logo.svg" alt="" width="30" height="30" /><span>Lcino<b>Care</b></span></a>
    <nav aria-label="Main"><a href="/#features">Features</a><a href="/#tools">All tools</a><a href="/#compare">Compare</a><a href="/guides/">Guides</a><a href="/#faq">Questions</a></nav>
    ${LOOK}
    <a class="btn small" data-dl href="${DMG}">Download</a>
  </header>

  <main id="content">
${body}
  </main>

  <footer>
    <div class="foot">
      <div class="foot-about">
        <a class="brand" href="/"><img src="/assets/img/logo.svg" alt="" width="34" height="34" /><span>Lcino<b>Care</b></span></a>
        <p>A free, open-source Mac cleaner and health check. Made by LCINO.</p>
        <a class="btn small" data-dl href="${DMG}">Download for Mac</a>
      </div>
      <nav aria-label="LcinoCare"><b>LcinoCare</b><a href="/#features">Features</a><a href="/#tools">All 30 tools</a><a href="/#safety">Safety</a><a href="/#compare">Compare</a><a href="/#faq">Questions</a></nav>
      <nav aria-label="Guides"><b>Guides</b>${GUIDES.map((g) => `<a href="${guideUrl(g.slug)}">${g.short}</a>`).join('')}</nav>
      <nav aria-label="Project"><b>Project</b><a href="${CODE}">Source code</a><a href="${CODE}/releases">All versions</a><a href="${CODE}/issues">Report a problem</a><a href="https://lcino.com">LCINO</a></nav>
    </div>
    <p class="wordmark" aria-hidden="true">LcinoCare</p>
    <p class="fine">© 2026 LCINO. Open source under the MIT license. Mac and macOS are trademarks of Apple Inc. Other product names belong to their owners. LcinoCare is independent and not affiliated with Apple or any other company named on this site.</p>
  </footer>
  ${scripts}<script src="/assets/js/main.js"></script>
</body>
</html>
`;
}

export const ORG = { '@type': 'Organization', '@id': 'https://lcino.com/#org', name: 'LCINO', url: 'https://lcino.com', logo: SITE + '/assets/img/logo.svg', sameAs: ['https://github.com/LCINO'] };
export const faqSchema = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
export const faqHtml = (faq, open = 0) => `<div class="card">${faq.map(([q, a], i) => `<details${i === open ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
