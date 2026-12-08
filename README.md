# UI modernisation mockups

Open `index.html` for the list, or any of `login.html`, `advertisers.html`, `advertiser-edit.html`, `delivery-rules.html`, `stats.html` and `history.html` in a browser; they're self-contained. In the login mockup, `admin` / `admin` takes you to the advertisers page, and any other credentials show the error state. The yellow panel at the bottom right is not part of the design. Use it to switch between states (errors, empty list, 243 advertisers with a pager, the `$canDelete` permission, the entity-ID preference, RTL). Its "Show annotations" option shows numbered notes that map each part of the design to the template variable, language string or PHP file it comes from.

## Statistics mockup (`stats.html`)

This is the Manager's default Statistics page, "Advertisers & Campaigns" (`stats.php`, rendered by `Delivery/themes/breakdown_by_entity.html`). It keeps:

- the same period presets and parameters (`OA_Admin_DaySpan`)
- the default columns: Impressions, Clicks, CTR, Revenue and eCPM, driven by the `ui_column_*` preferences
- the Advertiser → Campaign → Banner tree, with per-row and all-rows expand/collapse
- Hide inactive, with the count of hidden items
- "Hide parent advertisers" (`startlevel`)
- column sorting
- the Total row
- the timezone notice
- Excel export

What changes is presentation only:

- The existing Total row is also shown as summary tiles above the table.
- Choosing a preset applies it immediately; editing a date shows an Apply button.
- **Proposal:** a small bar under each Impressions value shows that row's share of its parent's impressions (or of the total, for top-level rows). It's on by default and can be switched off in the mockup panel.

There's no time-series chart, because this screen has no per-day data; the chart is on the history page (`history.html`).

## History mockup (`history.html`)

This is an advertiser's statistics history (`stats.php?entity=advertiser&breakdown=history`, rendered by `breakdown_by_date.html`). Clicking an advertiser name in `stats.html` opens it.

It keeps:

- the entity header and the existing advertiser switcher
- the three tabs for this page's sibling menu entries
- the period presets
- the five "View by" options: Day, Week, Month, Day of week and Hour
- the same columns
- the Total and Average rows
- the link from each day to its hourly breakdown
- the existing pager rules

What changes is presentation:

- **"View by" moves up.** It sits next to the period selector, because it changes the whole page.
- **New chart.** It plots the same rows as the table, one metric at a time, on a single axis.
  - The metric tabs above the chart double as the Total row.
  - The dashed line is the existing Average row.
  - Hovering a bar shows every column for that period and highlights the matching table row.
  - Clicking a day opens its hourly breakdown, just like the date link in the table.

## Delivery rules mockup (`delivery-rules.html`)

This is a banner's Delivery Options tab (`banner-acl.php`) and the rule set editor (`channel-acl.php`), both built on `MAX_displayAcls()`. The panel switches between the banner page, a website rule set and a global rule set (under Preferences).

It keeps:

- the "Add delivery rule" select (`type`, accesskey N, `action[new]`), offering only what each plugin's `isAllowed($page)` allows: no Time rules and no "Site - Delivery Rule Set" in rule sets, Geo rules only with geotargeting
- per rule: the AND/OR select (`acl[n][logical]`, none on the first rule), the comparison select, the plugin's value field, and Up / Down / Delete (`action[up|down|del][n]`)
- "Remove all delivery rules" (`action[clear]`)
- the four existing messages: unsaved changes, cached rules disagree, database error and truncation, and the input errors from `OX_AclCheckInputsFields()`
- delivery capping per visitor on the banner page (`cap`, `session_capping`, `time[...]`, "-" for none), only when cookies are enabled, plus the campaign's capping when it has any

What changes is presentation:

- **One card per rule** instead of zebra table rows, with the AND/OR select as a pill on a dashed line between two rules, where it applies.
- **Value fields:** day and hour chips with Weekdays / Weekend / All / Clear shortcuts, checkbox grids with a selected count for countries, languages and rule sets, and name/value fields for Site - Variable.
- **Grouped rule types:** the select groups the existing "Group - Name" labels with `<optgroup>`.
- **Campaign capping** becomes a read-only side box instead of a second column.
- **Save Changes** uses the sticky action bar of the edit forms, with an "Unsaved changes" marker.

