/*
 * Shared behaviour for the Tabler mockups.
 *
 * Tabler is Bootstrap 5 plus its own components; vendor/tabler.min.js bundles Bootstrap's
 * plugins (exposed as window.tabler), so dropdowns, the modal, the collapsing side menu and
 * toasts are driven by data-bs-* attributes. This file renders the app shell (side menu +
 * header), shows toasts, switches the theme and the RTL stylesheet, and handles the mockup
 * panel's common toggles.
 *
 * Pages declare where they are with <body data-tab="inventory|stats" data-side="…">
 * and provide <aside id="appSide"></aside> and <header id="appNav"></header> placeholders.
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
/* Tabler's .icon class sizes an inline SVG to the text (1.25rem by default) */
const icon = (name, cls = '') => svg(name, `class="icon ${cls}" aria-hidden="true"`);

/* Light / dark / system theme. Bootstrap 5.3 / Tabler select the colour mode with <html data-bs-theme>;
 * the resolved theme is always written there and the choice kept in localStorage. Loaded in <head>. */
const Theme = {
  KEY: 'rv-mockup-theme',
  mq: matchMedia('(prefers-color-scheme: dark)'),
  get pref() { try { return localStorage.getItem(this.KEY) || 'system'; } catch { return 'system'; } },
  set(p) { try { localStorage.setItem(this.KEY, p); } catch {} this.apply(); },
  apply() {
    const p = this.pref, dark = p === 'dark' || (p === 'system' && this.mq.matches);
    document.documentElement.dataset.bsTheme = dark ? 'dark' : 'light';
    document.querySelectorAll('[data-theme-set]').forEach(b => {
      const on = b.dataset.themeSet === p;
      b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on));
    });
    document.dispatchEvent(new Event('themechange'));
  },
  control: () => `<div class="btn-group" role="group" aria-label="Theme">${
    [['light', 'sun', 'Light'], ['system', 'monitor', 'System'], ['dark', 'moon', 'Dark']].map(([k, i, n]) =>
      `<button type="button" class="btn btn-sm btn-icon" data-theme-set="${k}" title="${n} theme" aria-label="${n} theme">${icon(i)}</button>`).join('')}</div>`,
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
  /* Top header: main tabs, search, account switcher, user menu */
  renderNav() {
    const el = $('#appNav'); if (!el) return;
    const tab = document.body.dataset.tab;
    el.className = 'navbar navbar-expand-md d-print-none sticky-top';
    el.setAttribute('aria-label', 'Main');
    el.innerHTML = `<div class="container-xl">
      <ul class="navbar-nav d-none d-lg-flex">
        ${TABS.map(([k, n, h]) => `<li class="nav-item ${k === tab ? 'active' : ''}"><a class="nav-link" href="${h}" ${k === tab ? 'aria-current="page"' : ''}><span class="nav-link-title">${n}</span></a></li>`).join('')}
      </ul>
      <div class="navbar-nav flex-row align-items-center gap-2 ms-auto">
        <form role="search" onsubmit="event.preventDefault()" class="d-none d-md-block me-2">
          <div class="input-icon">
            <span class="input-icon-addon">${icon('search')}</span>
            <input type="search" name="keyword" class="form-control navbar-search" placeholder="Search inventory" aria-label="Search advertisers, campaigns, banners, websites and zones">
            <span class="input-icon-addon"><kbd>/</kbd></span>
          </div>
        </form>
        <div class="nav-item dropdown">
          <a href="#" class="nav-link d-flex lh-1 text-reset px-2" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">
            <span class="text-start"><span class="d-block small text-secondary">Working as</span><b>Default manager</b></span>
            ${icon('down', 'ms-1 text-secondary')}
          </a>
          <div class="dropdown-menu dropdown-menu-end dropdown-menu-arrow" style="min-width:18rem">
            <span class="dropdown-header">Switch to</span>
            <div class="px-3 pb-2"><input class="form-control form-control-sm" type="search" placeholder="Search accounts…" aria-label="Search accounts"></div>
            <span class="dropdown-header">Recently used</span>
            <a href="#" class="dropdown-item active" aria-current="true">Default manager <span class="badge bg-blue-lt ms-auto">Manager</span></a>
            <a href="#" class="dropdown-item">Administrator account <span class="badge ms-auto">Admin</span></a>
            <a href="#" class="dropdown-item">Northwind Media <span class="badge bg-blue-lt ms-auto">Manager</span></a>
          </div>
        </div>
        <div class="nav-item dropdown">
          <a href="#" class="nav-link d-flex lh-1 p-0 px-2" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-label="User menu for admin" aria-expanded="false">
            <span class="avatar avatar-sm">A</span>
          </a>
          <div class="dropdown-menu dropdown-menu-end dropdown-menu-arrow" style="min-width:16rem">
            <span class="dropdown-header">Signed in as <b>admin</b></span>
            <div class="d-flex align-items-center justify-content-between px-3 py-2">Theme ${Theme.control()}</div>
            <div class="dropdown-divider"></div>
            <a href="#" class="dropdown-item">User Preferences</a>
            <a href="#" class="dropdown-item" target="help">Help</a>
            <div class="dropdown-divider"></div>
            <a href="login.html" class="dropdown-item">Logout</a>
          </div>
        </div>
      </div>
    </div>`;
    Theme.apply();
  },

  /* Vertical navbar: brand + the section's left menu; collapses behind a toggler below 992px.
   * items: [key, label, href, icon] or '-' for a separator */
  renderSide(label, items, current) {
    const el = $('#appSide'); if (!el) return;
    const tab = document.body.dataset.tab;
    const li = it => it === '-' ? '<li class="nav-item" aria-hidden="true"><hr class="my-2 mx-3"></li>' :
      `<li class="nav-item ${it[0] === current ? 'active' : ''}"><a class="nav-link" href="${it[2]}" ${it[0] === current ? 'aria-current="page"' : ''}>${it[3] ? `<span class="nav-link-icon d-md-none d-lg-inline-block">${icon(it[3])}</span>` : ''}<span class="nav-link-title">${esc(it[1])}</span></a></li>`;
    el.className = 'navbar navbar-vertical navbar-expand-lg';
    el.setAttribute('aria-label', label);
    el.innerHTML = `<div class="container-fluid">
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#sidebar-menu" aria-controls="sidebar-menu" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span></button>
      <a href="advertisers.html" class="navbar-brand navbar-brand-autodark"><img src="logo.png" height="22" alt="Revive Adserver" class="navbar-brand-image"></a>
      <div class="collapse navbar-collapse" id="sidebar-menu">
        <ul class="navbar-nav pt-lg-3">
          <li class="nav-item d-lg-none"><div class="subheader px-3 pt-3 pb-1">Main</div></li>
          ${TABS.map(([k, n, h]) => `<li class="nav-item d-lg-none ${k === tab ? 'active' : ''}"><a class="nav-link" href="${h}"><span class="nav-link-title">${n}</span></a></li>`).join('')}
          <li class="nav-item"><div class="subheader px-3 pt-3 pb-1">${esc(label)}</div></li>
          ${items.map(li).join('')}
        </ul>
      </div>
    </div>`;
  },

  toast(html, kind = 'success') {
    let box = $('#toasts');
    if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.className = 'toast-container position-fixed bottom-0 start-0 p-3 app-toasts'; box.setAttribute('aria-live', 'polite'); document.body.append(box); }
    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.innerHTML = `<div class="toast-body d-flex align-items-start gap-2">${icon(kind === 'success' ? 'check' : 'info', `text-${kind} flex-shrink-0`)}<div class="flex-fill">${html}</div>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Dismiss"></button></div>`;
    box.append(el);
    el.addEventListener('hidden.bs.toast', () => el.remove());
    tabler.Toast.getOrCreateInstance(el, { delay: 3500 }).show();
  },

  closeMenus() { $$('[data-bs-toggle="dropdown"].show').forEach(t => tabler.Dropdown.getOrCreateInstance(t).hide()); },
  openModal(el) { tabler.Modal.getOrCreateInstance(typeof el === 'string' ? $(el) : el).show(); },
  closeModal(el) { const m = typeof el === 'string' ? $(el) : el; if (m) tabler.Modal.getOrCreateInstance(m).hide(); },
};

