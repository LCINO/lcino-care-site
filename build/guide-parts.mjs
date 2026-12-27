import { page, faqHtml, faqSchema, ORG, GUIDES, guideUrl, SITE, DMG, UPDATED, UPDATED_TEXT, VERSION, shot, plain, esc } from './shared.mjs';
import { APPS, SOURCES } from './facts.mjs';

const id = (t) => plain(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const h2 = (t) => `<h2 id="${id(t)}">${t}</h2>`;
export const facts = (list) => `<dl class="facts">${list.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
export const pros = (good, bad) => `<div class="pros"><div><b>Good</b><ul class="checks">${good.map((x) => `<li>${x}</li>`).join('')}</ul></div><div><b>Keep in mind</b><ul class="dots">${bad.map((x) => `<li>${x}</li>`).join('')}</ul></div></div>`;
export const figure = (name, alt, caption) => `<figure class="frame">${shot(name, alt)}<figcaption>${caption}</figcaption></figure>`;
export const link = (slug, text) => `<a href="${guideUrl(slug)}">${text}</a>`;
export const answer = (html) => `<div class="card answer"><h2 id="short-answer">Short answer</h2>${html}</div>`;
export const steps = (list) => `<ol class="steps">${list.map((x) => `<li>${x}</li>`).join('')}</ol>`;

// What one Mac costs over three years at the listed price.
export function cost(rows, note) {
  const top = Math.max(...rows.map((r) => r[1]));
  return `<div class="card cost" role="group" aria-label="Cost for one Mac over three years"><b>What one Mac costs over three years</b><ul>${rows.map(([n, v]) => `<li><span>${n}</span><i style="width:${(v / top * 100).toFixed(1)}%"></i><em>$${Number.isInteger(v) ? v : v.toFixed(v < 100 ? 2 : 0)}</em></li>`).join('')}</ul><p class="fine">${note}</p></div>`;
}
export const COST_NOTE = 'Listed prices times three years, read on 27 December 2026: CleanMyMac from $3.33 a month, MacKeeper $71.40 a year at its first-year price, CCleaner Professional about $45 a year, DaisyDisk $9.99 once. Offers and renewal prices can differ.';

export function guide({ slug, marks, description, dek, body, faq, items, sources, minutes }) {
  const g = GUIDES.find((x) => x.slug === slug);
  const url = guideUrl(slug);
  const full = `${body}
        ${h2('Questions people ask')}
        ${faqHtml(faq)}
        ${h2('Sources and how we compared')}
        <p>We make LcinoCare, so we have a side in this. To keep it fair, we took prices, limits and requirements from each maker’s own pages on ${UPDATED_TEXT}, and we say where another app is the better pick. We did not run a speed or cleaning benchmark, and nobody paid to be on this page. Found a mistake? <a href="https://github.com/LCINO/lcinocare/issues">Tell us on GitHub</a> and we will fix it.</p>
        <ul class="sources">${sources.flatMap((s) => SOURCES[s]).map(([t, u]) => `<li><a href="${u}" rel="noopener">${t}</a></li>`).join('')}</ul>
        ${h2('Read next')}
        <ul>${GUIDES.filter((x) => x.slug !== slug).map((x) => `<li>${link(x.slug, x.title)}</li>`).join('')}<li><a href="/">LcinoCare: every feature, with screenshots</a></li></ul>`;
  const toc = [...full.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map(([, i, t]) => `<li><a href="#${i}">${plain(t)}</a></li>`).join('');
  const image = `/assets/og/${slug}.jpg`;
  const html = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">LcinoCare</a><span>/</span><a href="/guides/">Guides</a><span>/</span>${g.short}</nav>
    <article>
    <header class="cover">
      <span class="marks" aria-hidden="true">${marks.map((m) => `<i>${m}</i>`).join('')}</span>
      <h1>${g.title}</h1>
      <p>${dek}</p>
      <p class="by">By the LcinoCare team. Updated <time datetime="${UPDATED}">${UPDATED_TEXT}</time>. ${minutes} min read. We make one of the apps on this page.</p>
    </header>
    <div class="guide">
      <div class="prose">
        ${full}
      </div>
      <aside class="toc"><b>On this page</b><ol>${toc}</ol><a class="btn small" data-dl href="${DMG}">Get LcinoCare free</a></aside>
    </div>
    </article>
    <section class="end">
      <img src="/assets/img/logo.svg" alt="" width="64" height="64" />
      <h2>Try LcinoCare on your Mac</h2>
      <p>The first scan only looks. Nothing is removed until you choose it.</p>
      <a class="btn big" data-dl href="${DMG}">Download for Mac</a>
      <p class="fine">Free. Version ${VERSION}, for Apple silicon and macOS 13 or later.</p>
    </section>`;
  return page({
    path: url, title: g.title, description, image, type: 'article', body: html,
    schema: [
      ORG,
      { '@type': 'Article', headline: g.title, description, image: SITE + image, datePublished: '2026-12-27', dateModified: UPDATED, inLanguage: 'en', author: { '@type': 'Organization', name: 'LcinoCare team', url: SITE + '/' }, publisher: { '@id': ORG['@id'] }, mainEntityOfPage: SITE + url },
      { '@type': 'BreadcrumbList', itemListElement: [['LcinoCare', '/'], ['Guides', '/guides/'], [g.short, url]].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + p })) },
      { '@type': 'ItemList', name: g.title, numberOfItems: items.length, itemListOrder: 'https://schema.org/ItemListOrderAscending', itemListElement: items.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'SoftwareApplication', name, url: u, operatingSystem: 'macOS', applicationCategory: 'UtilitiesApplication' } })) },
      faqSchema(faq)
    ]
  });
}
export const item = (k) => [APPS[k].name, APPS[k].site];

export function index() {
  const [first, ...rest] = GUIDES;
  const description = 'Guides to Mac cleaner apps: the 7 best for 2027, and the best alternatives to CleanMyMac, MacKeeper, CCleaner, DaisyDisk and OnyX.';
  return page({
    path: '/guides/', title: 'Mac Cleaner Guides and Comparisons', description,
    schema: [ORG, { '@type': 'CollectionPage', name: 'Mac cleaner guides', url: SITE + '/guides/', description, hasPart: GUIDES.map((g) => ({ '@type': 'Article', headline: g.title, url: SITE + guideUrl(g.slug) })) }],
    body: `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">LcinoCare</a><span>/</span>Guides</nav>
    <div class="head"><h1 class="plain">Mac cleaner guides</h1><p>Prices, limits and honest picks, checked on the makers’ own sites. Updated ${UPDATED_TEXT}.</p></div>
    <div class="guide-grid">
      <a class="lead" href="${guideUrl(first.slug)}"><span class="marks" aria-hidden="true"><i>Lc</i><i>Cm</i><i>Mk</i><i>Cc</i><i>Dd</i><i>Ox</i><i>Ac</i></span><h2>${first.title}</h2><p>${first.card}</p></a>
      ${rest.map((g) => `<a class="card" href="${guideUrl(g.slug)}"><h2>${g.title}</h2><p>${g.card}</p></a>`).join('\n      ')}
    </div>`
  });
}
