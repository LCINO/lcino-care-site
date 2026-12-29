import { page, logo, tile, icon, shot, faqHtml, faqSchema, ORG, GUIDES, guideUrl, SITE, DMG, CODE, VERSION, SIZE, UPDATED, plain } from './shared.mjs';
import { ROWS, table } from './facts.mjs';

const GROUPS = { space: 'Free up space', apps: 'Apps and startup', health: 'Health and speed', extra: 'Privacy and extras' };
const TOOLS = [
  ['space', 'trash', 'System Junk', 'Caches, logs and old installers, also from AI tools such as Claude, Codex and Cursor.'],
  ['space', 'files', 'Large & Old Files', 'Everything over 10 MB, and files you have not used for 6 months or more.'],
  ['space', 'duplicates', 'Duplicate Finder', 'Compared by content, so only identical files are listed.'],
  ['space', 'clutter', 'Similar Images', 'Groups near-identical photos so you can keep the best one.'],
  ['space', 'files', 'Downloads', 'Goes through the one-time files piling up in Downloads.'],
  ['space', 'drive', 'Device Backups', 'iPhone and iPad backups by name and date, with the older ones apart.'],
  ['space', 'code', 'Developer Cleanup', 'npm, Xcode and Gradle caches, AI models and old node_modules.'],
  ['space', 'film', 'Creator Cleanup', 'Previews, caches and old auto-saves of video apps. Projects and footage are never offered.'],
  ['space', 'mail', 'Email Cleanup', 'Copies Mail keeps of attachments you opened. Your emails stay as they are.'],
  ['space', 'tm', 'Time Machine Snapshots', 'Shows local snapshots and deletes the ones you pick.'],
  ['space', 'trash', 'Trash Bins', 'Empties the Trash of this Mac and of every connected drive.'],
  ['apps', 'applications', 'Uninstaller', 'Removes an app together with its files.'],
  ['apps', 'timeline', 'Unused Apps', 'Apps you have not opened for 6 months.'],
  ['apps', 'undo', 'App Updater', 'Finds newer versions and installs them, one by one or all together.'],
  ['apps', 'tools', 'Plug-ins & Extensions', 'Audio plug-ins, drivers and old editor extensions that nothing uses.'],
  ['apps', 'guard', 'Startup Guard', 'What starts with your Mac, and an alert when an app adds itself.'],
  ['apps', 'hang', 'App Hang Alert', 'Tells you when an app is stuck and offers to close it.'],
  ['health', 'activity', 'Checkup Report', 'Storage, battery, memory, security and backup on one page. Saves as PDF.'],
  ['health', 'battery', 'Battery Therapy', 'Battery wear, hungry apps and what keeps your Mac awake.'],
  ['health', 'drive', 'SSD Health', 'How worn the built-in drive is and which apps write the most.'],
  ['health', 'heat', 'Heat Check', 'Chip temperature, fan speed and the app behind the heat.'],
  ['health', 'timeline', 'Health Timeline', 'Free space, heat and SSD wear over weeks and months.'],
  ['health', 'network', 'Network Check', 'Finds where a slow connection gets stuck, with a speed test.'],
  ['health', 'speed', 'Maintenance Tasks', 'Clears the DNS cache, frees memory, rebuilds the Spotlight index and more.'],
  ['extra', 'globe', 'Browser Care', 'Caches and extensions of every browser in one place.'],
  ['extra', 'protected', 'Privacy Items', 'Browsing history, cookies and website storage.'],
  ['extra', 'shield', 'Shredder', 'Overwrites a file before deleting it. On an SSD no app can promise it is gone for good, and we say so.'],
  ['extra', 'protected', 'Ignore List', 'Files and folders you never want to see in a scan.'],
  ['extra', 'screen', 'Screen Cleaning', 'Black screen and quiet keys while you wipe your Mac.'],
  ['extra', 'move', 'DMG Mover', 'Sends the DMGs you build to another drive, one folder per project.']
];
if (TOOLS.length !== 30) throw new Error('30 tools expected, got ' + TOOLS.length);

