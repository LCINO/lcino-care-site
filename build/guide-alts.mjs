import { guide, h2, facts, pros, figure, link, answer, steps, cost, COST_NOTE, item } from './guide-parts.mjs';
import { ROWS, table } from './facts.mjs';

const ALL = Object.keys(ROWS);
const mainLink = (t) => link('best-mac-cleaner-software', t);
const MB = ['Malwarebytes', 'https://www.malwarebytes.com/mac'];
const GP = ['GrandPerspective', 'https://apps.apple.com/us/app/id1111570163'];
const ODS = ['OmniDiskSweeper', 'https://www.omnigroup.com/more'];

const cmm = guide({
  slug: 'best-cleanmymac-alternatives', minutes: 7, marks: ['Cm', 'Lc', 'Mk', 'Cc', 'Dd', 'Ox'],
  description: 'The best CleanMyMac alternatives in 2027: LcinoCare, CCleaner, OnyX, DaisyDisk and MacKeeper, with prices, limits and a side-by-side table.',
  dek: 'CleanMyMac is a good app with a yearly bill. These five cover the parts most people use, and four of them are free or cost $10 once.',
  items: [item('lc'), item('cc'), item('ox'), item('dd'), item('mk')], sources: ['cmm', 'cc', 'ox', 'dd', 'mk'],
  faq: [
    ['What is the best CleanMyMac alternative?', 'LcinoCare is the closest free match on an Apple silicon Mac. It has junk cleanup, a bubble map of your disk, duplicates, similar photos, an uninstaller and an app updater. It does not scan for malware. For that, look at MacKeeper.'],
    ['Is there a free version of CleanMyMac?', 'There is a free trial of 7 days. After that you need a subscription, a one-time license or Setapp.'],
    ['Is there an open-source alternative to CleanMyMac?', 'Yes. LcinoCare is open source under the MIT license, so anyone can read how it finds and deletes files.'],
    ['Can I buy CleanMyMac once instead of subscribing?', 'Yes. MacPaw sells a one-time license. It includes updates for the current major version. A later major version is a separate, discounted purchase.'],
    ['Is CleanMyMac safe?', 'It is notarized by Apple and made by a well-known company, MacPaw. As with any cleaner, read the list before you delete.']
  ],
  body: `
        ${answer('<p><b>The best CleanMyMac alternative for most people is LcinoCare.</b> It does the same everyday jobs (junk, disk map, duplicates, uninstalling, app updates) for free, and its code is public. What it does not do is remove malware.</p><p>If malware removal is why you pay for CleanMyMac, keep it or look at MacKeeper. If you only used it to find big folders, DaisyDisk costs $9.99 once.</p>')}

        ${h2('Why people look for a CleanMyMac alternative')}
        <ul>
          <li><b>The bill comes back.</b> CleanMyMac starts at $3.33 a month, which is about $120 over three years for one Mac.</li>
          <li><b>A one-time license ages.</b> It covers the current major version. The next one is a new purchase.</li>
          <li><b>The App Store edition does less.</b> MacPaw lists system caches, system logs and most maintenance tasks as missing from it.</li>
          <li><b>You use two of its tools.</b> Many people open a cleaner a few times a year to free up space or remove an app.</li>
        </ul>
        ${cost([['LcinoCare', 0], ['OnyX', 0], ['DaisyDisk', 9.99], ['CleanMyMac', 120], ['CCleaner Pro', 135], ['MacKeeper', 214]], COST_NOTE)}

        ${h2('CleanMyMac vs LcinoCare')}
        ${table(['lc', 'cmm'], ALL, 'LcinoCare and CleanMyMac side by side')}
        <p>The two are close on cleaning. CleanMyMac wins on malware removal and on trust from Apple, because it is notarized. LcinoCare wins on price, on open code, and on extras such as sorting files with undo and tracking SSD wear.</p>

        ${h2('1. LcinoCare: best free CleanMyMac alternative')}
        ${facts([['Price', 'Free'], ['Runs on', 'M1 or later, macOS 13+'], ['Replaces', 'Cleanup, Space Lens, Uninstaller, Updater, My Clutter']])}
        <p>If you know CleanMyMac, <a href="/">LcinoCare</a> will feel familiar: a sidebar, a scan, a bubble map and a page of small tools. The difference is in how it talks to you. Every item says what it is and what happens when it goes, and nothing risky is ticked for you.</p>
        ${figure('lens', 'LcinoCare Space Lens with folders drawn as bubbles', 'Space Lens in LcinoCare. The biggest bubble is where the space went. Sample data.')}
        ${pros(['Free, with all 30 tools open', 'Moves files to the Trash, so you can undo a mistake', 'Alerts you when an app adds itself to startup'], ['No malware removal', 'Not notarized yet, so the first launch needs an extra step', 'Apple silicon only'])}

        ${h2('2. CCleaner for Mac: best for a quick, basic clean')}
        ${facts([['Price', 'Free, Pro from about $45 a year'], ['Runs on', 'macOS 10.12 to 13 are listed'], ['Replaces', 'System Junk, Duplicates, Login Items']])}
        <p>The free version handles junk, duplicates, app removal and startup items. It is easier to grasp than CleanMyMac because there is less of it. Before you install it on macOS 14 or later, check the requirements, since the product page stops at macOS 13.</p>

        ${h2('3. OnyX: best for the maintenance tasks')}
        ${facts([['Price', 'Free'], ['Runs on', 'A separate version for each macOS'], ['Replaces', 'Maintenance Tasks']])}
        <p>If you liked CleanMyMac for its maintenance page, OnyX goes further: it rebuilds databases, clears caches and changes hidden macOS settings. It is made for people who know what those words mean.</p>

        ${h2('4. DaisyDisk: best replacement for Space Lens')}
        ${facts([['Price', '$9.99 once'], ['Runs on', 'macOS 12+'], ['Replaces', 'Space Lens and cloud storage scans']])}
        <p>DaisyDisk does the “where did my space go” part and nothing else, and it does it fast. It also reads external drives, network drives and cloud storage. You choose every file yourself.</p>

        ${h2('5. MacKeeper: best if malware is your worry')}
        ${facts([['Price', '$71.40 for the first year'], ['Runs on', 'macOS 10.15+'], ['Replaces', 'Protection, plus VPN and ad blocking']])}
        <p>MacKeeper costs more than CleanMyMac, but it adds real-time antivirus, a VPN and support by chat. It makes sense only if you would use those.</p>

        ${h2('When to stay with CleanMyMac')}
        <p>Stay if you want one notarized app that cleans and removes malware, if your Mac runs macOS 11 or 12, or if you like its cloud cleanup. For a wider view, read our list of the ${mainLink('7 best Mac cleaner apps in 2027')}.</p>

        ${h2('How to switch')}
        ${steps(['Install the new app and run one scan. Do not delete anything yet.', 'Compare what it finds with your last CleanMyMac scan.', 'Turn off renewal in your MacPaw account, or in the App Store under Subscriptions.', 'Remove CleanMyMac with an uninstaller, so its own files go too.'])}`
});

