# UI modernisation mockups: Tabler version

The same six mockups as the parent folder (login, advertisers list, advertiser edit form, delivery rules, statistics and history), rebuilt with [Tabler](https://tabler.io/) 1.8.2, an open-source admin dashboard kit built on Bootstrap 5.3. The content, mock data, states and annotations are unchanged, so the four sets (original, [Bulma](../bulma/README.md), [Tailwind + daisyUI](../tailwind/README.md), Tabler) can be compared screen by screen. Each page's yellow panel links to the other three versions.

Open `index.html`, or serve the parent folder (for example `python3 -m http.server`) and go to `/tabler/`. The pages work offline: Tabler's built CSS and JavaScript are vendored in `vendor/` (MIT licence, see `vendor/README.md`), with no CDN, no web fonts and no build step.

## Scope in the real product

As with the other sets, the stylesheet would only be loaded by screens rendered with the Twig layout. Bootstrap's reboot (its base reset) would then never meet the legacy Smarty markup, and Smarty screens are removed once ported.

## How it's built

- **Revive theme on Tabler's variables.** No Sass build: section 0 of `app.css` sets `--tblr-primary`, `--tblr-danger` and `--tblr-success` to the original set's colours (and lighter ones for dark mode) plus the system font. Tabler derives hover, `-lt`, text and dark-mode shades from them, and its 14px base and 6px radius already match the original. The rest of `app.css` adds what Tabler has no component for, using the same variables (`--tblr-primary`, `--tblr-border-color`, `--tblr-bg-surface` …).
- **Light, dark or system theme.** Bootstrap 5.3 colour modes: `app.js` (loaded in `<head>` so there's no flash) writes the chosen mode to `<html data-bs-theme>` and remembers it in `localStorage`; "System" follows `prefers-color-scheme`. The switch is in the user menu, in the yellow panel on the login page, and at the top of the index.
- **JavaScript.** `vendor/tabler.min.js` bundles Bootstrap's plugins and exposes them as `window.tabler`, so dropdowns, the modal, the collapsing side menu and toasts work from `data-bs-*` attributes. `app.js` renders the shared header and side menu from `<body data-tab data-side>`, adds toasts, and handles the mockup panel's RTL and annotation toggles.
- **RTL.** Tabler ships a separate right-to-left stylesheet, `tabler.rtl.min.css`. The RTL toggle swaps the `<link id="tablerCss">`; in Revive the layout would pick the file from `$phpAds_TextDirection`.

## What comes from Tabler

| Part of the design | Tabler / Bootstrap component |
|---|---|
| App shell | `page`, `page-wrapper`, `page-header` with `page-title`, `page-body`, `container-xl` |
| Left menu with the logo, collapsing on narrow screens | `navbar navbar-vertical navbar-expand-lg`, `navbar-toggler` + `collapse`, `subheader` |
| Header with main tabs, search, account switcher and user menu | `navbar`, `input-icon`, `dropdown` with `dropdown-header`, `avatar` |
| Buttons, the All/Active filter, View by, rule Up/Down/Delete | `btn`, `btn-icon`, `btn-ghost-*`, `btn-group` |
| Lists and stats tables | `table table-vcenter card-table`, `table-responsive`, sortable headers with `table-sort` |
| Pager | `pagination` |
| Messages | `alert` with `alert-icon` |
| Toasts | `toast` in a `toast-container` |
| Delete confirmation | `modal` with `modal-status bg-danger` |
| Empty states | `empty`, `empty-icon`, `empty-title`, `empty-action` |
| Login | `page-center`, `container-tight`, `card-md`, `input-group-flat` with the show-password toggle, `form-footer` |
| Edit form | `card`, horizontal `row` › `col-form-label` + `col`, `form-control`, `form-check`, `is-invalid` + `invalid-feedback`, `form-control-plaintext` for frozen fields, `required` labels |
| Section tabs | `nav nav-tabs` |
| Breadcrumbs | `breadcrumb breadcrumb-arrows` |
| Page tools (Shortcuts, Actions), advertiser switcher | `dropdown` |
| Day and hour pickers | `form-selectgroup form-selectgroup-pills` |
| Campaign capping box | `card card-sm` with `datagrid` |
| Totals on the statistics page | `card card-sm` with `subheader` + `h1` |
| Hide inactive / Hide parent advertisers | `form-check form-switch` |
| Share bars | `progress progress-sm` |
| Inactive, rule group and "Unsaved changes" labels | `badge` with the `-lt` colours |
| Save and login spinners | `spinner-border` |
| Annotations | `card bg-yellow-lt` |
| Index page Markdown | `markdown` |

## What is still custom

Tabler has no component for these, so they are in `app.css` (about 90 lines, including the Revive theme and the mockup furniture):

- the AND/OR pill between delivery rules, with the geometry tuned in the original mockup
- the six-column grid for the hour picker
- the rotating twisty in the statistics tree
- the metric tabs, the SVG bar chart's colours and the tooltip position on the history page
- the sticky Save Changes bar
- the dark-mode logo filter (Tabler's own `navbar-brand-autodark` turns the whole image white)
- the mockup furniture: yellow panel and numbered notes

## Findings

See [FINDINGS.md](FINDINGS.md), which is also shown on `index.html`.
