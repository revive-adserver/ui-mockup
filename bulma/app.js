/*
 * Shared behaviour for the Bulma mockups.
 *
 * Bulma ships CSS only, so the few interactive bits it documents (navbar burger,
 * dropdowns, modals, notification "delete" buttons) are wired here, together with
 * the app shell (navbar + side menu) and the mockup panel's common toggles.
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
const icon = (name, cls = '') => `<span class="icon ${cls}">${svg(name)}</span>`;

/* Light / dark / system theme. Bulma 1.0 ships both themes; this only picks one and
 * remembers the choice. The resolved theme is always written to <html data-theme>,
 * so custom CSS needs a single [data-theme="dark"] selector. Loaded in <head> to avoid a flash. */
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
      b.classList.toggle('is-link', on); b.classList.toggle('is-selected', on); b.setAttribute('aria-pressed', String(on));
    });
    document.dispatchEvent(new Event('themechange'));
  },
  control: () => `<div class="buttons has-addons are-small mb-0 theme-switch" role="group" aria-label="Theme">${
    [['light', 'sun', 'Light'], ['system', 'monitor', 'System'], ['dark', 'moon', 'Dark']].map(([k, i, n]) =>
      `<button type="button" class="button mb-0" data-theme-set="${k}" title="${n} theme" aria-label="${n} theme"><span class="icon is-small">${svg(i)}</span></button>`).join('')}</div>`,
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
    el.className = 'navbar app-navbar';
    el.setAttribute('aria-label', 'Main');
    el.innerHTML = `
      <div class="navbar-brand">
        <a class="navbar-item" href="advertisers.html"><img src="logo.png" style="height:22px;max-height:none;width:auto" alt="Revive Adserver"></a>
        <a role="button" class="navbar-burger" id="burger" aria-label="Open navigation" aria-expanded="false"><span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span></a>
      </div>
      <div class="navbar-menu">
        <div class="navbar-start">
          ${TABS.map(([k, n, h]) => `<a class="navbar-item is-tab ${k === tab ? 'is-active' : ''}" href="${h}" ${k === tab ? 'aria-current="page"' : ''}>${n}</a>`).join('')}
        </div>
        <div class="navbar-end">
          <div class="navbar-item">
            <form class="control has-icons-left navbar-search" role="search" onsubmit="event.preventDefault()">
              <input class="input is-small" type="search" name="keyword" placeholder="Search inventory" aria-label="Search advertisers, campaigns, banners, websites and zones">
              <span class="icon is-small is-left">${svg('search')}</span>
              <span class="kbd">/</span>
            </form>
          </div>
          <div class="navbar-item has-dropdown">
            <a class="navbar-link" aria-haspopup="true" aria-expanded="false">
              <span class="acct"><small>Working as</small><b>Default manager</b></span>
            </a>
            <div class="navbar-dropdown is-right">
              <div class="navbar-item"><p class="menu-label mb-0">Switch to</p></div>
              <div class="navbar-item"><input class="input is-small" type="search" placeholder="Search accounts…" aria-label="Search accounts"></div>
              <div class="navbar-item"><p class="menu-label mb-0">Recently used</p></div>
              <a class="navbar-item is-selected" href="#" aria-current="true">Default manager <span class="tag acct-type">Manager</span></a>
              <a class="navbar-item" href="#">Administrator account <span class="tag acct-type">Admin</span></a>
              <a class="navbar-item" href="#">Northwind Media <span class="tag acct-type">Manager</span></a>
            </div>
          </div>
          <div class="navbar-item has-dropdown">
            <a class="navbar-link" aria-haspopup="true" aria-expanded="false" aria-label="User menu for admin"><span class="avatar">A</span></a>
            <div class="navbar-dropdown is-right">
              <div class="navbar-item has-text-weak">Signed in as&nbsp;<b>admin</b></div>
              <hr class="navbar-divider">
              <div class="navbar-item is-justify-content-space-between">Theme ${Theme.control()}</div>
              <hr class="navbar-divider">
              <a class="navbar-item" href="#">User Preferences</a>
              <a class="navbar-item" href="#" target="help">Help</a>
              <hr class="navbar-divider">
              <a class="navbar-item" href="login.html">Logout</a>
            </div>
          </div>
        </div>
      </div>`;
    Theme.apply();
  },

  /* items: [key, label, href, icon] or '-' for a separator; nested: [key, label, href, icon, children] */
  renderSide(label, items, current) {
    const el = $('#appSide'); if (!el) return;
    const tab = document.body.dataset.tab;
    const li = it => it === '-' ? '</ul><hr><ul class="menu-list">' :
      `<li><a href="${it[2]}" class="${it[0] === current ? 'is-active' : ''}" ${it[0] === current ? 'aria-current="page"' : ''}>${it[3] ? icon(it[3]) : ''}<span>${esc(it[1])}</span></a>${
        it[4] ? `<ul>${it[4].map(li).join('')}</ul>` : ''}</li>`;
    el.className = 'app-side menu';
    el.setAttribute('aria-label', label);
    el.innerHTML = `
      <div class="is-mobile-only">
        <p class="menu-label">Main</p>
        <ul class="menu-list">${TABS.map(([k, n, h]) => `<li><a href="${h}" class="${k === tab ? 'is-active' : ''}">${n}</a></li>`).join('')}</ul>
        <hr>
      </div>
      <p class="menu-label">${esc(label)}</p>
      <ul class="menu-list">${items.map(li).join('')}</ul>`;
  },

  toast(html, kind = 'success') {
    let box = $('#toasts');
    if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.className = 'toasts'; box.setAttribute('aria-live', 'polite'); document.body.append(box); }
    const el = document.createElement('div');
    el.className = `notification is-${kind} is-light`;
    el.innerHTML = `<button class="delete" aria-label="Dismiss"></button>${html}`;
    box.append(el); setTimeout(() => el.remove(), 3500);
  },

  closeMenus(except) {
    $$('.dropdown.is-active, .navbar-item.has-dropdown.is-active').forEach(d => {
      if (d !== except) { d.classList.remove('is-active'); $('[aria-expanded]', d)?.setAttribute('aria-expanded', 'false'); }
    });
  },
  openModal(el) { (typeof el === 'string' ? $(el) : el).classList.add('is-active'); document.documentElement.classList.add('is-clipped'); },
  closeModal(el) { (el ? (typeof el === 'string' ? $(el) : el) : $('.modal.is-active'))?.classList.remove('is-active'); document.documentElement.classList.remove('is-clipped'); },
};

