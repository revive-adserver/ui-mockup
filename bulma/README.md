# UI modernisation mockups: Bulma version

The same six mockups as the [original set](../original/README.md) (login, advertisers list, advertiser edit form, delivery rules, statistics and history), rebuilt with [Bulma](https://bulma.io/) 1.0.4. The content, mock data, states and annotations are unchanged, so the two sets can be compared screen by screen. Each page's yellow panel links to its original and to the [Tailwind + daisyUI](../tailwind/README.md) and [Tabler](../tabler/README.md) versions.

Open `index.html`, or serve the parent folder (for example `python3 -m http.server`) and go to `/bulma/`. The pages work offline: Bulma is vendored in `vendor/` (MIT licence, in `vendor/LICENSE`), with no CDN and no web fonts.

## How it's built

- **Revive theme on Bulma's variables.** No Sass build: section 1 of `app.css` sets Bulma's `--bulma-*-h/s/l` variables to the original set's palette (Revive blue for primary and links, its red and green, cool greys), with the system font, a 14px base and the original's radii, plus lighter shades for the dark theme. The custom pieces use Bulma's variables (`--bulma-link`, `--bulma-border`, `--bulma-scheme-main-bis` …), so they follow.
- **Light, dark or system theme.** Bulma 1.0 ships a dark theme. `app.js` (loaded in `<head>` so there's no flash) writes the chosen theme to `<html data-theme>` and remembers it in `localStorage`; "System" follows `prefers-color-scheme`. The switch is in the user menu, in the yellow panel on the login page, and at the top of the index.
- **`app.js`** renders the shared navbar and side menu from `<body data-tab data-side>`, and wires the behaviour Bulma leaves to the page: dropdowns, the navbar burger (side menu drawer), modals, notification close buttons and toasts. It also handles the mockup panel's RTL and annotation toggles. Bulma ships no JavaScript.

## What comes from Bulma

| Part of the design | Bulma component |
|---|---|
| Header with main tabs, search, account switcher and user menu | `navbar`, `navbar-item has-dropdown`, `navbar-burger` |
| Left menu | `menu`, `menu-label`, `menu-list` |
| Buttons, the All/Active filter, View by, rule Up/Down/Delete | `button`, `buttons has-addons` |
| Lists and stats tables | `table is-fullwidth is-hoverable`, `table-container` |
| Pager | `pagination` |
| Messages and toasts | `notification is-light` |
| Delete confirmation | `modal`, `modal-card` |
| Edit form | `card`, `field is-horizontal`, `field-label`, `control`, `help is-danger`, `input is-danger` |
| Section tabs | `tabs` |
| Breadcrumbs | `breadcrumb` |
| Page tools (Shortcuts, Actions), advertiser switcher | `dropdown` |
| Totals on the statistics page | `level` with `heading` / `title` |
| Share bars | `progress` |
| Inactive and rule group labels, day/hour pickers | `tag` |
| Annotations, campaign capping box | `message` |

## What is still custom

Bulma has no component for these, so they are in `app.css` or the page's own `<style>`:

- the app shell layout (sticky side menu next to the content, drawer below 1024px)
- the page header row (title, count tag and actions), sortable table headers and the bar under list cards
- the AND/OR pill between delivery rules, with the geometry tuned in the original mockup
- toggle chips (Bulma `tag` plus a hidden checkbox) and the checkbox grids for countries, languages and rule sets
- the on/off switches on the statistics page
- the metric tabs, SVG bar chart and tooltip on the history page
- the sticky Save Changes bar
- the mockup furniture: yellow panel and numbered notes

## Findings

See [FINDINGS.md](FINDINGS.md), which is also shown on `index.html`.
