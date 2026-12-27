// What each app does and costs, read on the makers' own pages on 27 December 2026.
// The home page and every guide take their tables from here, so a price is changed once.
// A cell is plain text. '+' in front = good for the reader, '-' = a real limit, nothing = neutral.

export const APPS = {
  lc: { name: 'LcinoCare', mark: 'Lc', site: 'https://care.lcino.com/', yearly: 0 },
  cmm: { name: 'CleanMyMac', mark: 'Cm', site: 'https://macpaw.com/cleanmymac', guide: 'best-cleanmymac-alternatives' },
  mk: { name: 'MacKeeper', mark: 'Mk', site: 'https://mackeeper.com/', guide: 'best-mackeeper-alternatives' },
  cc: { name: 'CCleaner for Mac', mark: 'Cc', site: 'https://www.ccleaner.com/ccleaner-mac', guide: 'best-ccleaner-for-mac-alternatives' },
  dd: { name: 'DaisyDisk', mark: 'Dd', site: 'https://daisydiskapp.com/', guide: 'best-daisydisk-alternatives' },
  ox: { name: 'OnyX', mark: 'Ox', site: 'https://www.titanium-software.fr/en/onyx.html', guide: 'best-onyx-alternatives' },
  ac: { name: 'AppCleaner', mark: 'Ac', site: 'https://freemacsoft.net/appcleaner/' }
};

export const ROWS = {
  price: ['Price for one Mac', { lc: '+Free', cmm: 'From $3.33 a month', mk: '$71.40 for the first year', cc: 'Free, or Pro from about $45 a year', dd: '$9.99 once', ox: '+Free, donations welcome', ac: '+Free' }],
  free: ['Without paying', { lc: '+Everything', cmm: '7-day trial', mk: '-Some tools once, some for a week', cc: 'Junk, duplicates, uninstall, startup items', dd: '-Look only, no deleting', ox: '+Everything', ac: '+Everything' }],
  open: ['Open source', { lc: '+Yes, MIT', cmm: 'No', mk: 'No', cc: 'No', dd: 'No', ox: 'No', ac: 'No' }],
  junk: ['Junk cleanup', { lc: '+Yes', cmm: '+Yes', mk: '+Yes', cc: '+Yes', dd: 'No, by design', ox: '+Yes', ac: 'No' }],
  map: ['Disk map', { lc: '+Bubble map', cmm: '+Bubble map', mk: '+Disk analyzer', cc: 'Not listed', dd: '+Ring map, its main job', ox: 'Not listed', ac: 'No' }],
  dupes: ['Duplicates', { lc: '+Files and similar photos', cmm: '+Files and similar photos', mk: '+Yes', cc: '+Files; photos in Pro', dd: 'No', ox: 'Not listed', ac: 'No' }],
  uninstall: ['Removes apps', { lc: '+With their files', cmm: '+With their files', mk: '+With their files', cc: '+Yes', dd: 'No', ox: '+Yes', ac: '+With their files, its only job' }],
  updates: ['Updates apps', { lc: '+One by one or all', cmm: '+Yes', mk: '+Yes', cc: 'Not listed', dd: 'No', ox: 'Not listed', ac: 'No' }],
  startup: ['Startup items', { lc: '+Switch off, and an alert when an app adds itself', cmm: '+Switch off', mk: '+Yes', cc: '+Switch off', dd: 'No', ox: 'Not listed', ac: 'No' }],
  files: ['Sorts and renames loose files', { lc: '+Yes, with undo', cmm: 'Not listed', mk: 'Not listed', cc: 'Not listed', dd: 'No', ox: 'No', ac: 'No' }],
  health: ['Hardware checks', { lc: '+Battery, SSD wear, heat, history', cmm: '+Battery, live readings in its menu', mk: 'Not listed', cc: 'Not listed', dd: 'No', ox: 'Not listed', ac: 'No' }],
  malware: ['Malware scanner', { lc: '-No', cmm: '+Yes', mk: '+Yes, in real time', cc: 'Not listed', dd: 'No', ox: 'Not listed', ac: 'No' }],
  notarized: ['Notarized by Apple', { lc: '-Not yet', cmm: '+Yes', mk: '+Yes', cc: '+Yes, says MacPaw', dd: 'Also on the Mac App Store', ox: 'Not stated', ac: 'Not stated' }],
  needs: ['Runs on', { lc: '-Apple silicon, macOS 13+', cmm: 'macOS 11+', mk: 'macOS 10.15+', cc: 'macOS 10.12 to 13 listed', dd: 'macOS 12+', ox: 'A separate version for each macOS', ac: 'macOS 10.10+, by version' }]
};

export function table(cols, rows, caption) {
  const cell = (v) => v[0] === '+' ? `<td class="yes">${v.slice(1)}</td>` : v[0] === '-' ? `<td class="limit">${v.slice(1)}</td>` : `<td>${v}</td>`;
  return `<div class="scroll" tabindex="0" role="region" aria-label="${caption}"><table class="cols-${cols.length}">
<caption>${caption}</caption>
<thead><tr><td></td>${cols.map((c) => `<th scope="col">${APPS[c].name}</th>`).join('')}</tr></thead>
<tbody>${rows.map((r) => `<tr><th scope="row">${ROWS[r][0]}</th>${cols.map((c) => cell(ROWS[r][1][c])).join('')}</tr>`).join('\n')}</tbody>
</table></div>`;
}

export const SOURCES = {
  cmm: [['CleanMyMac, product page', 'https://macpaw.com/cleanmymac'], ['CleanMyMac, features by edition', 'https://macpaw.com/support/cleanmymac/knowledgebase/missing-features'], ['CleanMyMac, purchase options', 'https://macpaw.com/support/cleanmymac/knowledgebase/purchase-options'], ['CleanMyMac, battery health', 'https://macpaw.com/support/cleanmymac/knowledgebase/battery-health']],
  mk: [['MacKeeper, product page', 'https://mackeeper.com/'], ['MacKeeper, plans and free limits', 'https://mackeeper.com/pricing']],
  cc: [['CCleaner for Mac, versions and requirements', 'https://www.ccleaner.com/ccleaner-mac'], ['MacPaw on CCleaner’s Pro price and trial terms', 'https://cleanmymac.com/blog/cleanmymac-vs-ccleaner']],
  dd: [['DaisyDisk, pricing', 'https://daisydiskapp.com/support/pricing'], ['DaisyDisk, trial and full version', 'https://daisydiskapp.com/guide/full-vs-trial'], ['DaisyDisk, tech specs', 'https://daisydiskapp.com/specs']],
  ox: [['OnyX, versions for each macOS', 'https://www.titanium-software.fr/en/onyx.html']],
  ac: [['AppCleaner', 'https://freemacsoft.net/appcleaner/']],
  mb: [['Malwarebytes, plans', 'https://www.malwarebytes.com/pricing']],
  gp: [['GrandPerspective on the Mac App Store', 'https://apps.apple.com/us/app/id1111570163'], ['GrandPerspective, version and requirements', 'https://www.fosshub.com/GrandPerspective.html']],
  ods: [['OmniDiskSweeper', 'https://www.omnigroup.com/more']]
};
