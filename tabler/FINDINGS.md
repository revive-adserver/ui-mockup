# Findings: Tabler

How the Tabler version compares with the original, Bulma and Tailwind + daisyUI sets. How it is built is in [README.md](README.md).

## Is the code simpler?

The least custom CSS of the four, with markup between Bulma's and Tailwind's. Non-blank lines across the six pages (mock data, the yellow mockup panel, the notes and comments left out; see [`count-lines.py`](../count-lines.py)):

| | Original | Bulma | Tailwind + daisyUI | Tabler |
|---|---|---|---|---|
| Our own CSS (shared file + page styles) | 597 | 370 | 85 | 53 (−91%) |
| Page HTML | 886 | 579 | 525 | 615 |
| Class names used in the pages | 619 | 864 | 1,685 | 1,175 |
| JavaScript (pages + shared file) | 806 | 909 | 914 | 913 |
| CSS shipped to the browser | 17 KB (4 KB gzipped) | 688 KB (69 KB gzipped) | 137 KB (22 KB gzipped), built | 765 KB (98 KB gzipped) |
| JavaScript shipped by the framework | none | none | none | 209 KB (61 KB gzipped) |

- **CSS:** Tabler has a component for almost every piece of these screens, including several the other frameworks lacked: toggle pills for the day and hour pickers (`form-selectgroup`), empty states, sortable table headers, the key/value grid for campaign capping, switches and the danger confirmation modal. What is left is the AND/OR pill, the chart, the stats tree's twisty and the sticky save bar.
- **HTML:** more lines than the other two frameworks, because Bootstrap's structure is deep (`page` › `page-wrapper` › `page-header` › `container-xl` › `row` › `col`) and the horizontal form is a grid row per field. Class lists stay short and named, unlike Tailwind's utilities.
- **JavaScript:** about the same total, again because most of it is mock data and page logic. The framework part is the smallest of all: Bootstrap's plugins handle dropdowns (including outside clicks and Escape), the modal (focus trap included), the mobile menu and toasts from `data-bs-*` attributes, so `app.js` only draws the shell and the toasts' content.
- **Custom either way:** the AND/OR rule pills, the stats tree, the chart and its tooltip, and the sticky save bar.

## Trade-offs

- **Size.** The heaviest set: Tabler's CSS is all of Bootstrap plus Tabler's own components, 98 KB gzipped, and the JavaScript adds 61 KB gzipped (it includes plugins these screens don't use: date picker, dropzone, sortable, input masks…). Trimming means Tabler's Sass and JS sources with a build step, which the vendored files avoid.
- **It's a look, not just a toolkit.** Tabler is an opinionated admin theme: these pages look like Tabler's demo dashboard. That is fast to reach and consistent, and Revive's colours (section 0 of `app.css`, seven lines) make it look less like a stock Tabler panel, though the layout still reads as Tabler.
- **Bootstrap familiarity.** Bootstrap's class names (`btn`, `form-control`, `row`/`col`, `dropdown`, `modal`) are the most widely known of the frameworks compared, which helps contributors and plugin authors. Bootstrap 5 needs no jQuery; the jQuery Revive already loads for its own scripts can stay alongside.
- **RTL** needs a second stylesheet (`tabler.rtl.min.css`), chosen by the layout from the text direction. Once switched, nothing needed patching.
- **Dark theme.** Bootstrap 5.3 colour modes switch every component, and the `-lt` colours (badges, the annotation card, the capping box) adapt too. The logo uses Tabler's own `navbar-brand-autodark`, which shows it plain white in dark mode now that the image has a transparent background.
- **QuickForm.** The horizontal form maps directly: one `row` with `col-form-label` per element, one `card` per header, `required` on labels. Client-side errors need jquery.validate set to `errorElement: 'div'`, `errorClass: 'invalid-feedback'`, with a `highlight` callback that adds `is-invalid` to the input — the standard Bootstrap setup, widely documented.
- **Plugins.** Plugin HTML written for Bootstrap (a common skill) would fit without extra work; Tabler's form plugins (date picker, select boxes) are already in the bundle if Revive wants them later.
- **Customisation.** Like Bulma and daisyUI, theming is through CSS variables (`--tblr-primary` …) and Tabler's ready-made theme attributes (primary colour, base grey, radius, font), so Revive's custom-branding colours could be applied at runtime.