document.addEventListener('DOMContentLoaded', () => {
  App.renderNav();
  $$('[data-theme-switch]').forEach(el => el.innerHTML = Theme.control());
  const s = SIDE[document.body.dataset.tab];
  if (s && $('#appSide') && !$('#appSide').children.length) App.renderSide(s.label, s.items, document.body.dataset.side);
  Theme.apply();
});

document.addEventListener('click', e => {
  const ts = e.target.closest('[data-theme-set]');
  if (ts) Theme.set(ts.dataset.themeSet);
  if (e.target.closest('a[href="#"]')) e.preventDefault();
});
/* Focus the search box inside a dropdown when it opens */
document.addEventListener('shown.bs.dropdown', e => e.target.closest('.dropdown')?.querySelector('.dropdown-menu input')?.focus());
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { const q = $('.navbar-search'); if (q) { e.preventDefault(); q.focus(); } }
});

/* Mockup panel: common toggles. Tabler ships a separate RTL build, so the stylesheet is swapped
 * (<link id="tablerCss">). Pages listen to 'rtlchange' if they draw direction-aware things. */
document.addEventListener('change', e => {
  if (e.target.id === 'mRtl') {
    const rtl = e.target.checked, css = $('#tablerCss');
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    if (css) css.href = css.href.replace(/tabler(\.rtl)?\.min\.css/, rtl ? 'tabler.rtl.min.css' : 'tabler.min.css');
    document.dispatchEvent(new Event('rtlchange'));
  }
  if (e.target.id === 'mNotes') document.body.classList.toggle('show-notes', e.target.checked);
});
