// Bütün HTML sayfalarını, sitemap.xml ve robots.txt dosyasını public/ içine üretir.
// Bağımlılık yok: node scripts/build-site.mjs
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { out, render, site } from './site/layout.mjs';
import home from './site/home.mjs';
import * as apps from './site/apps.mjs';
import * as guides from './site/guides.mjs';

export const pages = [home, apps.windows, apps.android, apps.linux, guides.discord, guides.trouble, guides.alternatives, guides.dpi, guides.safe, guides.ping, apps.sharing];

const notFound = {
  route: '/404.html', noindex: true, title: 'Sayfa bulunamadı | DPI Bypass', description: 'Aradığınız sayfa taşınmış ya da hiç olmamış olabilir.', h1: 'Bu sayfa yok',
  main: `<main id="icerik" class="wrap lost"><h1>Bu sayfa yok</h1><p>Adres yanlış yazılmış ya da sayfa taşınmış olabilir. Aradığınız büyük olasılıkla bunlardan biri:</p>
<ul class="guides"><li><a href="/">DPI Bypass indir</a><p>Windows, Android ve Linux sürümleri.</p></li><li><a href="/discord/">Discord’a VPN’siz nasıl girilir?</a><p>Adım adım kurulum.</p></li><li><a href="/sorun-giderme/">Sorun giderme</a><p>Açılmayan siteler ve sık görülen hatalar.</p></li></ul></main>`
};

const assets = ['assets/css/style.css', 'assets/js/downloads.js', 'assets/js/app.js', 'assets/fonts/archivo-tr.woff2'];
const version = createHash('sha256').update(Buffer.concat(assets.map(file => readFileSync(path.join(out, file))))).digest('hex').slice(0, 10);

function write(file, text) {
  const target = path.join(out, file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, text);
}

for (const page of pages) write(path.join(page.route, 'index.html'), render(page, version));
write('404.html', render(notFound, version));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url><loc>${site}${page.route}</loc><lastmod>${page.updated}</lastmod></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *
Allow: /
Disallow: /indir/

Sitemap: ${site}/sitemap.xml
`);
console.log(`${pages.length} sayfa, 404, sitemap ve robots üretildi (varlık sürümü ${version}).`);