const DEEP = [
  ['cleanup', 'Cleanup', 'Clear junk you can put a name to', 'A total and a button do not tell you what you are deleting. LcinoCare lists every item with its size, says what it is, and says what happens when it goes.', ['Browser and app caches, logs, old installers and leftovers of AI tools', 'Files that apps can make again are ticked, the rest is marked Review', 'Everything you clear goes to the Trash, so you can put it back'], 'Cleanup in LcinoCare: caches and leftover installers, each with its size and a plain description'],
  ['lens', 'Space Lens', 'See which folder ate your disk', 'Every folder is a bubble. The biggest bubble is where your space went. No list of 10,000 files to scroll through.', ['Your home folder, the whole disk or any folder you pick', 'Hidden folders are counted too, so the sizes add up', 'Open a bubble to see what fills that folder'], 'Space Lens in LcinoCare: folders drawn as bubbles, the Library folder is the largest'],
  ['files', 'File Therapy', 'Turn a messy Downloads folder into a tidy one', 'Loose files are sorted into folders, and “untitled” or IMG_2041 gets a real name from what is inside the file. It all happens on your Mac. Nothing is uploaded.', ['Preview every move before it happens, and undo it later', 'Removes extra copies, shrinks big images, saves the sound of a video as MP3', 'Never overwrites a file and never opens your own folders'], 'File Therapy in LcinoCare: loose files sorted into folders with a preview of every move'],
  ['apps', 'Uninstaller', 'Remove an app and everything it left behind', 'Dragging an app to the Trash leaves its files on your Mac. The Uninstaller finds them, shows the full size and removes the app and its files together.', ['Inspect an app first: its caches, settings and stored data', 'If some data has to stay, it tells you what and why', 'Lists the apps you have not opened for 6 months'], 'Uninstaller in LcinoCare: installed apps with size, last opened date and an Inspect button'],
  ['battery', 'Battery Therapy', 'Know what drains your battery', 'See how worn the battery is, how that changes over time, and which apps use the most energy right now.', ['Battery wear and charge cycles', 'The apps that use the most energy', 'What keeps your Mac from going to sleep'], 'Battery Therapy in LcinoCare: battery wear, charge cycles and energy use by app'],
  ['heat', 'Heat Check', 'Find out why your Mac runs hot', 'Read the chip temperature and fan speed, look back over the last 24 hours, and see which app is behind the heat.', ['Chip temperature and fan speed', 'A line for the last 24 hours', 'The app that is working hardest'], 'Heat Check in LcinoCare: chip temperature, fan speed and a 24-hour line'],
  ['timeline', 'Health Timeline', 'Spot trouble weeks before it arrives', 'One reading tells you little. LcinoCare keeps a small daily note on your Mac and draws it as a line, so slow changes become visible.', ['Free space, heat and SSD wear over weeks and months', 'A date for when the disk will be full at this pace', 'The notes stay in LcinoCare’s own folder on your Mac'], 'Health Timeline in LcinoCare: free space, heat and SSD wear over weeks'],
  ['guard', 'Startup Guard', 'Catch apps that add themselves to startup', 'Some apps quietly make themselves start with your Mac. LcinoCare tells you when one does, and most can be turned off right there.', ['Login items and background helpers in one list', 'Shows who made each one and how often it runs', 'Works while LcinoCare is open or in the menu bar'], 'Startup Guard in LcinoCare: two new background items with Keep and Turn Off buttons']
];

