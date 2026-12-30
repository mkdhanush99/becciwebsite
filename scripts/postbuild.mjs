// After the build: point every internal page link at its final URL (with the trailing slash),
// so neither visitors nor crawlers take a 301 hop, then write one plain sitemap.xml listing every page.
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