const mk = guide({
  slug: 'best-mackeeper-alternatives', minutes: 7, marks: ['Mk', 'Lc', 'Cm', 'Mb', 'Cc', 'Ac'],
  description: 'The best MacKeeper alternatives in 2027: LcinoCare and CCleaner for cleaning, Malwarebytes and CleanMyMac for malware, AppCleaner for uninstalling.',
  dek: 'MacKeeper bundles antivirus, a VPN, an ad blocker and a cleaner. If you need only one or two of those, you can pay a lot less.',
  items: [item('lc'), item('cmm'), MB, item('cc'), item('ac')], sources: ['mk', 'cmm', 'mb', 'cc', 'ac'],
  faq: [
    ['What is the best MacKeeper alternative?', 'For cleaning, LcinoCare: it is free and covers junk, duplicates, a disk map, uninstalling and app updates. For malware, Malwarebytes or CleanMyMac. LcinoCare is not an antivirus.'],
    ['Is MacKeeper free?', 'You can download and try it. MacKeeper’s plan page says the free version runs some tools once and others for one week. After that you need a plan.'],
    ['Does a Mac need antivirus software?', 'macOS has built-in protection called XProtect, and Gatekeeper checks apps you download. Extra software makes sense if you often install apps from unknown sites or share files with many people.'],
    ['Can I get a refund for MacKeeper?', 'Its pricing page lists a 14-day money-back guarantee. Check the terms for your plan before you buy.'],
    ['How do I remove MacKeeper completely?', 'Quit it first, then remove it with an uninstaller that also deletes its files, such as LcinoCare or AppCleaner. Cancel the subscription separately, because deleting the app does not stop the payments.']
  ],
  body: `
        ${answer('<p><b>If you want MacKeeper’s cleaning without its price, use LcinoCare.</b> It is free and handles junk, duplicates, app removal, updates and startup items.</p><p><b>If you want protection from malware,</b> LcinoCare is not the answer. Take Malwarebytes for a dedicated security app, or CleanMyMac for cleaning and malware removal together.</p>')}

        ${h2('Why people look for a MacKeeper alternative')}
        <ul>
          <li><b>Price.</b> One Mac costs $71.40 for the first year, or $14.95 a month.</li>
          <li><b>Every plan includes everything.</b> You cannot leave out the VPN or the antivirus to pay less.</li>
          <li><b>The free version ends quickly.</b> Some tools run once, others for a week.</li>
          <li><b>You may already have half of it.</b> Many people have a VPN, and most browsers can block ads with an extension.</li>
        </ul>

        ${h2('Split the bundle: what replaces what')}
        <ul>
          <li><b>Junk, duplicates, uninstaller, updates:</b> LcinoCare, free.</li>
          <li><b>Antivirus:</b> Malwarebytes, from $59.99 a year for 3 devices.</li>
          <li><b>Security basics:</b> FileVault, the Firewall and XProtect come with macOS. LcinoCare’s Security Status shows whether they are on.</li>
          <li><b>VPN and ad blocking:</b> a separate service or a browser extension, only if you need one.</li>
        </ul>

        ${h2('MacKeeper vs LcinoCare')}
        ${table(['lc', 'mk'], ALL, 'LcinoCare and MacKeeper side by side')}
        <p>These two apps have different aims. MacKeeper is a security suite that also cleans. LcinoCare is a cleaner that also watches the health of your Mac. If your worry is a virus, MacKeeper is the better of the two.</p>

        ${h2('1. LcinoCare: best for the cleaning half')}
        ${facts([['Price', 'Free'], ['Runs on', 'M1 or later, macOS 13+'], ['Replaces', 'Mac Cleaner, Uninstaller, Duplicate Finder, Disk Analyzer']])}
        <p><a href="/">LcinoCare</a> has no upgrade screen, because there is nothing to upgrade to. It never reports a scary number of “issues”. You see files, sizes and reasons, and you decide.</p>
        ${figure('guard', 'LcinoCare Startup Guard with new background items and buttons to keep them or turn them off', 'Startup Guard shows which apps start with your Mac and who made them. Sample data.')}
        ${pros(['No subscription and no account', 'Startup alerts, battery, SSD and heat checks included', 'Open source, so its behaviour can be checked'], ['No antivirus, VPN or ad blocker', 'No live support, only GitHub', 'Not notarized by Apple yet'])}

        ${h2('2. CleanMyMac: best single replacement')}
        ${facts([['Price', 'From $3.33 a month'], ['Runs on', 'macOS 11+'], ['Replaces', 'Cleaning and malware removal']])}
        <p>If you want one app for both jobs, CleanMyMac costs less than MacKeeper and leaves out the VPN. It scans for malware, cleans junk and updates apps, and it is notarized. Its trial lasts 7 days.</p>

        ${h2('3. Malwarebytes: best for malware only')}
        ${facts([['Price', 'From $59.99 a year for 3 devices'], ['Runs on', 'Mac, Windows, Android and iOS'], ['Replaces', 'Antivirus and Adware Cleaner']])}
        <p>Malwarebytes sticks to security. Its Standard plan covers three devices, which can include a Windows PC or a phone, and it has a trial. It will not free up space, so pair it with a free cleaner.</p>

        ${h2('4. CCleaner for Mac: best known name for basic cleaning')}
        ${facts([['Price', 'Free, Pro from about $45 a year'], ['Runs on', 'macOS 10.12 to 13 are listed'], ['Replaces', 'Junk cleanup, duplicates, startup items']])}
        <p>The free version covers simple cleaning. Its product page lists macOS versions up to 13, so check before you install it on a newer Mac.</p>

        ${h2('5. AppCleaner: best for removing apps')}
        ${facts([['Price', 'Free'], ['Runs on', 'macOS 10.10+, by version'], ['Replaces', 'Uninstaller']])}
        <p>Drop an app on AppCleaner and it finds the files that belong to it. It is also a handy way to remove MacKeeper itself.</p>

        ${h2('When to stay with MacKeeper')}
        <p>Stay if you use the VPN, the antivirus and the chat support, because buying those one by one can cost more. To see where it stands among other cleaners, read our ${mainLink('7 best Mac cleaner apps in 2027')}.</p>`
});