const photo = '<svg viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" rx="9" fill="#5B2BB8"/><circle cx="90" cy="24" r="10" fill="#FFB3E4"/><path d="M0 66l32-30 24 22 18-15 46 41H9a9 9 0 0 1-9-9z" fill="#D42AA4"/><path d="M0 74l26-16 30 26H9a9 9 0 0 1-9-9z" fill="#35156F"/></svg>';
const SHOW = [
  ['w7', 'Network Check', 'Is it your Wi-Fi, the router or the internet line? LcinoCare measures each step on the way out and names the first one that has trouble. The speed test runs only when you ask for it.',
    `<div class="art net"><span>${tile('screen')}<b>Mac</b><em>Fine</em></span><span>${tile('network')}<b>Wi-Fi</b><em>Fine</em></span><span class="bad">${tile('router')}<b>Router</b><em>Slow</em></span><span>${tile('globe')}<b>Internet</b><em>Waiting</em></span><i class="pulse"></i></div>`],
  ['w5', 'App Hang Alert', 'When an app stops responding, you get a notification and a button to close it. LcinoCare never forces an app to quit unless you say so.',
    `<div class="art hang"><div class="note">${tile('hang')}<p><b>An app is not responding</b><span>It has been stuck for 25 seconds.</span></p></div><div class="note-btns"><span>Wait</span><span>Force Quit</span></div></div>`],
  ['w4', 'Duplicates and similar photos', 'Files are compared by content, not by name. Photos that look alike are grouped so you can keep the best one.',
    `<div class="art dup"><span>${photo}</span><span>${photo}</span><span>${photo}</span></div>`],
  ['w4', 'App Updater', 'Checks the update feeds that developers publish themselves. If it cannot confirm a version, it says so.',
    `<div class="art upd"><p><b>Notes app</b><i></i></p><p><b>Photo editor</b><i></i></p><p><b>Music player</b><i></i></p></div>`],
  ['w4', 'Screen Cleaning', 'The screen goes black and the keys do nothing, so you can wipe both. Hold Esc to finish.',
    '<div class="art wipe"><span class="lid"><i></i></span><span class="deck"></span></div>'],
  ['w5', 'Menu bar panel', 'Battery, temperature, Wi-Fi safety and connected devices, one click away. The same panel can run a quick clean.',
    `<div class="art bar"><div class="strip"><span>${icon('battery', 17)}</span><span>${icon('network', 17)}</span><span class="on">${icon('smart', 17)}</span></div><dl><div><dt>Battery</dt><dd>86%</dd></div><div><dt>Chip</dt><dd>47 °C</dd></div><div><dt>Free space</dt><dd>95.7 GB</dd></div><div><dt>Wi-Fi</dt><dd>Secured</dd></div></dl></div>`],
  ['w7', 'SSD Health', 'Every drive wears a little with each write. LcinoCare reads the wear from the drive itself, and shows which apps write the most.',
    `<div class="art ssd">${tile('drive', 'big')}<div><b>98%</b><span>of its planned life left</span><i><u></u></i></div></div>`],
  ['w12', 'Morning Report', 'Pick a time, and LcinoCare checks your Mac once a day. When junk or installer files have piled up, or something needs a look, you get one notification that opens a short report. Nothing is cleaned until you say so.',
    `<div class="art hang"><div class="note">${tile('activity')}<p><b>Good morning, your Mac report is ready</b><span>3.2 GB of junk · 4 installer files. Click to see it.</span></p></div></div>`]
];

const FAQ = [
  ['What is LcinoCare?', 'LcinoCare is a free, open-source Mac cleaner. It clears junk files, shows what fills your disk, removes apps with their files, tidies loose files, and checks your battery, drive and temperature.'],
  ['Is it really free?', 'Yes. LcinoCare is open source under the MIT license, and every tool is included. There is no paid version, no trial and no ads.'],
  ['Does a Mac need a cleaner app?', 'Not always. macOS clears some temporary files by itself, and a Mac with plenty of free space does not get faster by deleting caches. A cleaner helps when the disk is nearly full, when you want to remove an app completely, or when you cannot tell where the space went.'],
  ['How do I install it?', `Open the .dmg and drag LcinoCare to Applications. The app is not notarized by Apple yet, so macOS stops it the first time. On macOS 15 or later, open System Settings, go to Privacy &amp; Security, scroll down and press <b>Open Anyway</b>. On macOS 13 and 14, right-click the app and choose <b>Open</b>. You do this once.`],
  ['Can I get a file back?', 'Yes, until you empty the Trash. Cleaning moves things there and nothing more. Three actions do erase for good: emptying the Trash, deleting Time Machine snapshots and the Shredder. Each one asks you first.'],
  ['Does it remove viruses?', 'No. LcinoCare is not an antivirus. Security Status shows whether the protection built into macOS (XProtect, FileVault and the Firewall) is on. If you need a malware scanner, use a dedicated security app.'],
  ['Does it send anything from my Mac?', 'No account, no analytics, no crash reports. LcinoCare goes online to look for its own updates, and when you open App Updater it asks the developers of your apps for their latest versions. When you open Network Check, it sends short test signals to Apple, Cloudflare and Google. The speed test runs only when you press its button.'],
  ['Why does it ask for Full Disk Access?', 'macOS hides some folders, such as Mail and Safari data, from every app. Without this permission LcinoCare still works and tells you which folders it could not measure.'],
  ['Which Macs does it run on?', 'Macs with Apple silicon (M1 or later) and macOS 13 or later. Intel Macs are not supported.'],
  ['Which languages does it speak?', 'English and Bengali (<span lang="bn">বাংলা</span>). You can switch at the bottom of the sidebar at any time.']
];

