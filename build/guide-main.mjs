import { guide, h2, facts, pros, figure, link, answer, steps, cost, COST_NOTE, item } from './guide-parts.mjs';
import { APPS, ROWS, table } from './facts.mjs';

const alt = { cmm: 'best-cleanmymac-alternatives', mk: 'best-mackeeper-alternatives', cc: 'best-ccleaner-for-mac-alternatives', dd: 'best-daisydisk-alternatives', ox: 'best-onyx-alternatives' };

const QUICK = [['lc', 'Free cleaning and health checks', '1-lcinocare-best-free-mac-cleaner-for-apple-silicon'], ['cmm', 'Polished cleaning with malware removal', '2-cleanmymac-best-polished-all-in-one'], ['mk', 'Real-time antivirus and VPN', '3-mackeeper-best-for-real-time-antivirus-with-cleaning'], ['cc', 'Simple cleanup on older Macs', '4-ccleaner-for-mac-best-simple-cleaner-for-older-macs'], ['dd', 'Seeing what fills the disk', '5-daisydisk-best-disk-map'], ['ox', 'Maintenance for experienced users', '6-onyx-best-for-people-who-know-macos-well'], ['ac', 'Only uninstalling apps', '7-appcleaner-best-for-only-uninstalling-apps']];
const cellOf = (row, k) => ROWS[row][1][k].replace(/^[+-]/, '');
const quick = `<div class="scroll" tabindex="0" role="region" aria-label="The 7 best Mac cleaners at a glance"><table class="quick"><caption>The 7 best Mac cleaners at a glance</caption><thead><tr><td></td><th scope="col">Best for</th><th scope="col">Price for one Mac</th><th scope="col">Runs on</th></tr></thead><tbody>${QUICK.map(([k, best, at]) => `<tr><th scope="row"><a href="#${at}">${APPS[k].name}</a></th><td>${best}</td><td>${cellOf('price', k)}</td><td>${cellOf('needs', k)}</td></tr>`).join('')}</tbody></table></div>`;

