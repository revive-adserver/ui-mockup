#!/usr/bin/env python3
"""
Line counts for the FINDINGS tables: how much code each set of mockups needs for the six pages.

Counts non-blank lines, and class names used in the pages, leaving out what only exists
because these are mockups:
  - HTML: the yellow state panel (.mock-panel), the annotation boxes (.notes-list),
    the numbered note badges (span.note) and comments;
  - CSS: each stylesheet's mockup-only section (and the Tailwind index's Markdown styles),
    one-line .note / .notes-list / .mock-panel rules in page styles, and comments;
  - JavaScript: the "Mock data", "Mockup states", "Pages" (page/state switcher) and
    "Mockup panel" sections, the delivery rules' plugin and sample tables, statements wired
    to the panel's #m… controls, and comments.
What remains is the markup, styling and behaviour a real page would need. Mock-only code is
found from the section comments the four sets share, so keep those headers when editing.

Usage: python3 count-lines.py          (run from this folder)
"""
import os
import re

PAGES = ['login', 'advertisers', 'advertiser-edit', 'delivery-rules', 'stats', 'history']
SETS = [  # (name, folder, shared CSS, shared JS, framework files shipped to the browser)
    ('Original', 'original', ['shared.css'], [], []),
    ('Bulma', 'bulma', ['app.css'], ['app.js'], ['vendor/bulma.min.css']),
    ('Tailwind + daisyUI', 'tailwind', ['src/app.css'], ['app.js'], []),
    ('Tabler', 'tabler', ['app.css'], ['app.js'], ['vendor/tabler.min.css', 'vendor/tabler.min.js']),
]


def nonblank(text):
    return sum(1 for line in text.splitlines() if line.strip())


def drop_element(html, cls, tag='div'):
    """Remove every <tag class="… cls …"> element, nested tags included."""
    opener = re.compile(rf'<{tag}\b[^>]*class="[^"]*\b{re.escape(cls)}\b[^"]*"[^>]*>')
    while (m := opener.search(html)):
        depth, i = 1, m.end()
        tags = re.compile(rf'<{tag}\b|</{tag}>')
        while depth:
            t = tags.search(html, i)
            depth += 1 if t.group(0) != f'</{tag}>' else -1
            i = t.end()
        html = html[:m.start()] + html[i:]
    return html


def strip_css(css):
    css = re.split(r'^\s*/\*[^\n]*(?:Mockup-only|Markdown rendered)', css, maxsplit=1, flags=re.M)[0]
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    return '\n'.join(l for l in css.splitlines()
                     if not re.match(r'\s*[^{]*\.(note|notes-list|mock-panel)\b[^{]*\{[^}]*\}\s*$', l))


JS_SECTION = re.compile(r'^/\* -+ ')
JS_MOCK_SECTION = re.compile(r'^/\* -+ (Mock data|Mockup states|Pages) ')
JS_MOCK_TO_END = re.compile(r'^/\* Mockup panel')
# Panel controls are #m…; the delete dialog's own #mTitle, #mList, #mIco, #mCancel, #mConfirm are not.
JS_MOCK_STATEMENT = re.compile(r"^(\$\('#m(?!Title|List|Ico|Cancel|Confirm)[A-Z]|\['#m[A-Z]|if \(new URLSearchParams)")


def strip_js(js):
    out, lines, i = [], js.splitlines(), 0
    while i < len(lines):
        line = lines[i]
        if JS_MOCK_TO_END.match(line):
            break
        if JS_MOCK_SECTION.match(line):
            i += 1
            while i < len(lines) and not JS_SECTION.match(lines[i]) and not JS_MOCK_TO_END.match(lines[i]):
                i += 1
            continue
        if line.startswith('/* ---------- Rule types'):  # plugin metadata and sample rules
            while i < len(lines) and not lines[i].startswith('let rules'):
                i += 1
            continue
        if JS_MOCK_STATEMENT.match(line):
            if line.rstrip().endswith('{'):
                while i < len(lines) and lines[i].rstrip() not in ('};', '}'):
                    i += 1
            i += 1
            continue
        out.append(line)
        i += 1
    js = re.sub(r'/\*.*?\*/', '', '\n'.join(out), flags=re.S)
    return '\n'.join(l for l in js.splitlines() if not l.strip().startswith('//'))


def count(folder, shared_css, shared_js):
    css = html = js = classes = 0
    for p in PAGES:
        src = open(os.path.join(folder, p + '.html'), encoding='utf-8').read()
        styles = re.findall(r'<style[^>]*>(.*?)</style>', src, re.S)
        scripts = [strip_js(s) for s in re.findall(r'<script>(.*?)</script>', src, re.S)]
        markup = re.sub(r'<style[^>]*>.*?</style>|<script>.*?</script>|<!--.*?-->', '', src, flags=re.S)
        markup = drop_element(drop_element(markup, 'mock-panel'), 'notes-list')
        markup = re.sub(r'<span class="note\b[^"]*"[^>]*>[^<]*</span>', '', markup)
        css += sum(nonblank(strip_css(s)) for s in styles)
        js += sum(nonblank(s) for s in scripts)
        html += nonblank(markup)
        classes += sum(len(c.split()) for c in re.findall(r'class="([^"]*)"', markup + '\n'.join(scripts)))
    for f in shared_css:
        css += nonblank(strip_css(open(os.path.join(folder, f), encoding='utf-8').read()))
    for f in shared_js:
        js += nonblank(strip_js(open(os.path.join(folder, f), encoding='utf-8').read()))
    return css, html, classes, js


if __name__ == '__main__':
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    print(f"{'':20} {'own CSS':>8} {'HTML':>6} {'classes':>8} {'JS':>6}")
    for name, folder, c, j, _ in SETS:
        print(f'{name:20} ' + ' '.join(f'{n:>{w},}' for n, w in zip(count(folder, c, j), (8, 6, 8, 6))))