const chips = TOOLS.map(([, i, name]) => `<li>${icon(i, 17, 'currentColor')}${name}</li>`).join('').replace(/&(?!\w+;)/g, '&amp;');
const amp = (s) => s.replace(/&(?!\w+;)/g, '&amp;');
const main = GUIDES[0];

const body = `
    <section class="hero view">
      <div class="hero-text">
        <p class="badge">Free and open source, version ${VERSION}</p>
        <h1>The free Mac cleaner <span>that asks first</span></h1>
        <p>Find what fills your disk, clear it safely, and keep an eye on your battery, drive and temperature. 30 tools in one app, with nothing to pay.</p>
        <div class="cta"><a class="btn big" data-dl href="${DMG}">Download for Mac</a><a class="text-link" href="#features">See what it does</a></div>
        <p class="meta">${SIZE}. Apple silicon, macOS 13 or later.</p>
      </div>
      <div class="demo">
        <div class="disc" data-bytes="38500000000" aria-hidden="true"></div>
        <div class="demo-bar">
          <p><b id="demo-free">57.2 GB</b><span id="demo-text">free on this example disk</span></p>
          <button type="button" id="demo-go">Clear 38.5 GB</button>
        </div>
      </div>
    </section>

    <div class="marquee" aria-hidden="true"><ul>${chips}</ul><ul>${chips}</ul></div>

    <ul class="stats">
      <li><b>$0</b><span>for every tool. There is no paid version.</span></li>
      <li><b>30</b><span>tools for space, apps, health and privacy.</span></li>
      <li><b>0</b><span>accounts, ads or trackers.</span></li>
      <li><b>100%</b><span>of the code is <a href="${CODE}">open to read</a>, under the MIT license.</span></li>
    </ul>

    <section id="features" class="deep">
      <div class="head center"><h2>What LcinoCare does for your Mac</h2><p>Real screens of the app, with sample data.</p></div>
${DEEP.map(([img, name, h, p, list, alt], i) => `      <article class="row"><div class="row-text"><p class="step"><span>${i + 1}</span>${name}</p><h3>${h}</h3><p>${p}</p><ul class="checks">${list.map((l) => `<li>${l}</li>`).join('')}</ul></div><div class="frame">${shot(img, alt)}</div></article>`).join('\n')}
    </section>

    <section id="more" class="more">
      <div class="head"><h2>The small jobs are covered too</h2><p>Jobs that often need a separate app, in the same place as the rest.</p></div>
      <div class="bento">
${SHOW.map(([w, h, p, art]) => `        <article class="card ${w}">${art}<h3>${h}</h3><p>${p}</p></article>`).join('\n')}
      </div>
    </section>

    <section id="tools" class="tools">
      <div class="head"><h2>All 30 tools</h2><p>These are the tools on the My Tools page. Smart Care, File Therapy, Space Lens, Cloud Cleanup and Security Status have pages of their own.</p></div>
      <div class="filter" role="group" aria-label="Show tools for" hidden><button type="button" data-group="all" aria-pressed="true">All</button>${Object.entries(GROUPS).map(([k, v]) => `<button type="button" data-group="${k}" aria-pressed="false">${v}</button>`).join('')}</div>
      <ul class="grid">
${TOOLS.map(([g, i, name, d]) => `        <li class="card" data-in="${g}">${tile(i)}<div><h3>${amp(name)}</h3><p>${d}</p></div></li>`).join('\n')}
      </ul>
    </section>

    <section class="safety" id="safety">
      <div class="head"><h2>What happens when you clean</h2><p>The same four steps every time.</p></div>
      <ol>
        <li><b>It looks</b><p>A scan only reads sizes. Nothing changes on your disk.</p></li>
        <li><b>You choose</b><p>Only files that apps can make again are ticked. Anything that might matter waits for you.</p></li>
        <li><b>Apps close first</b><p>If an app is using a folder, LcinoCare asks it to quit normally. It never forces one.</p></li>
        <li><b>It goes to the Trash</b><p>Put anything back until you empty it. Emptying is your click, and it asks again.</p></li>
      </ol>
      <p class="aside">Keychains, Mail databases and system folders are locked. LcinoCare refuses to delete them, even if something asks it to.</p>
    </section>

    <section class="compare" id="compare">
      <div class="head"><h2>LcinoCare next to five well-known Mac cleaners</h2><p>CleanMyMac and MacKeeper charge by the year, and so does the full version of CCleaner. LcinoCare gives you every tool for nothing, and its code is open to read.</p></div>
      ${table(['lc', 'cmm', 'mk', 'cc', 'dd', 'ox'], Object.keys(ROWS), 'LcinoCare compared with CleanMyMac, MacKeeper, CCleaner, DaisyDisk and OnyX')}
      <p class="fine">Read on each maker’s own site on 27 December 2026. “Not listed” means the maker’s page does not mention it. Prices are in US dollars and change with region and offers.</p>
      <div class="honest">
        <div class="card"><h3>Choose LcinoCare if you want</h3><ul class="checks"><li>Cleaning, a disk map and an uninstaller without a bill</li><li>To see every file before it goes</li><li>Battery, SSD and heat checks in the same app</li><li>An app whose code anyone can check</li></ul></div>
        <div class="card"><h3>Choose another app if you need</h3><ul class="dots"><li>A malware scanner: CleanMyMac or MacKeeper</li><li>Support for an Intel Mac: DaisyDisk or OnyX</li><li>An app already notarized by Apple: CleanMyMac or MacKeeper</li><li>Live chat with support staff: MacKeeper</li></ul></div>
      </div>
    </section>

    <section class="guides" id="guides">
      <div class="head"><h2>Compare before you install</h2><p>Six guides with prices, limits and the cases where another app is the better pick.</p></div>
      <div class="guide-grid">
        <a class="lead" href="${guideUrl(main.slug)}"><span class="marks" aria-hidden="true"><i>Lc</i><i>Cm</i><i>Mk</i><i>Cc</i><i>Dd</i><i>Ox</i><i>Ac</i></span><h3>${main.title}</h3><p>${main.card}</p></a>
        ${GUIDES.slice(1).map((g) => `<a class="card" href="${guideUrl(g.slug)}"><h3>${g.title}</h3><p>${g.card}</p></a>`).join('\n        ')}
      </div>
    </section>

    <section class="faq" id="faq">
      <div class="head"><h2>Questions</h2><p>Something missing? <a href="${CODE}/issues">Ask on GitHub</a>.</p></div>
      ${faqHtml(FAQ)}
    </section>

    <section class="family">
      <div class="head"><h2>More from LCINO</h2></div>
      <div class="family-grid">
        <a class="card" href="https://cam.lcino.com"><b>LcinoCam</b><p>A camera studio for Mac, with your Android phone as a wireless webcam.</p></a>
        <a class="card" href="https://capture.lcino.com"><b>LcinoCapture</b><p>Screenshots, scrolling capture and screen recording.</p></a>
        <a class="card" href="https://editor.lcino.com"><b>LcinoEditor</b><p>A video editor in the browser, with captions and templates.</p></a>
        <a class="card" href="https://book.lcino.com"><b>LcinoBook</b><p>Cash flow, budgets and savings goals in one place.</p></a>
      </div>
    </section>

    <section class="end">
      ${logo(64)}
      <h2>See what is filling your Mac</h2>
      <p>The first scan only looks. Nothing is removed until you choose it.</p>
      <a class="btn big" data-dl href="${DMG}">Download for Mac</a>
      <p class="fine">Version ${VERSION}, ${SIZE}. Apple silicon, macOS 13 or later.</p>
    </section>`;