const cc = guide({
  slug: 'best-ccleaner-for-mac-alternatives', minutes: 6, marks: ['Cc', 'Lc', 'Cm', 'Ox', 'Ac', 'Dd'],
  description: 'The best CCleaner for Mac alternatives in 2027: LcinoCare, CleanMyMac, OnyX, AppCleaner and DaisyDisk, with prices and macOS support.',
  dek: 'CCleaner is famous on Windows. On a Mac you have better choices, especially if you run a recent macOS.',
  items: [item('lc'), item('cmm'), item('ox'), item('ac'), item('dd')], sources: ['cc', 'cmm', 'ox', 'ac', 'dd'],
  faq: [
    ['What is the best CCleaner alternative for Mac?', 'LcinoCare. It is free, supports macOS 13 and later on Apple silicon, and includes similar photos, an app updater and a disk map, which CCleaner either charges for or does not list.'],
    ['Does CCleaner work on the latest macOS?', 'Its product page lists macOS 10.12 to macOS 13. It does not mention later versions, so ask CCleaner’s support before you rely on it.'],
    ['Is CCleaner for Mac free?', 'There is a free version with junk cleanup, duplicate files, app removal and startup items. Photo analysis and automatic cleaning are in the paid version.'],
    ['What do I use instead of CCleaner on an Intel Mac?', 'OnyX, AppCleaner or DaisyDisk. LcinoCare needs Apple silicon.'],
    ['Does a Mac have a registry to clean?', 'No. The registry is part of Windows. On a Mac, apps keep settings in small preference files, which take almost no space.']
  ],
  body: `
        ${answer('<p><b>LcinoCare is the best CCleaner alternative for a Mac with Apple silicon.</b> It does everything the free CCleaner does and adds a disk map, similar photos and an app updater, with no paid version.</p><p>On an Intel Mac, use OnyX for maintenance and AppCleaner to uninstall apps. Both are free.</p>')}

        ${h2('Why people look for a CCleaner alternative on Mac')}
        <ul>
          <li><b>macOS support is unclear.</b> The product page lists macOS 10.12 to 13. Apple has released several versions since.</li>
          <li><b>Useful parts cost extra.</b> Finding similar or blurry photos and cleaning browsers automatically need Professional.</li>
          <li><b>It shows no map.</b> You see what it can delete, but not which folder fills your disk.</li>
          <li><b>It grew up on Windows.</b> Mac problems, such as Time Machine snapshots or app containers, need tools made for them.</li>
        </ul>

        ${h2('CCleaner for Mac vs LcinoCare')}
        ${table(['lc', 'cc'], ALL, 'LcinoCare and CCleaner for Mac side by side')}
        <p>CCleaner has one clear advantage: it runs on old and Intel Macs. On a Mac with an M-series chip, LcinoCare does more, and you never meet a locked button.</p>

        ${h2('1. LcinoCare: best free CCleaner alternative')}
        ${facts([['Price', 'Free'], ['Runs on', 'M1 or later, macOS 13+'], ['Best for', 'Cleaning a modern Mac']])}
        <p><a href="/">LcinoCare</a> cleans what CCleaner cleans: caches, logs, browser data, duplicates and unused apps. It also handles things a Mac collects quietly, such as local Time Machine snapshots, old iPhone backups, Xcode files and leftovers of AI tools.</p>
        ${figure('cleanup', 'LcinoCare cleanup with caches and leftover installers', 'Each item has a size and a reason. Sample data.')}
        ${pros(['Similar photos and browser cleaning are free', 'Shows a map of your disk', 'Everything goes to the Trash first'], ['No version for Intel Macs, Windows or phones', 'Not notarized by Apple yet', 'No automatic deleting: a scheduled scan only tells you what it found'])}

        ${h2('2. CleanMyMac: best paid upgrade')}
        ${facts([['Price', 'From $3.33 a month'], ['Runs on', 'macOS 11+'], ['Best for', 'Cleaning plus malware removal']])}
        <p>For about the same money as CCleaner Professional, CleanMyMac adds malware removal, a disk map, app updates and cloud cleanup. It was made for the Mac from the start.</p>

        ${h2('3. OnyX: best free tool for old and Intel Macs')}
        ${facts([['Price', 'Free'], ['Runs on', 'A separate version for each macOS'], ['Best for', 'Caches and maintenance']])}
        <p>There is a version of OnyX for almost every macOS since 10.4. Choose the one that matches yours exactly. It is more technical than CCleaner, so change only the settings you understand.</p>

        ${h2('4. AppCleaner: best for uninstalling')}
        ${facts([['Price', 'Free'], ['Runs on', 'macOS 10.10+, by version'], ['Best for', 'Removing apps fully']])}
        <p>If you used CCleaner mainly to remove apps, AppCleaner is smaller and does that one job well.</p>

        ${h2('5. DaisyDisk: best for finding big files')}
        ${facts([['Price', '$9.99 once'], ['Runs on', 'macOS 12+'], ['Best for', 'Seeing what fills the disk']])}
        <p>CCleaner finds junk. DaisyDisk finds everything, including the forgotten 40 GB video folder that no cleaner would call junk.</p>

        ${h2('When to stay with CCleaner')}
        <p>Stay if you have an older Mac and the free version does what you need, or if you want one subscription for a Mac, a PC and an Android phone (Professional Plus). To compare more apps, see the ${mainLink('7 best Mac cleaner apps in 2027')}.</p>`
});

