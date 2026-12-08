/*
 * Renders a README.md into the page, so the index can show it without a CDN or a build step.
 * Usage: <div data-readme="README.md"></div><script src="readme.js"></script>
 *
 * Covers the Markdown the mockup READMEs use: headings, paragraphs, nested bullet and
 * numbered lists, tables, inline code, bold, italic and links. Headings are shifted down
 * one level so the page keeps a single <h1>.
 * fetch() needs the folder to be served over HTTP; opened as a file, a link is shown instead.
 */
(() => {
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function inline(text) {
    const codes = [];
    let s = text.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
    s = esc(s)
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*\w])\*([^*\s][^*]*)\*(?!\w)/g, '$1<em>$2</em>');
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i])}</code>`);
  }

  function render(md) {
    const lines = md.replace(/\r/g, '').split('\n');
    let html = '', para = [], i = 0;
    const flush = () => { if (para.length) { html += `<p>${inline(para.join(' '))}</p>`; para = []; } };
    const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());

    while (i < lines.length) {
      const line = lines[i];
      let m;
      if (!line.trim()) { flush(); i++; continue; }

      if ((m = line.match(/^(#{1,6})\s+(.*)$/))) {
        flush();
        const lvl = Math.min(6, m[1].length + 1);
        const id = m[2].toLowerCase().replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');
        html += `<h${lvl} id="${id}">${inline(m[2])}</h${lvl}>`;
        i++; continue;
      }

      if (/^\s*\|/.test(line)) {
        flush();
        const rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
        const head = cells(rows[0]), body = rows.slice(/^[\s|:-]+$/.test(rows[1] || '') ? 2 : 1).map(cells);
        html += `<div class="table-container"><table class="table"><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead>` +
          `<tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        continue;
      }

      if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
        flush();
        // Collect the list block: item lines plus indented continuation lines.
        const items = [];
        while (i < lines.length) {
          const l = lines[i];
          const it = l.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
          if (it) items.push({ indent: it[1].length, ordered: /\d/.test(it[2]), text: it[3] });
          else if (l.trim() && /^\s+/.test(l) && items.length) items[items.length - 1].text += ' ' + l.trim();
          else break;
          i++;
        }
        const build = (start, indent) => {
          const tag = items[start].ordered ? 'ol' : 'ul';
          let out = `<${tag}>`, k = start;
          while (k < items.length && items[k].indent >= indent) {
            if (items[k].indent > indent) { const [sub, next] = build(k, items[k].indent); out = out.replace(/<\/li>$/, sub + '</li>'); k = next; continue; }
            out += `<li>${inline(items[k].text)}</li>`; k++;
          }
          return [out + `</${tag}>`, k];
        };
        html += build(0, items[0].indent)[0];
        continue;
      }

      para.push(line.trim()); i++;
    }
    flush();
    return html;
  }

  document.querySelectorAll('[data-readme]').forEach(async el => {
    const src = el.dataset.readme;
    try {
      const res = await fetch(src);
      if (!res.ok) throw new Error(res.status);
      el.innerHTML = render(await res.text());
    } catch {
      el.innerHTML = `<p>Open <a href="${esc(src)}">${esc(src)}</a> to read it (the inline copy needs the folder to be served over HTTP).</p>`;
    }
  });
})();
