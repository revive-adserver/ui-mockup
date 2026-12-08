# Findings: Tailwind + daisyUI

How the Tailwind + daisyUI version compares with the original and Bulma sets. How it is built is in [README.md](README.md).

## Is the code simpler?

The CSS almost disappears; the styling moves into the markup. Non-blank lines across the six pages (mock data, the yellow mockup panel, the notes and comments left out; see [`count-lines.py`](../count-lines.py)):

| | Original | Bulma | Tailwind + daisyUI |
|---|---|---|---|
| Our own CSS (shared file + page styles) | 597 | 370 | 85 (−86%) |
| Page HTML | 886 | 579 | 525 |
| Class names used in the pages | 619 | 864 | 1,685 |
| JavaScript (pages + shared file) | 806 | 909 | 914 |
| CSS shipped to the browser | 17 KB (4 KB gzipped) | 688 KB with `app.css` (69 KB gzipped) | 137 KB (22 KB gzipped), built |

- **CSS:** nearly everything is either a daisyUI component or a Tailwind utility in the markup. What is left in `src/app.css` is the list in the README: the AND/OR pill, chips, the chart colours, sortable headers, and the mockup furniture.
- **HTML:** about as many lines as Bulma, but the lines are longer: the class count is almost double Bulma's. A form row is `grid md:grid-cols-[220px_minmax(0,1fr)] gap-x-6 gap-y-4` instead of a named class. In the real product most of that would sit once in a Twig macro or include (form row, card, page header), not on every page.
- **JavaScript:** no savings in total, because most of the scripts are mockup data and page logic (rules, stats, chart). The framework part is smaller than Bulma's: the modal is a `<dialog>`, dropdowns are `<details>` and the mobile menu is a checkbox, so opening, closing, Escape and focus come from the browser. `app.js` only closes other dropdowns on an outside click and adds toasts.
- **Custom either way:** the AND/OR rule pills, the day and hour chips, the stats tree, the chart and its tooltip, and the sticky save bar (here pure utilities).

## Trade-offs

- **Build step.** The only set that needs one. It is a single binary (the Tailwind standalone CLI, about 100 MB, no Node.js) plus the vendored daisyUI files, and the built `app.css` can be committed so that neither contributors nor packaging need the tool. Anything that edits classes in templates must rebuild, or a new class has no CSS.
- **Class scanning.** Tailwind only emits classes it finds written out in the sources: templates, JavaScript and, for Revive, plugin templates too. Class names built by string concatenation are silently missing. Third-party plugins that want new utilities would need to be in the scan, or stick to daisyUI component classes, which are part of the build anyway when the core uses them.
- **Size.** The built CSS is 137 KB, 22 KB gzipped, and only contains what the pages use: a third of Bulma gzipped, but five times the original. It grows with every new class used across all screens.
- **Readability.** Long class lists are the common complaint, and they show here. daisyUI keeps components short (`btn btn-sm btn-primary`); layout is where lists get long. Twig macros for the repeated pieces would keep templates readable.
- **Native interactive elements.** `<dialog>`, `<details>` and the drawer checkbox give keyboard and focus behaviour for free and work before any script loads. A `<details>` dropdown doesn't close on an outside click by itself, hence the few lines in `app.js`.
- **RTL.** daisyUI and Tailwind use logical properties (`ms-`, `ps-`, `start`, `end`); the RTL toggle needed no patches, unlike Bulma.
- **Dark theme.** Free for every daisyUI component; custom CSS uses the theme variables (`--color-base-*`, `--color-primary`) with `color-mix()` for tints, so it follows too. Borders based on `--color-base-300` were too faint in dark mode for chips and the rule connector, so those mix from `--color-base-content` instead. The logo is brightened with `filter: brightness(2)` in dark mode, as in the other sets.
- **Preflight.** Tailwind's reset removes heading, list and button styles. Fine for Twig-only screens (the plan), but rendered Markdown and any untouched plugin HTML need explicit styles; the index page has a small `.md` block for that.
- **QuickForm.** The renderer would emit `input`, `select`, `textarea` and `checkbox` classes and a grid row per element, one card per header. Client-side errors need jquery.validate set to `errorElement: 'p'`, `errorClass: 'label text-error'`, with a `highlight` callback that adds `input-error`.
- **Customisation.** The Revive theme is one `@plugin "daisyui/theme"` block of CSS variables per mode, about 25 lines in all, and since they are plain variables, custom-branding colours could also be set at runtime without a rebuild.
