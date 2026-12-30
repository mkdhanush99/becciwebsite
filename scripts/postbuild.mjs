// After the build: point every internal page link at its final URL (with the trailing slash),
// so neither visitors nor crawlers take a 301 hop, then write one plain sitemap.xml listing every page,
// a Markdown copy of every page (index.md beside index.html) and llms.txt, for AI agents.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
// href="/path", "/path#x" or "/path?q" whose last segment has no file extension, and no slash yet.
const link = /href="(\/(?:[^"#?/.]+\/)*[^"#?/.]+)([?#][^"]*)?"/g;
let changed = 0;
for (const file of walk('dist').filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  const out = html.replace(link, (_, path, rest = '') => (changed++, `href="${path}/${rest}"`));
  if (out !== html) writeFileSync(file, out);
}
console.log(`[links] ${changed} internal links now end in a slash`);

const parts = readdirSync('dist').filter((f) => /^sitemap-\d+\.xml$/.test(f));
const urls = parts.flatMap((f) => readFileSync(`dist/${f}`, 'utf8').match(/<url>.*?<\/url>/gs) ?? []);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
console.log(`[sitemap] ${urls.length} pages -> dist/sitemap.xml`);

// ---- Markdown copy of each page: the <main> content only, for agents that ask for text/markdown.
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', mdash: '—', ndash: '–', hellip: '…', middot: '·', rarr: '→', times: '×', copy: '©' };
const decode = (t) => t.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);
const abs = (h) => (h.startsWith('/') ? `https://becci.in${h}` : h);
const toMd = (html) => decode(html
  .replace(/<(script|style|svg|noscript|template|video|canvas|dialog|button|form)\b[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<[^>]*\baria-hidden="true"[^>]*>[\s\S]*?<\/(span|ul|div|p)>/gi, ' ')
  .replace(/<img\b[^>]*>/gi, ' ')
  .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, t) => `\n\n${'#'.repeat(+n)} ${t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}\n\n`)
  .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, h, t) => { const x = t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); return x ? `[${x}](${abs(h)})` : ''; })
  .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, '**$2**')
  .replace(/<li\b[^>]*>/gi, '\n- ')
  .replace(/<dt\b[^>]*>/gi, '\n**').replace(/<\/dt>/gi, '**: ')
  .replace(/<br\s*\/?>/gi, '\n')
  .replace(/<\/(p|ul|ol|dl|div|section|blockquote|table|tr)>/gi, '\n\n')
  .replace(/<\/(td|th)>/gi, ' | ')
  .replace(/<[^>]+>/g, ' '))
  .replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/\*\*\s*\*\*/g, '').replace(/^-[ \t]*$/gm, '').replace(/\n{3,}/g, '\n\n').trim();

const pages = [];
for (const file of walk('dist').filter((f) => f.endsWith('index.html') && !f.startsWith(join('dist', 'api')))) {
  const html = readFileSync(file, 'utf8');
  const main = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/i)?.[1];
  if (!main) continue;
  const url = 'https://becci.in/' + file.slice(5).replace(/\\/g, '/').replace(/index\.html$/, '');
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '');
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? '');
  writeFileSync(file.replace(/index\.html$/, 'index.md'), `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(desc)}\nurl: ${url}\n---\n\n${toMd(main)}\n`);
  pages.push({ url, title: title.replace(/ · BECCI$/, ''), desc });
}
console.log(`[markdown] ${pages.length} pages -> index.md`);

// ---- llms.txt: what BECCI is and where its main pages are, grouped like the site menu.
const menuSrc = readFileSync('src/data/menu.ts', 'utf8');
const inSitemap = new Set(urls.map((u) => u.match(/<loc>([^<]+)<\/loc>/)[1]));
const byUrl = new Map(pages.map((p) => [p.url, p]));
const groups = menuSrc.slice(menuSrc.indexOf('export const menu')).split(/\n  \{ label: /).slice(1).map((tab) => {
  const label = tab.match(/^'([^']+)'/)[1];
  const hrefs = [tab.match(/href: '([^']+)'/)[1], ...[...tab.matchAll(/l\('(?:[^'\\]|\\.)*', '([^']+)'\)/g)].map((m) => m[1])];
  const seen = new Set();
  const items = hrefs.map((h) => `https://becci.in${h.split(/[?#]/)[0].replace(/\/?$/, '/')}`).filter((u) => inSitemap.has(u) && !seen.has(u) && seen.add(u)).map((u) => byUrl.get(u)).filter(Boolean);
  return { label, items };
});
const line = (p) => `- [${p.title}](${p.url}index.md): ${p.desc}`;
const llms = `# BECCI — Bahujan Entrepreneurs Chamber for Commerce & Industry

> BECCI is a Section 8 company and business chamber for OBC and Bahujan entrepreneurs in India, based in Hyderabad, Telangana. The site explains government schemes, tenders, jobs and scholarships in plain language with links to each official source, and describes BECCI membership, Biz Connect networking, the member marketplace and business services.

Every page is also available as Markdown: add \`index.md\` to its address, or send \`Accept: text/markdown\`. Scheme and opportunity facts are checked against the official source named on each page; apply only on that official site.

Contact: ${'grievance@becci.in'} · Office: Begumpet, Hyderabad, Telangana, India · Member portal: https://member.becci.in/

${groups.filter((g) => g.items.length).map((g) => `## ${g.label}\n\n${g.items.map(line).join('\n')}`).join('\n\n')}

## Optional

- [Full sitemap](https://becci.in/sitemap.xml): every public page
- [How we check opportunities](https://becci.in/opportunities/about-data/index.md): sources and re-check schedule
- [Privacy Policy](https://becci.in/privacy-policy/index.md)
- [Terms and Conditions](https://becci.in/terms/index.md)
`;
writeFileSync('dist/llms.txt', llms);
console.log(`[llms] ${groups.reduce((n, g) => n + g.items.length, 0)} links -> dist/llms.txt`);
