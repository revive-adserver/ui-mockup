# UI modernisation mockups: Tailwind + daisyUI version

The same six mockups as the [original set](../original/README.md) (login, advertisers list, advertiser edit form, delivery rules, statistics and history), rebuilt with [Tailwind CSS](https://tailwindcss.com/) 4.3 and the [daisyUI](https://daisyui.com/) 5.8 component plugin. The content, mock data, states and annotations are unchanged, so the sets (original, [Bulma](../bulma/README.md), Tailwind, [Tabler](../tabler/README.md)) can be compared screen by screen. Each page's yellow panel links to the other versions.

Open `index.html`, or serve the parent folder (for example `python3 -m http.server`) and go to `/tailwind/`. The pages work offline: `app.css` is the built stylesheet and is committed, so viewing the mockups needs no build.

## Scope in the real product

The new stylesheet would only be loaded by screens rendered with the Twig layout. Smarty screens keep the current CSS until they are ported, and are then removed, so Tailwind's base reset (preflight) never meets the legacy markup and needs no prefix or scoping.

## How it's built

- **Build step.** `src/app.css` is the input: it imports Tailwind, loads daisyUI as a plugin and holds the few custom rules. `./build.sh` runs the [Tailwind standalone CLI](https://github.com/tailwindlabs/tailwindcss/releases) (one binary, no Node.js or npm) to write the minified `app.css`. Tailwind scans the pages and `app.js` and only emits the utility and component classes they use, so class names must appear whole in the source: `'btn-' + kind` would not be picked up, `kind ? 'btn-primary' : 'btn-ghost'` is fine.
  ```sh
  TAILWIND=/path/to/tailwindcss-linux-x64 ./build.sh          # one build
  TAILWIND=/path/to/tailwindcss-linux-x64 ./build.sh --watch  # rebuild on change
  ```
- **daisyUI is vendored.** `vendor/daisyui.mjs` and `vendor/daisyui-theme.mjs` are the plugin files from the daisyUI 5.8.3 release (MIT), loaded by the CLI with `@plugin`. No package manager involved.
- **Revive theme.** `src/app.css` re-colours daisyUI's `light` and `dark` themes with two `@plugin "daisyui/theme"` blocks: the original set's palette (Revive blue, navy for the active menu item, its red and green, cool greys), its radii, and flat buttons. Custom rules use the same theme variables (`--color-primary`, `--color-base-100` … `--color-base-300`, `--color-base-content`), so they follow.
- **Light, dark or system theme.** `app.js` (loaded in `<head>` so there's no flash) writes the chosen theme to `<html data-theme>` and remembers it in `localStorage`; "System" follows `prefers-color-scheme`. Tailwind's `dark:` variant is tied to the same attribute. The switch is in the user menu, in the yellow panel on the login page, and at the top of the index.
- **`app.js`** renders the shared navbar and side menu from `<body data-tab data-side>`, adds toasts, and has a few lines for the `<details>` dropdowns (close the others, close on an outside click or Escape). The modal, the dropdowns and the mobile drawer are native HTML (`<dialog>`, `<details>`, a checkbox), so they need almost no script. It also handles the mockup panel's RTL and annotation toggles.

## What comes from daisyUI

| Part of the design | daisyUI component |
|---|---|
| Header with main tabs, search, account switcher and user menu | `navbar`, `tabs tabs-border`, `input` (with `kbd`), `dropdown` on `<details>`, `avatar-placeholder` |
| Left menu, mobile off-canvas menu | `menu`, `menu-title`, `menu-active`; `drawer lg:drawer-open` |
| Buttons, the All/Active filter, View by, rule Up/Down/Delete, pager | `btn`, `join` / `join-item` |
| Lists and stats tables | `table`, `table-sm` |
| Messages and toasts | `alert alert-soft`, `toast` |
| Delete confirmation | `modal` on `<dialog>` |
| Edit form fields | `input`, `select`, `textarea`, `checkbox`, `fieldset` (login) |
| Section tabs | `tabs tabs-border` |
| Breadcrumbs | `breadcrumbs` |
| Page tools (Shortcuts, Actions), advertiser switcher | `dropdown` on `<details>` with a `menu` |
| Totals on the statistics page | `stats`, `stat-title`, `stat-value` |
| Hide inactive / Hide parent advertisers | `toggle` |
| Share bars | `progress` |
| Inactive, rule group and "Unsaved changes" labels | `badge` |
| Save and login spinners | `loading` |

Layout (the form grid, cards, spacing, the sticky save bar, the empty states, the metric tabs) is written with Tailwind utilities in the markup.

## What is still custom

daisyUI has no component for these, so they are in `src/app.css` (about 130 lines, including the Revive theme and the mockup furniture):

- the side menu sitting under the sticky navbar on wide screens, and the toast position
- sortable table headers
- the AND/OR pill between delivery rules, with the geometry tuned in the original mockup
- toggle chips for days and hours (a label with a hidden checkbox)
- the rotating twisty in the statistics tree
- the SVG bar chart's colours, its tooltip position and the selected metric tab
- the dark-mode logo filter
- styles for the Markdown shown on the index (preflight removes heading and list styles)
- the mockup furniture: yellow panel and numbered notes

## Findings

See [FINDINGS.md](FINDINGS.md), which is also shown on `index.html`.
