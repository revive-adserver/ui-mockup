# Findings: Bulma

How the Bulma version compares with the original set. How it is built is in [README.md](README.md).

## Is the code simpler?

Only a little. Non-blank lines across the six pages (mock data, the yellow mockup panel, the notes and comments left out; see [`count-lines.py`](../count-lines.py)):

| | Original | Bulma |
|---|---|---|
| Our own CSS (shared file + page styles) | 597 | 370 (−38%) |
| Page HTML | 886 | 579 |
| JavaScript (pages + shared file) | 806 | 909 |
| Third-party CSS | none | Bulma, 678 KB (66 KB gzipped) |

- **CSS:** buttons, inputs, selects, tables, tabs, notifications, the modal, pagination, dropdowns, the menu and the navbar come ready-made; they were most of the original `shared.css`. The edit form's CSS went from 55 lines to 21, thanks to Bulma's horizontal form.
- **HTML:** smaller mainly because the navbar and side menu are drawn by `app.js` instead of being repeated on every page. Element by element, Bulma markup is more verbose: one form field is `field is-horizontal` › `field-label` › `field-body` › `field` › `control` › `input`.
- **JavaScript:** no savings. Bulma ships CSS only, so dropdowns, the modal, the mobile menu and notification close buttons still need wiring.
- **Custom either way:** the AND/OR rule pills, the day and hour pickers, the stats tree, the chart and its tooltip, the switches and the sticky save bar.

What Bulma adds is a documented, well-known set of class names that contributors and plugin authors could use to build new screens consistently.

## Trade-offs

- **Size.** `bulma.min.css` is 678 KB, 66 KB gzipped, against about 9 KB for the shared CSS of the original set. A Sass build of only the components listed above would cut that a lot, but it needs a build step, which the original set avoids.
- **RTL.** Bulma 1.0 mostly uses logical properties, so switching direction works. A few spots still needed patches in `app.css`: the navbar dropdown arrow, the `select` arrow, the nested menu border and the breadcrumb separator.
- **Density.** Bulma's defaults are roomy at 16px; toolbars use `is-small` controls. The Revive theme brings it down to 14px. An earlier attempt looked off because Bulma's text-on-colour and on-page shades (`--bulma-*-invert-l`, `--bulma-*-on-scheme-l`) are tuned for its own colours; setting those as well, for both light and dark, fixed it.
- **QuickForm.** The horizontal form maps well onto a QuickForm renderer: one `field is-horizontal` per element, one `card` per header. Client-side errors need jquery.validate set to `errorElement: 'p'` and `errorClass: 'help is-danger'`, with a `highlight` callback that adds `is-danger` to the input.
- **Dark theme.** Mostly free: every Bulma component switches. The custom CSS had to use Bulma's theme-aware shades (`--bulma-*-soft` / `-bold`, `--bulma-scheme-main`) instead of fixed ones (`-95`, `-dark`), and three things needed care. Bulma's `is-light` notifications and tags and `is-white` buttons stay light in dark mode (overridden in `app.css`), and the logo's dark blue and grey wordmark (on a transparent background) is brightened with `filter: brightness(2)` to read on dark backgrounds.
- **Customisation.** Theming through CSS variables would also suit Revive's custom-branding colours: they could be written into the same variables at runtime.
