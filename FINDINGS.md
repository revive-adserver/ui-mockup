# Findings

What the mockups stick to and why. Background on each screen is in [README.md](README.md).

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
