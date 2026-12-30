// One plain sitemap for Search Console: dist/sitemap.xml lists every page directly (a copy of the
// @astrojs/sitemap output, which is split into sitemap-index.xml and sitemap-0.xml).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const parts = readdirSync('dist').filter((f) => /^sitemap-\d+\.xml$/.test(f));
const urls = parts.flatMap((f) => readFileSync(`dist/${f}`, 'utf8').match(/<url>.*?<\/url>/gs) ?? []);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
console.log(`[sitemap] ${urls.length} pages -> dist/sitemap.xml`);