Two parts need more than a new template: plugins render their own HTML today, so they would need Twig versions (others keep their HTML inside the card), and showing an error on the rule itself needs `OX_AclCheckInputsFields()` to return errors per rule instead of a flat list. The mockup changes rules in place; the real page can keep posting back for each action.

## Ground rule: nothing invented

Each element on screen comes from something Revive has today:

| Screen | Source |
|---|---|
| Login | `lib/templates/admin/login.html`, `password-recovery.php`, custom branding in `layout/branding.html`, `strUsernameOrPasswordWrong` / `strEnterBoth` / `strSessionIDNotMatch` |
| Header and navigation | `layout/main.html`, `navigation.html`, `sidebar.html`, and the Manager menu in `lib/OA/Admin/Menu/config.php` |
| Advertisers list | `advertiser-index.php`, `advertiser-index-list.html`: Name, `[ID]`, Updated, Add new campaign, Campaigns, the All/Active filter, bulk delete, a 100-row pager, and the notification-queue messages |

All visible text is the real English language strings. The only new pieces are changes to how things are presented:

- **"Inactive" tag on rows.** It reuses the `getActiveAdvertiserIds()` result the controller already fetches for the filter.
- **"N inactive advertiser(s) hidden" counter.** It uses `$aCount.advertisers_hidden`. Today it only shows when the list is empty; the mockup shows it whenever rows are hidden.
- **In-page delete dialog.** It replaces `confirm()` and still honours the *warningBeforeDelete* preference. The sentence about campaigns, banners and trackers also being deleted is new text, and it still needs checking against how the delete cascade actually behaves.
- **Login helpers.** These are a show-password toggle, a Caps Lock hint and a busy state on the button. The form contract doesn't change: same field names and the same `oa_cookiecheck`.

Earlier mockups made by another AI, since removed, added things Revive doesn't have: email login, "Remember me", a marketing panel, and spend/CTR/conversion cards on the advertisers page. These mockups leave all of that out.

## Design principles

1. **Self-hosted first.** No web fonts and no CDNs, because many installs run on intranets. The UI uses the system font stack and inline SVG icons.
2. **Same URLs, parameters and form fields.** Each screen can be re-skinned in its Smarty template without touching the PHP, so the work can ship screen by screen.
3. **One primary action per page.** Here that's "Add new advertiser". Row actions stay secondary.
4. **Dense but readable.** Rows are 48px high, numbers use tabular figures, and the table header stays in place while you scroll lists of 100 rows.
5. **Accessible and RTL-safe by default.** The mockups use logical CSS properties, `<bdi>` for user-supplied names, `aria-sort`, `role="alert"`, visible focus rings and keyboard support (`/` focuses search, `Esc` closes menus and dialogs).
6. **Responsive.** Below 900px the sidebar becomes a drawer, the main tabs move into it, and row actions shrink to icons.
7. **Tokens in one file.** `shared.css` holds the colours, spacing, radii and components. It's the seed of a design system for the remaining screens. The colours are taken from the existing logo: navy wordmark and green leaf.

## Possible later improvements (not in the mockups)

- Filter the current list by name on the client side. The current search opens a separate `admin-search.php` popup.
- Show a "last used / recently viewed" list on the inventory pages. The account switcher already has the data for this.
- Add a dark mode, which would need a light version of the logo.
- Add a campaign count per advertiser. This would need a new query.

## Plan for applying this to the real UI

1. Pull `shared.css` out into a token stylesheet and load it next to the existing CSS (scoped under a body class) so old and new screens can live side by side.
2. Rebuild `layout/main.html`, `navigation.html` and `sidebar.html` first. Every page uses them, so this gives the most visible change for the least risk.
3. Rebuild the shared list-table pattern (`tableWrapper`, `ox_column_*`, the pager) once, then roll it out to the `*-index-list.html` templates: advertisers, campaigns, banners, websites, zones and so on.
4. Do forms (`form/*`, the `*-edit.html` templates) as a separate phase.
5. Check the RTL languages and the custom-branding colours (`$headerBackgroundColor` and the other two) on each phase.