const dd = guide({
  slug: 'best-daisydisk-alternatives', minutes: 6, marks: ['Dd', 'Lc', 'Gp', 'Od', 'Cm', 'Ox'],
  description: 'The best DaisyDisk alternatives in 2027: LcinoCare, GrandPerspective, OmniDiskSweeper, CleanMyMac and OnyX. Free disk maps and apps that also clean.',
  dek: 'DaisyDisk shows what fills your disk, for $9.99. Two of these alternatives do the same for free, and others go one step further and clean it.',
  items: [item('lc'), GP, ODS, item('cmm'), item('ox')], sources: ['dd', 'gp', 'ods', 'cmm', 'ox'],
  faq: [
    ['What is the best free DaisyDisk alternative?', 'LcinoCare, if you have an Apple silicon Mac and want a map with cleaning tools next to it. GrandPerspective, if you want a small open-source app that only draws the map.'],
    ['Is DaisyDisk free?', 'It has a free trial with no time limit. The trial shows the map but cannot delete files, scan as administrator or reveal hidden space. The full version costs $9.99 once.'],
    ['Can macOS show what fills my disk?', 'Partly. System Settings, General, Storage shows categories and large files. It does not show a map of folders.'],
    ['Why does the map not add up to my used space?', 'Some space belongs to Time Machine snapshots, to files macOS can clear when needed, or to folders an app may not read. Giving Full Disk Access makes the numbers more complete.'],
    ['Is it safe to delete large folders from the map?', 'Only if you know what they are. Leave the System folder alone, and be careful inside Library, because apps keep their data there.']
  ],
  body: `
        ${answer('<p><b>LcinoCare is the best DaisyDisk alternative if you want the map and the cleaning in one free app.</b> Its Space Lens draws your folders as bubbles, and the cleanup tools sit in the same window.</p><p><b>GrandPerspective</b> is the best choice if you want only a map and want to see every file at once. <b>DaisyDisk itself</b> is still the best for external, network and cloud drives.</p>')}

        ${h2('Why people look for a DaisyDisk alternative')}
        <ul>
          <li><b>The trial cannot delete.</b> You see the problem, then you pay $9.99 to fix it from the app.</li>
          <li><b>It does not clean by itself.</b> There is no list of caches, no uninstaller and no duplicate finder.</li>
          <li><b>They need it once.</b> For one full disk, a free tool can be enough.</li>
        </ul>

        ${h2('DaisyDisk vs LcinoCare')}
        ${table(['lc', 'dd'], ALL, 'LcinoCare and DaisyDisk side by side')}
        <p>DaisyDisk is the better map. It scans almost any drive, and it can reveal hidden space. LcinoCare is the better answer to “now what”: it knows which of those folders are caches, which apps they belong to, and which can go.</p>

        ${h2('1. LcinoCare: best map that also cleans')}
        ${facts([['Price', 'Free'], ['Runs on', 'M1 or later, macOS 13+'], ['Shows', 'Bubbles, one per folder']])}
        <p>Space Lens in <a href="/">LcinoCare</a> maps your home folder, the whole disk or a folder you pick, and it counts hidden folders too. When the biggest bubble turns out to be Library, you can switch to Cleanup and see which part of it is safe to remove.</p>
        ${figure('lens', 'LcinoCare Space Lens map of a home folder', 'Library is the biggest bubble on most Macs. Open it to see what is inside. Sample data.')}
        ${pros(['Free, and it can delete', 'Cleanup, duplicates and an uninstaller in the same app', 'Tells you when your disk will be full at the current pace'], ['No scans of cloud accounts over the network', 'Bubbles show fewer small files than a ring map', 'Apple silicon only'])}

        ${h2('2. GrandPerspective: best free open-source map')}
        ${facts([['Price', 'Free, or $2.99 on the App Store'], ['Runs on', 'Version 3.8.1 needs macOS 14+'], ['Shows', 'Every file as a rectangle']])}
        <p>GrandPerspective draws a tree map: each file is a block, and bigger files are bigger blocks. It looks plain, but one glance shows a single huge file that you forgot about. It is open source, and the App Store price is a way to support the developer.</p>

        ${h2('3. OmniDiskSweeper: best simple list')}
        ${facts([['Price', 'Free'], ['Made by', 'The Omni Group'], ['Shows', 'Folders in columns, largest first']])}
        <p>If maps confuse you, this is the opposite. OmniDiskSweeper lists files and folders from largest to smallest. You click through columns, find the culprit and move it to the Trash. It does not tell you what is safe to remove, so be sure before you delete.</p>

        ${h2('4. CleanMyMac: best paid all-in-one')}
        ${facts([['Price', 'From $3.33 a month'], ['Runs on', 'macOS 11+'], ['Shows', 'Bubbles, plus cloud storage']])}
        <p>CleanMyMac has a bubble map too, next to junk cleanup and malware removal. It costs more in one year than DaisyDisk does for good, so take it for the whole package and not for the map.</p>

        ${h2('5. OnyX: best for clearing caches without a map')}
        ${facts([['Price', 'Free'], ['Runs on', 'A separate version for each macOS'], ['Shows', 'No map']])}
        <p>OnyX will not show you where your space went. It can clear caches and rebuild databases, which makes it a free partner for GrandPerspective or OmniDiskSweeper.</p>

        ${h2('When to buy DaisyDisk')}
        <p>Buy it if you manage several drives, a NAS or cloud storage, or if you enjoy its design. $9.99 once is a fair price. For apps that do more than map, see the ${mainLink('7 best Mac cleaner apps in 2027')}.</p>`
});