const description = 'LcinoCare is a free, open-source Mac cleaner. Clear junk, see what fills your disk, remove apps fully, tidy files, and check your battery, SSD and heat.';
export const home = page({
  path: '/', title: 'LcinoCare: Free Mac Cleaner and Health Check for Apple Silicon', description, body,
  scripts: '<script src="/assets/js/disc.js"></script>\n  ',
  schema: [
    ORG,
    { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'LcinoCare', publisher: { '@id': ORG['@id'] }, inLanguage: 'en' },
    { '@type': 'SoftwareApplication', '@id': SITE + '/#app', name: 'LcinoCare', alternateName: 'Lcino Care', operatingSystem: 'macOS 13 or later', processorRequirements: 'Apple silicon', applicationCategory: 'UtilitiesApplication', description, url: SITE + '/', downloadUrl: DMG, softwareVersion: VERSION, fileSize: SIZE, dateModified: UPDATED, license: 'https://opensource.org/license/mit', isAccessibleForFree: true, inLanguage: ['en', 'bn'], featureList: TOOLS.map(([, , n, d]) => `${n}: ${plain(d)}`), screenshot: DEEP.map((d) => `${SITE}/assets/screens/light-${d[0]}.webp`), offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': ORG['@id'] } },
    faqSchema(FAQ)
  ]
});
