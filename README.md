# Revive Adserver UI modernisation mockups

Clickable mockups of six admin screens: login, advertisers list, advertiser edit form, delivery rules, statistics and statistics history. They're built only from what Revive Adserver has today, then rebuilt with three CSS frameworks to see which one suits the new Twig screens best. All four sets have the same content, the same states and the same numbered annotations, so they can be compared page by page.

On every page, the yellow panel at the bottom right is not part of the design: it switches states (errors, empty lists, long lists with a pager, permissions, RTL), shows the annotations and links to the same page in the other sets. In the login mockup, `admin` / `admin` signs in.

## The four sets

| Set | Approach | Build step | Shipped to the browser |
|---|---|---|---|
| [Original](original/index.html) | Hand-written CSS (`shared.css`) and a little JavaScript, no framework | none | 17 KB CSS (4 KB gzipped) |
| [Bulma](bulma/index.html) 1.0 | CSS-only framework with named classes; dropdowns, the modal and the mobile menu are wired by our own script | none | 688 KB CSS (69 KB gzipped) |
| [Tailwind + daisyUI](tailwind/index.html) 4 + 5 | Utility classes in the markup plus daisyUI components; native `<dialog>` and `<details>` for the interactive parts | Tailwind standalone CLI, built CSS committed | 137 KB CSS (22 KB gzipped) |
| [Tabler](tabler/index.html) 1.8 | Admin kit on Bootstrap 5.3: components plus Bootstrap's JavaScript plugins | none | 765 KB CSS + 209 KB JS (98 + 61 KB gzipped) |

The three framework sets use the original set's Revive colours through each framework's theme variables, and each has a light, dark and system theme switch. All four have an RTL toggle.

## How much code each needs

Non-blank lines across the six pages, leaving out mock data, the yellow panel, the annotations and comments ([`count-lines.py`](count-lines.py) produces these):

| | Original | Bulma | Tailwind + daisyUI | Tabler |
|---|---|---|---|---|
| Our own CSS | 597 | 370 | 85 | 53 |
| Page HTML | 886 | 579 | 525 | 615 |
| Class names used in the pages | 619 | 864 | 1,685 | 1,175 |
| JavaScript | 806 | 909 | 914 | 913 |

- **CSS** is where the frameworks pay off: buttons, forms, tables, tabs, alerts, modals, dropdowns, pagination and menus come ready-made. Tailwind and Tabler leave less than a sixth of the original's CSS.
- **HTML** is shorter in the framework sets mainly because the header and side menu are drawn by a shared script instead of being repeated on each page. Tailwind's lines are the longest: its class count is roughly double Bulma's.
- **JavaScript** barely changes, because most of it is page logic (rules, statistics tree, chart). What the framework saves is small: Tabler's plugins and Tailwind's native elements need the least wiring, Bulma the most.
- **Custom in every set:** the AND/OR pills between delivery rules, the statistics tree, the history chart and its tooltip, and the sticky Save Changes bar.

## In short

- **Original:** the smallest download and no dependency, but every component is ours to build, document and keep consistent.
- **Bulma:** a readable, well-known set of class names and no JavaScript, so dropdowns, modals and the mobile menu stay our job. The CSS is large unless trimmed with a Sass build, and a few RTL spots needed patches. [Findings](bulma/FINDINGS.md)
- **Tailwind + daisyUI:** the least CSS and the smallest framework download, and RTL needed no patches. The cost is a build step that must scan every template (plugins included) for class names, and long class lists that call for Twig macros. [Findings](tailwind/FINDINGS.md)
- **Tabler:** the most complete component set (toggle pills, empty states, sortable headers, switches) and Bootstrap's widely known class names, which would help plugin authors. It is the heaviest download, and the pages still look recognisably like Tabler. [Findings](tabler/FINDINGS.md)

In the product, the framework would only be loaded by screens already ported to Twig; the Smarty screens are to be ported and then removed.

What the mockups keep from today's Revive, and why, is in the original set's [README](original/README.md) and [findings](original/FINDINGS.md).

## Running them

Each page can be opened directly in a browser. The index pages render Markdown with `readme.js`, which needs HTTP: run `python3 -m http.server` in this folder and open `http://localhost:8000/`.

| Folder | Contents |
|---|---|
| `original/` | The original set and its `shared.css` |
| `bulma/`, `tailwind/`, `tabler/` | One set per framework, with the framework files vendored in `vendor/`, a README on how it is built and a FINDINGS page |
| `readme.js` | The small Markdown renderer the index pages use |
| `count-lines.py` | Produces the line counts above |
