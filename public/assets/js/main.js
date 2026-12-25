'use strict';

/* LcinoCare site: appearance, the disc demo and the screen tabs. No dependencies. */

const root = document.documentElement;

// ── light and dark ──────────────────────────────────────────────────────
const looks = [...document.querySelectorAll('[data-look]')];
function showLook(mode) {
  root.dataset.theme = mode;
  looks.forEach((b) => b.setAttribute('aria-pressed', b.dataset.look === mode));
  document.querySelectorAll('[data-shot]').forEach((img) => { img.src = `assets/screens/${mode}-${img.dataset.shot}.webp`; });
}
looks.forEach((b) => { b.onclick = () => { showLook(b.dataset.look); try { localStorage.setItem('look', b.dataset.look); } catch { /* private window */ } }; });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  let own = null;
  try { own = localStorage.getItem('look'); } catch { /* private window */ }
  if (!own) showLook(e.matches ? 'dark' : 'light');
});
showLook(root.dataset.theme);

// ── the disc: the app's own, with sample numbers ────────────────────────
const TOTAL = 245.1e9, FREE = 57.2e9, JUNK = 38.5e9;
const go = document.getElementById('demo-go');
const freeText = document.getElementById('demo-free');
const label = document.getElementById('demo-text');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let cleared = false;
const disc = window.LcinoDisc;
const gb = (n) => `${(n / 1e9).toFixed(1)} GB`;
function count(from, to) {
  if (calm.matches) { freeText.textContent = gb(to); return; }
  const start = performance.now();
  (function step(now) {
    const k = Math.min(1, Math.max(0, now - start) / 700);
    freeText.textContent = gb(from + (to - from) * (1 - (1 - k) ** 3));
    if (k < 1) requestAnimationFrame(step);
  })(start);
}
disc.setDisk({ totalBytes: TOTAL, freeBytes: FREE });
go.onclick = async () => {
  go.disabled = true;
  if (!cleared) {
    await disc.fly();
    disc.set(0);
    disc.setDisk({ totalBytes: TOTAL, freeBytes: FREE + JUNK });
    count(FREE, FREE + JUNK);
    label.textContent = 'free once the Trash is emptied';
    go.textContent = 'Start over';
  } else {
    disc.setDisk({ totalBytes: TOTAL, freeBytes: FREE });
    disc.set(JUNK);
    count(FREE + JUNK, FREE);
    label.textContent = 'free on this example disk';
    go.textContent = 'Clear 38.5 GB';
  }
  cleared = !cleared;
  go.disabled = false;
};

// ── screens ─────────────────────────────────────────────────────────────
const tabs = [...document.querySelectorAll('[role="tab"]')];
function openTab(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  const list = tab.parentElement;
  if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: tab.offsetLeft - 16, behavior: calm.matches ? 'auto' : 'smooth' });
}
tabs.forEach((t, i) => {
  t.onclick = () => openTab(t);
  t.onkeydown = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = tabs[(i + step + tabs.length) % tabs.length];
    openTab(next);
    next.focus();
  };
});