const ox = guide({
  slug: 'best-onyx-alternatives', minutes: 6, marks: ['Ox', 'Lc', 'Cm', 'Cc', 'Ac', 'Dd'],
  description: 'The best OnyX alternatives in 2027: LcinoCare, CleanMyMac, CCleaner, AppCleaner and DaisyDisk. Easier Mac maintenance, compared on price and features.',
  dek: 'OnyX is free and powerful, and it assumes you know what a LaunchServices database is. These apps do similar jobs in plainer words.',
  items: [item('lc'), item('cmm'), item('cc'), item('ac'), item('dd')], sources: ['ox', 'cmm', 'cc', 'ac', 'dd'],
  faq: [
    ['What is the best OnyX alternative?', 'LcinoCare. It is also free, it explains each task before it runs, and it adds a disk map, duplicates and hardware checks. OnyX is still better for changing hidden macOS settings.'],
    ['Is OnyX safe to use?', 'It has a long track record, and its developer asks you to use only the version made for your macOS. The risk is in the options: some reset settings or delete data you may want to keep, so read before you run them.'],
    ['Does OnyX work on the newest macOS?', 'OnyX 5.1.4 is for macOS 27 Golden Gate on Apple silicon. OnyX 5.0.6 is for macOS 26 Tahoe on Intel and Apple silicon. Older systems have their own versions.'],
    ['Is OnyX open source?', 'No. It is free to use, and you can donate, but the source code is not published on its site. LcinoCare is open source under the MIT license.'],
    ['Do I need to run maintenance on a Mac?', 'Rarely. macOS runs its own housekeeping. Clearing the DNS cache or rebuilding the Spotlight index helps when something specific is broken, such as a website that will not load or a search that finds nothing.']
  ],
  body: `
        ${answer('<p><b>LcinoCare is the best OnyX alternative for people who want maintenance without the jargon.</b> It is free as well. Each task says what it does in one sentence, and cleaning goes to the Trash.</p><p>Keep OnyX if you use it to change hidden settings of the Finder, the Dock or Safari. None of the apps below replaces that part fully.</p>')}

        ${h2('Why people look for an OnyX alternative')}
        <ul>
          <li><b>The words are technical.</b> It offers many switches and gives little advice on which ones you need.</li>
          <li><b>One version per macOS.</b> After each big update you have to find and install the matching OnyX.</li>
          <li><b>It does not show where space went.</b> Its page lists no disk map and no duplicate finder.</li>
          <li><b>Some options cannot be undone.</b> A cleared history or a reset setting does not come back from the Trash.</li>
        </ul>

        ${h2('OnyX vs LcinoCare')}
        ${table(['lc', 'ox'], ALL, 'LcinoCare and OnyX side by side')}
        <p>Both are free. OnyX reaches deeper into macOS and has versions for very old Macs. LcinoCare covers more everyday needs and is harder to misuse.</p>

        ${h2('1. LcinoCare: best free OnyX alternative')}
        ${facts([['Price', 'Free'], ['Runs on', 'One version for macOS 13 and later'], ['Best for', 'Maintenance in plain words']])}
        <p>The Maintenance Tasks page in <a href="/">LcinoCare</a> clears the DNS cache, frees memory, rebuilds the Spotlight index and speeds up Mail. Around it you get what OnyX leaves out: a disk map, duplicates, app updates, and checks for battery, SSD and heat.</p>
        ${figure('ssd', 'SSD Health in LcinoCare with wear, errors and temperature of the drive', 'SSD Health reads the wear from the drive itself. Sample data.')}
        ${pros(['One app for every supported macOS', 'Explains each task before it runs', 'Open source'], ['Does not change hidden Finder, Dock or Safari settings', 'Needs Apple silicon', 'Not notarized by Apple yet'])}

        ${h2('2. CleanMyMac: best paid option')}
        ${facts([['Price', 'From $3.33 a month'], ['Runs on', 'macOS 11+'], ['Best for', 'Maintenance and malware in one app']])}
        <p>CleanMyMac has a similar list of maintenance tasks with a friendlier face, and it removes malware. Get it from MacPaw’s store, because the App Store edition leaves most of those tasks out.</p>

        ${h2('3. CCleaner for Mac: best for simple cleaning')}
        ${facts([['Price', 'Free, Pro from about $45 a year'], ['Runs on', 'macOS 10.12 to 13 are listed'], ['Best for', 'A short, clear list of junk']])}
        <p>CCleaner skips maintenance and sticks to junk, duplicates, apps and startup items. It is easier than OnyX, but its page does not list macOS 14 or later.</p>

        ${h2('4. AppCleaner: best for uninstalling apps')}
        ${facts([['Price', 'Free'], ['Runs on', 'macOS 10.10+, by version'], ['Best for', 'One job, no settings']])}
        <p>OnyX can uninstall apps too. AppCleaner makes it simpler: drop the app, check the list, delete.</p>

        ${h2('5. DaisyDisk: best for seeing your disk')}
        ${facts([['Price', '$9.99 once'], ['Runs on', 'macOS 12+'], ['Best for', 'Finding large folders']])}
        <p>If you open OnyX because your disk is full, caches may not be the cause. DaisyDisk shows you what is.</p>

        ${h2('When to stay with OnyX')}
        <p>Stay if you understand its options and like to tune macOS, or if you have an old Mac that newer apps no longer support. Want to see all the choices? Read the ${mainLink('7 best Mac cleaner apps in 2027')}.</p>`
});

export const alts = { cmm, mk, cc, dd, ox };