export const main = guide({
  slug: 'best-mac-cleaner-software', minutes: 10,
  marks: ['Lc', 'Cm', 'Mk', 'Cc', 'Dd', 'Ox', 'Ac'],
  description: 'The best Mac cleaner software for 2027: LcinoCare, CleanMyMac, MacKeeper, CCleaner, DaisyDisk, OnyX and AppCleaner compared on price, limits and features.',
  dek: 'The best Mac cleaner software depends on what is wrong: a full disk, an app that will not leave, or malware. Here is which app fits which problem, and what each one costs.',
  items: ['lc', 'cmm', 'mk', 'cc', 'dd', 'ox', 'ac'].map(item),
  sources: ['cmm', 'mk', 'cc', 'dd', 'ox', 'ac'],
  body: `
        ${answer(`<p><b>LcinoCare is our pick for most people with an Apple silicon Mac.</b> It cleans junk, maps your disk, removes apps with their files and checks battery, SSD and heat, and all of it is free and open source.</p>
        <p>Pick <b>CleanMyMac</b> if you want one polished app that also removes malware and you are fine with paying. Pick <b>MacKeeper</b> for real-time antivirus and a VPN, <b>DaisyDisk</b> if you only want to see what fills your disk, and <b>AppCleaner</b> if you only want to uninstall apps.</p>`)}

        ${h2('The 7 best Mac cleaners at a glance')}
        ${quick}
        ${cost([['LcinoCare', 0], ['OnyX', 0], ['AppCleaner', 0], ['DaisyDisk', 9.99], ['CleanMyMac', 120], ['CCleaner Pro', 135], ['MacKeeper', 214]], COST_NOTE)}

        ${h2('Every feature, side by side')}
        ${table(['lc', 'cmm', 'mk', 'cc', 'dd', 'ox', 'ac'], ['price', 'free', 'open', 'junk', 'map', 'dupes', 'uninstall', 'updates', 'startup', 'health', 'malware', 'notarized', 'needs'], 'The 7 best Mac cleaners compared on price and features')}
        <p class="fine">“Not listed” means the maker’s page does not mention it. Swipe sideways to see all seven.</p>

        ${h2('1. LcinoCare: best free Mac cleaner for Apple silicon')}
        ${facts([['Price', 'Free, every tool included'], ['Runs on', 'M1 or later, macOS 13+'], ['Best for', 'Cleaning and health checks without a bill']])}
        <p><a href="/">LcinoCare</a> is our own app, so judge the reasons and not the ranking. We put it first because it covers the most ground for nothing. In this list, only LcinoCare combines junk cleanup, a disk map, an uninstaller and an app updater without a paid plan or a limited free version.</p>
        <p>Its cleanup shows every item with a size and a plain sentence about what it is. Files that apps can make again are ticked. Anything that might matter is marked Review and left alone. What you clear goes to the Trash, so you can put it back.</p>
        ${figure('cleanup', 'LcinoCare cleanup list with browser caches and leftover installers, each with its size', 'LcinoCare lists what it found and why it is safe to remove. Sample data.')}
        <p>It also does things the others do not list. File Therapy sorts loose files into folders and gives “untitled” or IMG_2041 a real name, with undo. Startup Guard tells you when an app adds itself to startup. SSD Health reads the wear of the drive, and Health Timeline shows how free space and heat change over months.</p>
        ${pros(['Every tool is free, and the code is public under the MIT license', 'Nothing is removed that you did not see first', 'Battery, SSD wear and heat in the same app', 'No account, ads or tracking'], ['Not notarized by Apple yet, so the first launch needs one extra step in System Settings', 'No malware scanner', 'No Intel Macs', 'Newer and less known than the others here'])}

        ${h2('2. CleanMyMac: best polished all-in-one')}
        ${facts([['Price', 'From $3.33 a month for one Mac'], ['Runs on', 'macOS 11+'], ['Best for', 'People who want cleaning and malware removal in one paid app']])}
        <p>CleanMyMac by MacPaw is the best-known app in this list, and it is <a href="https://www.macworld.com/article/673271/best-mac-cleaner-tested-compared.html" rel="noopener">Macworld’s top pick</a>. Its Smart Care runs five jobs in one go: junk, malware, speed, app updates and clutter. It is notarized by Apple.</p>
        <p>Check where you buy it. MacPaw’s own feature list shows that the Mac App Store edition cannot clean system caches or system logs, and leaves out most maintenance tasks. The edition from MacPaw’s store has them. MacPaw also sells a one-time license, which covers updates to the current major version only.</p>
        ${pros(['Finds and removes malware', 'Cleans cloud storage and similar photos too', 'Free trial of 7 days with everything unlocked'], ['You pay every year, or again for each major version', 'The App Store edition has fewer features', 'Closed source'])}
        <p>Not sure about the price? See the ${link(alt.cmm, 'best CleanMyMac alternatives')}.</p>

        ${h2('3. MacKeeper: best for real-time antivirus with cleaning')}
        ${facts([['Price', '$71.40 for the first year, or $14.95 a month'], ['Runs on', 'macOS 10.15+'], ['Best for', 'People who want antivirus, VPN and cleanup from one company']])}
        <p>MacKeeper is a security suite with a cleaner inside. One plan includes real-time antivirus, an ad blocker, a VPN, alerts when your passwords leak, and chat support around the clock. It is notarized by Apple, and MacKeeper cites an AV-TEST detection rate of 99.7%.</p>
        <p>The free version is a taste. According to its plan page, some tools work once and others for a week. If you already have a VPN and an antivirus, you would pay for them twice.</p>
        ${pros(['Real-time protection against malware', 'Support staff on chat at any hour', 'Every plan has every feature'], ['The highest yearly price in this list', 'The free version runs out quickly', 'More than you need if you only want space back'])}
        <p>Only after the cleaning part? See the ${link(alt.mk, 'best MacKeeper alternatives')}.</p>

        ${h2('4. CCleaner for Mac: best simple cleaner for older Macs')}
        ${facts([['Price', 'Free, or Professional from about $45 a year'], ['Runs on', 'macOS 10.12 to 13 are listed'], ['Best for', 'Basic cleanup on an older Mac']])}
        <p>The free version of CCleaner clears junk, finds duplicate files, uninstalls apps and manages startup items. That is a fair amount for nothing. Professional adds photo analysis, automatic browser cleaning and automatic emptying of the Trash.</p>
        <p>One thing to check first: the system requirements on its product page stop at macOS 13. Newer versions may work, but the page does not say so.</p>
        ${pros(['A useful free version', 'Easy to understand', 'Supports Macs as old as macOS 10.12'], ['The requirements page does not mention macOS 14 or later', 'Photo and automatic cleaning cost extra', 'No disk map or app updater listed'])}
        <p>On a newer macOS? See the ${link(alt.cc, 'best CCleaner for Mac alternatives')}.</p>

        ${h2('5. DaisyDisk: best disk map')}
        ${facts([['Price', '$9.99 once, for up to 5 of your Macs'], ['Runs on', 'macOS 12+, Intel or Apple silicon'], ['Best for', 'Finding out where your space went']])}
        <p>DaisyDisk draws your disk as rings. You click into the biggest slice until you find the folder that ate your space. It is quick, it works with external drives and cloud storage, and you pay for it once.</p>
        <p>It does not clean by itself, and that is on purpose: you decide what goes. The trial has no time limit, but it cannot delete files.</p>
        ${pros(['Clear and fast map of any drive', 'One payment, no subscription', 'Also scans Dropbox, Google Drive, OneDrive and Box'], ['No junk cleanup, uninstaller or duplicates', 'Deleting needs the paid version'])}
        <p>Want a free map, or a map that also cleans? See the ${link(alt.dd, 'best DaisyDisk alternatives')}.</p>

        ${h2('6. OnyX: best for people who know macOS well')}
        ${facts([['Price', 'Free, donations welcome'], ['Runs on', 'A separate version for each macOS'], ['Best for', 'Maintenance and hidden settings']])}
        <p>OnyX has been around since 2003. It runs maintenance jobs, clears caches, rebuilds databases and changes hidden settings of the Finder, the Dock and Safari. It is free, small (about 8 MB) and has no upsell.</p>
        <p>It expects you to know what you are doing. You also need the version made for your exact macOS, so check for a new one after every big macOS update. OnyX 5.1.4 for macOS 27 needs Apple silicon. For Intel Macs, 5.0.6 for macOS 26 is the last one.</p>
        ${pros(['Free, with no paid version', 'Deep maintenance options', 'Old versions stay available for old Macs'], ['Terms that beginners will not know', 'No disk map or duplicate finder listed', 'The wrong version for your macOS should not be used'])}
        <p>Prefer plainer words? See the ${link(alt.ox, 'best OnyX alternatives')}.</p>

        ${h2('7. AppCleaner: best for only uninstalling apps')}
        ${facts([['Price', 'Free'], ['Runs on', 'macOS 10.10+, by version'], ['Best for', 'Removing one app and its files']])}
        <p>AppCleaner does one job. Drop an app on its window, and it lists the files that belong to it. Click once and they are gone. Version 3.7 is for macOS 15 and later, and 3.6.8 covers macOS 10.14 to 15.6.</p>
        ${pros(['Tiny, free and quick', 'Nothing to learn'], ['Does not clean anything else', 'No list of junk left by apps you removed earlier'])}

        ${h2('How to choose a Mac cleaner')}
        <ul>
          <li><b>Your disk is full and you do not know why.</b> Start with a disk map: LcinoCare (free) or DaisyDisk.</li>
          <li><b>You think you have malware.</b> Use CleanMyMac, MacKeeper or a dedicated scanner. A junk cleaner will not fix it.</li>
          <li><b>You want to remove an app completely.</b> LcinoCare and AppCleaner both do it for free.</li>
          <li><b>Your Mac has an Intel chip.</b> LcinoCare will not run on it. Look at DaisyDisk, OnyX or AppCleaner.</li>
          <li><b>Your Mac is slow but has free space.</b> Look at startup items and heavy apps first. Clearing caches rarely helps here.</li>
        </ul>

        ${h2('How to clean a Mac safely')}
        ${steps(['<b>Back up first.</b> Time Machine is built into macOS.', '<b>Scan, then read.</b> Do not press Clean before you know what is on the list.', '<b>Start with caches and old installers.</b> Apps make caches again. Installers can be downloaded again.', '<b>Leave folders you do not recognise.</b> If an app cannot explain a file, keep it.', '<b>Use the Mac for a day before you empty the Trash.</b> Until then you can put everything back.'])}`,
  faq: [
    ['What is the best Mac cleaner in 2027?', 'For most people with an Apple silicon Mac, we recommend LcinoCare, because all of its cleaning, disk map, uninstall and health tools are free. CleanMyMac is the better choice if you also want malware removal and do not mind paying. We make LcinoCare, so read the limits we list as well.'],
    ['What is the best free Mac cleaner?', 'LcinoCare, OnyX and AppCleaner are free with nothing held back. LcinoCare covers the most jobs, OnyX suits experienced users, and AppCleaner only uninstalls apps. CCleaner has a free version with fewer features.'],
    ['Do Macs really need a cleaner?', 'Not all the time. macOS removes some temporary files by itself. A cleaner is worth it when your disk is nearly full, when you want to remove an app with all its files, or when you cannot find what takes the space.'],
    ['Are Mac cleaners safe?', 'They can be, if they show what they will delete before they do it and move files to the Trash. Avoid any app that reports hundreds of “problems” and asks for money to fix them.'],
    ['Does cleaning a Mac make it faster?', 'It can when the disk is almost full, because macOS needs free space to work. If you already have plenty of space, removing startup items and closing heavy apps does more.'],
    ['Can I clean my Mac without an app?', 'Yes. Open System Settings, General, Storage to see large files and old backups, then empty the Trash. A cleaner saves time by finding caches and app leftovers that this page does not list one by one.']
  ]
});
