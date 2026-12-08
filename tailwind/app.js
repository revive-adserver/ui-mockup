/*
 * Shared behaviour for the Tailwind + daisyUI mockups.
 *
 * daisyUI is CSS only, but its interactive components sit on native elements:
 * <dialog> for modals, <details> for dropdowns, a checkbox for the side drawer.
 * So this file only renders the app shell (navbar + side menu), closes open dropdowns
 * on an outside click or Esc (the one thing <details> doesn't do), shows toasts,
 * switches the theme and handles the mockup panel's common toggles.
 *
 * Pages declare where they are with <body data-tab="inventory|stats" data-side="…">
 * and provide <nav id="appNav"></nav> and <aside id="appSide"></aside> placeholders.
 */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const ICON = {
  advertisers: '<path d="M3 21V7l9-4 9 4v14"/><path d="M9 21v-6h6v6"/>',
  campaigns: '<path d="M3 11l15-6v14L3 13z"/><path d="M7 13v5h3v-4"/>',
  banners: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 15l5-5 4 4 3-3 6 6"/>',
  websites: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>',
  zones: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M10 10v10"/>',
  direct: '<path d="M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5M16 4.5a3.5 3.5 0 010 7M18 14.5c2 .6 3.5 2.4 3.5 5.5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  report: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
  rules: '<path d="M4 6h10M4 12h16M4 18h7"/><circle cx="17" cy="6" r="2"/><circle cx="14" cy="18" r="2"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
  history: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-6"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0112 5c6.5 0 10 7 10 7a17 17 0 01-3.2 4.2M6.6 6.6A17 17 0 002 12s3.5 7 10 7a9.7 9.7 0 005.4-1.6"/><path d="M9.9 9.9a3 3 0 004.2 4.2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  grip: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  columns: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>',
};
const svg = (name, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICON[name] || ''}</svg>`;
const icon = (name, cls = 'size-4') => `<span class="icon ${cls}">${svg(name)}</span>`;

/* Light / dark / system theme. daisyUI's light and dark themes are selected with <html data-theme>;
 * the resolved theme is always written there and the choice kept in localStorage. Loaded in <head>. */
const Theme = {
  KEY: 'rv-mockup-theme',
  mq: matchMedia('(prefers-color-scheme: dark)'),
  get pref() { try { return localStorage.getItem(this.KEY) || 'system'; } catch { return 'system'; } },
  set(p) { try { localStorage.setItem(this.KEY, p); } catch {} this.apply(); },
  apply() {
    const p = this.pref, dark = p === 'dark' || (p === 'system' && this.mq.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelectorAll('[data-theme-set]').forEach(b => {
      const on = b.dataset.themeSet === p;
      b.classList.toggle('btn-primary', on); b.setAttribute('aria-pressed', String(on));
    });
    document.dispatchEvent(new Event('themechange'));
  },
  control: () => `<div class="join" role="group" aria-label="Theme">${
    [['light', 'sun', 'Light'], ['system', 'monitor', 'System'], ['dark', 'moon', 'Dark']].map(([k, i, n]) =>
      `<button type="button" class="btn btn-xs join-item" data-theme-set="${k}" title="${n} theme" aria-label="${n} theme"><span class="icon size-3.5">${svg(i)}</span></button>`).join('')}</div>`,
};
Theme.apply();
Theme.mq.addEventListener('change', () => Theme.apply());

const TABS = [['home', 'Home', '#'], ['stats', 'Statistics', 'stats.html'], ['inventory', 'Inventory', 'advertisers.html'], ['prefs', 'Preferences', '#']];

/* Left menus as a Manager sees them ($aLeftMenuNav) */
const SIDE = {
  inventory: { label: 'Inventory', items: [
    ['advertisers', 'Advertisers', 'advertisers.html', 'advertisers'], ['campaigns', 'Campaigns', '#', 'campaigns'], ['banners', 'Banners', '#', 'banners'], '-',
    ['websites', 'Websites', '#', 'websites'], '-',
    ['direct', 'Direct Selection', '#', 'direct'], ['access', 'User Access', '#', 'users']] },
  stats: { label: 'Statistics', items: [
    ['advcamp', 'Advertisers & Campaigns', 'stats.html', 'advertisers'], ['webzones', 'Websites & Zones', '#', 'websites'], ['global', 'Global Statistics', '#', 'chart'], '-',
    ['reports', 'Advanced Reports', '#', 'report']] },
};

const App = {
  renderNav() {
    const el = $('#appNav'); if (!el) return;
    const tab = document.body.dataset.tab;
    el.className = 'navbar app-navbar min-h-14 gap-2 bg-base-100 border-b border-base-300 px-3 py-0 sticky top-0 z-30';
    el.setAttribute('aria-label', 'Main');
    el.innerHTML = `
      <label for="navDrawer" class="btn btn-ghost btn-square btn-sm lg:hidden" aria-label="Open navigation">
        <span class="icon size-5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg></span></label>
      <a href="advertisers.html" class="pe-3 me-1 border-e border-base-300 flex items-center h-7"><img src="logo.png" class="h-[22px] w-auto" alt="Revive Adserver"></a>
      <div role="tablist" class="tabs tabs-border hidden lg:flex">
        ${TABS.map(([k, n, h]) => `<a role="tab" class="tab h-14 ${k === tab ? 'tab-active' : ''}" href="${h}" ${k === tab ? 'aria-current="page"' : ''}>${n}</a>`).join('')}
      </div>
      <div class="ms-auto flex items-center gap-1">
        <form role="search" onsubmit="event.preventDefault()" class="hidden md:block me-1">
          <label class="input input-sm w-64">
            <span class="icon size-4 opacity-50">${svg('search')}</span>
            <input type="search" name="keyword" class="grow navbar-search" placeholder="Search inventory" aria-label="Search advertisers, campaigns, banners, websites and zones">
            <kbd class="kbd kbd-xs">/</kbd>
          </label>
        </form>
        <details class="dropdown dropdown-end">
          <summary class="btn btn-ghost btn-sm h-auto min-h-10 py-1 gap-1 text-start font-normal">
            <span class="flex flex-col leading-tight"><small class="text-[11px] opacity-60">Working as</small><b class="font-semibold">Default manager</b></span>
            <span class="icon size-4 opacity-60">${svg('down')}</span>
          </summary>
          <div class="dropdown-content z-40 mt-1 w-72 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg">
            <ul class="menu w-full p-0">
              <li class="menu-title">Switch to</li>
              <div class="px-2 pb-2"><input class="input input-sm w-full" type="search" placeholder="Search accounts…" aria-label="Search accounts"></div>
              <li class="menu-title">Recently used</li>
              <li><a href="#" class="menu-active" aria-current="true">Default manager <span class="badge badge-sm ms-auto">Manager</span></a></li>
              <li><a href="#">Administrator account <span class="badge badge-sm ms-auto">Admin</span></a></li>
              <li><a href="#">Northwind Media <span class="badge badge-sm ms-auto">Manager</span></a></li>
            </ul>
          </div>
        </details>
        <details class="dropdown dropdown-end">
          <summary class="btn btn-ghost btn-sm btn-circle" aria-label="User menu for admin">
            <span class="avatar avatar-placeholder"><span class="bg-neutral text-neutral-content w-7 rounded-full"><span class="text-xs font-bold">A</span></span></span>
          </summary>
          <div class="dropdown-content z-40 mt-1 w-64 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg">
            <div class="px-3 py-2 text-sm opacity-70">Signed in as <b>admin</b></div>
            <div class="flex items-center justify-between px-3 py-2 text-sm border-y border-base-300 my-1">Theme ${Theme.control()}</div>
            <ul class="menu w-full p-0">
              <li><a href="#">User Preferences</a></li>
              <li><a href="#" target="help">Help</a></li>
              <li class="border-t border-base-300 mt-1 pt-1"><a href="login.html">Logout</a></li>
            </ul>
          </div>
        </details>
      </div>`;
    Theme.apply();
  },

  /* items: [key, label, href, icon] or '-' for a separator */
  renderSide(label, items, current) {
    const el = $('#appSide'); if (!el) return;
    const tab = document.body.dataset.tab;
    const li = it => it === '-' ? '<li class="my-1 border-t border-base-300 pointer-events-none" aria-hidden="true"></li>' :
      `<li><a href="${it[2]}" class="${it[0] === current ? 'menu-active' : ''}" ${it[0] === current ? 'aria-current="page"' : ''}>${it[3] ? `<span class="icon size-4">${svg(it[3])}</span>` : ''}${esc(it[1])}</a></li>`;
    el.className = 'app-side w-60 min-h-full bg-base-100 border-e border-base-300 p-3';
    el.setAttribute('aria-label', label);
    el.innerHTML = `
      <ul class="menu w-full p-0 lg:hidden">
        <li class="menu-title">Main</li>
        ${TABS.map(([k, n, h]) => `<li><a href="${h}" class="${k === tab ? 'menu-active' : ''}">${n}</a></li>`).join('')}
        <li class="my-1 border-t border-base-300 pointer-events-none" aria-hidden="true"></li>
      </ul>
      <ul class="menu w-full p-0">
        <li class="menu-title">${esc(label)}</li>
        ${items.map(li).join('')}
      </ul>`;
  },

  toast(html, kind = 'success') {
    let box = $('#toasts');
    if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.className = 'toast toast-start app-toasts z-50'; box.setAttribute('aria-live', 'polite'); document.body.append(box); }
    const el = document.createElement('div');
    el.className = `alert alert-${kind} alert-soft shadow-md w-96 max-w-[calc(100vw-2rem)]`;
    el.setAttribute('role', 'status');
    el.innerHTML = `<span>${html}</span><button class="btn btn-ghost btn-xs btn-square" aria-label="Dismiss" data-dismiss>✕</button>`;
    box.append(el); setTimeout(() => el.remove(), 3500);
  },

  closeMenus(except) { $$('details.dropdown[open]').forEach(d => { if (d !== except) d.open = false; }); },
  openModal(el) { (typeof el === 'string' ? $(el) : el).showModal(); },
  closeModal(el) { (typeof el === 'string' ? $(el) : el)?.close(); },
};

document.addEventListener('DOMContentLoaded', () => {
  App.renderNav();
  $$('[data-theme-switch]').forEach(el => el.innerHTML = Theme.control());
  const s = SIDE[document.body.dataset.tab];
  if (s && $('#appSide') && !$('#appSide').children.length) App.renderSide(s.label, s.items, document.body.dataset.side);
  Theme.apply();
});

/* <details> dropdowns: close others when one opens, and on an outside click; close after choosing a link */
document.addEventListener('click', e => {
  const dd = e.target.closest('details.dropdown');
  App.closeMenus(dd);
  if (dd && e.target.closest('.dropdown-content a')) dd.open = false;
  const ts = e.target.closest('[data-theme-set]');
  if (ts) Theme.set(ts.dataset.themeSet);
  if (e.target.closest('[data-dismiss]')) e.target.closest('.alert').remove();
  if (e.target.closest('a[href="#"]')) e.preventDefault();
});
document.addEventListener('toggle', e => {
  if (e.target.matches?.('details.dropdown') && e.target.open) e.target.querySelector('.dropdown-content input')?.focus();
}, true);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { App.closeMenus(); const d = $('#navDrawer'); if (d) d.checked = false; }
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { const q = $('.navbar-search'); if (q) { e.preventDefault(); q.focus(); } }
});

/* Mockup panel: common toggles. Pages listen to 'rtlchange' if they draw direction-aware things. */
document.addEventListener('change', e => {
  if (e.target.id === 'mRtl') { document.documentElement.dir = e.target.checked ? 'rtl' : 'ltr'; document.dispatchEvent(new Event('rtlchange')); }
  if (e.target.id === 'mNotes') document.body.classList.toggle('show-notes', e.target.checked);
});