document.addEventListener('DOMContentLoaded', () => {
  App.renderNav();
  $$('[data-theme-switch]').forEach(el => el.innerHTML = Theme.control());
  const s = SIDE[document.body.dataset.tab];
  if (s && $('#appSide') && !$('#appSide').children.length) App.renderSide(s.label, s.items, document.body.dataset.side);
  Theme.apply();
});

/* Dropdowns (Bulma .dropdown and navbar .has-dropdown), burger, notification close, modal close */
document.addEventListener('click', e => {
  const trig = e.target.closest('.dropdown-trigger button, .dropdown-trigger .button, .has-dropdown > .navbar-link');
  const dd = e.target.closest('.dropdown, .has-dropdown');
  App.closeMenus(trig ? dd : (e.target.closest('.dropdown-menu, .navbar-dropdown') ? dd : null));
  if (trig) {
    e.preventDefault();
    const on = dd.classList.toggle('is-active');
    trig.setAttribute('aria-expanded', String(on));
    if (on) $('input', dd.querySelector('.dropdown-menu, .navbar-dropdown'))?.focus();
  }
  const ts = e.target.closest('[data-theme-set]');
  if (ts) Theme.set(ts.dataset.themeSet);
  if (e.target.closest('#burger')) {
    const on = document.body.classList.toggle('nav-open');
    e.target.closest('#burger').classList.toggle('is-active', on);
  }
  if (e.target.matches('.notification > .delete')) e.target.parentElement.remove();
  if (e.target.matches('.modal-background, .modal [data-close], .modal .delete') || e.target.closest('.modal [data-close]')) App.closeModal(e.target.closest('.modal'));
  if (e.target.closest('a[href="#"]')) e.preventDefault();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { App.closeMenus(); App.closeModal(); document.body.classList.remove('nav-open'); $('#burger')?.classList.remove('is-active'); }
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { const q = $('.navbar-search input'); if (q) { e.preventDefault(); q.focus(); } }
});

/* Mockup panel: common toggles. Pages listen to 'rtlchange' if they draw direction-aware things. */
document.addEventListener('change', e => {
  if (e.target.id === 'mRtl') { document.documentElement.dir = e.target.checked ? 'rtl' : 'ltr'; document.dispatchEvent(new Event('rtlchange')); }
  if (e.target.id === 'mNotes') document.body.classList.toggle('show-notes', e.target.checked);
});
