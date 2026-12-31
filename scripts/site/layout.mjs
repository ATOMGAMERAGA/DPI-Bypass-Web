// Ortak şablon: <head>, üst menü, alt bilgi, indirme düğmeleri ve rehber düzeni.
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const out = path.join(root, 'public');
export const site = 'https://dpi.atomland.xyz';
export const repo = {
  windows: 'https://github.com/ATOMGAMERAGA/DPI-Bypass-Windows',
  android: 'https://github.com/ATOMGAMERAGA/DPI-Bypass-Android',
  linux: 'https://github.com/ATOMGAMERAGA/DPI-Bypass-Linux'
};
export const latest = id => `${repo[id]}/releases/latest`;
export const linuxInstall = 'curl -fsSL https://raw.githubusercontent.com/ATOMGAMERAGA/DPI-Bypass-Linux/main/install.sh | sudo bash';
export const linuxRemove = 'curl -fsSL https://raw.githubusercontent.com/ATOMGAMERAGA/DPI-Bypass-Linux/main/install.sh | sudo bash -s -- --uninstall';
export const windowsInstall = 'irm https://raw.githubusercontent.com/ATOMGAMERAGA/DPI-Bypass-Windows/main/scripts/install.ps1 | iex';

// Google, FAQPage zengin sonuçlarını kaldırdı; bu yüzden soru-cevap işaretlemesi bilerek yok.
const maker = { '@type': 'Person', '@id': `${site}/#yapimci`, name: 'Atom Gamer Arda A.G.A', url: 'https://github.com/ATOMGAMERAGA' };
const project = { '@type': 'Organization', '@id': `${site}/#proje`, name: 'DPI Bypass', url: `${site}/`, logo: `${site}/assets/img/logo-512.png`, founder: maker, sameAs: Object.values(repo) };

const icons = {
  windows: '<path d="M3 4.5 11 3.4v8.1H3zM12.5 3.2 21 2v9.5h-8.500zM3 13h8v8.100L3 20zM12.500 13H21v9l-8.500-1.200z" fill="currentColor" stroke="none"/>',
  android: '<path d="M3.500 17a8.500 8.500 0 0 1 17 0zM7 9.500 5.200 6.400M17 9.500l1.800-3.100"/><path d="M8.600 13.600h.01M15.400 13.600h.01" stroke-width="2.600"/>',
  linux: '<rect x="2.500" y="4" width="19" height="16" rx="2.500"/><path d="m6.500 9 3.200 3-3.200 3M12 15.500h5"/>',
  download: '<path d="M12 4v11m-4.500-4.500L12 15l4.500-4.500M5 20h14"/>',
  theme: '<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500a8.500 8.500 0 0 1 0 17z" fill="currentColor" stroke="none"/>',
  out: '<path d="M8 16 17 7M9.500 7H17v7.500"/>'
};
export const icon = name => `<svg class="icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
export const ext = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;
export const code = (text, label = 'Komutu kopyala') => `<div class="code"><pre tabindex="0"><code>${text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code></pre><button type="button" class="copy" data-copy hidden>${label}</button></div>`;

export const platforms = {
  windows: { id: 'windows', name: 'Windows', file: 'EXE', need: '10 ve 11, 64 bit' },
  android: { id: 'android', name: 'Android', file: 'APK', need: '8.0 ve üzeri' },
  linux: { id: 'linux', name: 'Linux', file: 'Komut', need: 'systemd, Python 3.8+' }
};

const nav = [
  ['/windows/', 'Windows'], ['/android/', 'Android'], ['/linux/', 'Linux'],
  ['/discord/', 'Discord rehberi'], ['/sorun-giderme/', 'Sorun giderme']
];

const dates = { long: d => new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d)) };
export const trDate = dates.long;

function schema(page) {
  const url = site + page.route;
  const graph = [];
  if (page.route === '/') {
    graph.push({ '@type': 'WebSite', '@id': `${site}/#site`, name: 'DPI Bypass', url: `${site}/`, inLanguage: 'tr', publisher: { '@id': project['@id'] } }, project);
  }
  if (page.app) {
    const p = platforms[page.app];
    graph.push({
      '@type': 'SoftwareApplication', '@id': `${url}#uygulama`, name: `DPI Bypass ${p.name}`, url, description: page.description, inLanguage: 'tr',
      applicationCategory: 'UtilitiesApplication', operatingSystem: page.os, isAccessibleForFree: true,
      downloadUrl: page.app === 'linux' ? repo.linux : latest(page.app), image: `${site}/assets/img/logo-512.png`, screenshot: `${site}/assets/img/${{ windows: 'uygulama/windows-acik', android: 'uygulama/android-acik', linux: 'linux-durum-light' }[page.app]}.webp`,
      license: 'https://www.gnu.org/licenses/gpl-3.0.html', offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' }, author: maker
    });
  }
  if (page.article) {
    graph.push({
      '@type': 'Article', '@id': `${url}#yazi`, headline: page.h1, description: page.description, inLanguage: 'tr', mainEntityOfPage: url,
      image: `${site}${social(page)}`, datePublished: page.published, dateModified: page.updated,
      author: { '@type': 'Organization', name: 'DPI Bypass', url: `${site}/` }, publisher: project
    });
  }
  if (page.route !== '/' && page.crumb) {
    graph.push({ '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'DPI Bypass', item: `${site}/` },
      { '@type': 'ListItem', position: 2, name: page.crumb, item: url }
    ] });
  }
  return graph.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>` : '';
}

export const slug = page => page.route === '/' ? 'ana-sayfa' : page.route.replaceAll('/', '');
export const social = page => {
  const file = `/assets/img/social/${slug(page)}.png`;
  return existsSync(path.join(out, file)) ? file : '/assets/img/social/ana-sayfa.png';
};

function head(page, version) {
  const url = site + page.route;
  const attr = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${attr(page.title)}</title>
<meta name="description" content="${attr(page.description)}">
<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
${page.noindex ? '' : `<link rel="canonical" href="${url}">\n`}<meta name="theme-color" content="#f4f7fc" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0b1220" media="(prefers-color-scheme: dark)">
${page.noindex ? '' : `<meta property="og:locale" content="tr_TR">
<meta property="og:type" content="${page.article ? 'article' : 'website'}">
<meta property="og:site_name" content="DPI Bypass">
<meta property="og:title" content="${attr(page.title)}">
<meta property="og:description" content="${attr(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}${social(page)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${attr(page.h1)}">
<meta name="twitter:card" content="summary_large_image">
`}<link rel="preload" href="/assets/fonts/archivo-tr.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/style.css?v=${version}">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/assets/img/logo.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<script>(function(d){var u=navigator.userAgent;d.className='js';if(/Edg/.test(u))d.dataset.edge='';d.dataset.os=/Android/i.test(u)?'android':/iPhone|iPad|iPod|Mac|CrOS/i.test(u)?'yok':/Linux|X11/i.test(u)?'linux':'windows';try{var t=localStorage.getItem('dpib-theme');if(t==='dark'||t==='light')d.dataset.theme=t}catch(e){}})(document.documentElement)</script>
${schema(page)}
</head>`;
}

const brand = `<a class="brand" href="/"><img src="/assets/img/logo.svg" width="36" height="36" alt=""><span>DPI Bypass</span></a>`;
const navLinks = page => nav.map(([href, text]) => `<li><a href="${href}"${href === page.route ? ' aria-current="page"' : ''}>${text}</a></li>`).join('');

function header(page) {
  return `<a class="skip" href="#icerik">İçeriğe geç</a>
<header class="top"><div class="wrap top-in">
${brand}
<nav class="top-nav" aria-label="Ana menü"><ul>${navLinks(page)}</ul></nav>
<div class="top-act"><button class="theme" type="button" data-theme-toggle hidden>${icon('theme')}<span class="sr">Koyu temaya geç</span></button>
<a class="btn btn-s" href="${page.app === 'linux' ? '#kurulum' : page.app ? '#indir' : '/#indir'}">İndir</a>
<details class="menu"><summary>Menü</summary><nav aria-label="Menü"><ul>${navLinks(page)}<li><a href="/#rehberler">Bütün rehberler</a></li></ul></nav></details></div>
</div></header>`;
}

function footer() {
  const col = (title, links) => `<div><h2>${title}</h2><ul>${links.map(([h, t]) => `<li>${h.startsWith('http') ? ext(h, t) : `<a href="${h}">${t}</a>`}</li>`).join('')}</ul></div>`;
  return `<footer class="foot"><div class="wrap">
<div class="foot-grid"><div class="foot-about">${brand}<p>Türkiye’deki DPI engelleri için ücretsiz ve açık kaynak uygulamalar. Lisans GPL-3.0.</p><p>Yapan: ${ext('https://github.com/ATOMGAMERAGA', 'Atom Gamer Arda A.G.A')}</p></div>
${col('İndir', [['/windows/', 'DPI Bypass Windows'], ['/android/', 'DPI Bypass Android APK'], ['/linux/', 'DPI Bypass Linux']])}
${col('Rehberler', [['/discord/', 'Discord’a VPN’siz giriş'], ['/dpi-nedir/', 'DPI nedir?'], ['/goodbyedpi-alternatifi/', 'GoodbyeDPI alternatifleri'], ['/ping-dusurme/', 'Ping düşürme'], ['/sinirsiz-paylasim/', 'Paylaşım modu']])}
${col('Destek', [['/sorun-giderme/', 'Sorun giderme'], ['/guvenli-mi/', 'Güvenlik ve izinler'], [`${repo.windows}/issues`, 'Windows için sorun bildir'], [`${repo.android}/issues`, 'Android için sorun bildir'], [`${repo.linux}/issues`, 'Linux için sorun bildir']])}</div>
<p class="foot-note">DPI Bypass bir VPN değildir; IP adresinizi gizlemez ve anonimlik sağlamaz. Discord ve adı geçen diğer markalar sahiplerine aittir, bu proje onlarla bağlantılı değildir.</p>
</div></footer>`;
}

/** Cihazın kendi düğmesi büyük, diğerleri altında küçük durur. JS yoksa üçü de görünür ve çalışır. */
export function downloads() {
  const one = (id, href, small) => `<a class="go-to" data-os="${id}"${id === 'linux' ? '' : ` data-start="${id}"`} href="${href}">${icon(id)}<span><b>${platforms[id].name} için indir</b><small>${small}</small></span></a>`;
  return `<div class="go" id="indir"><p class="go-none">iPhone, iPad ve Mac için uygulama yok. Windows bilgisayarınız ya da Android telefonunuz varsa o cihazda bu sayfayı açın.</p>
<div class="go-list">${one('windows', '/windows/#indir', 'Windows 10 ve 11')}${one('android', '/android/#indir', 'Android telefon ve tablet')}${one('linux', '/linux/#kurulum', 'Ubuntu, Fedora, Arch…')}</div>
${inApp}</div>`;
}

/* TikTok, Instagram gibi uygulamaların içindeki tarayıcılar dosya indiremez. app.js gerektiğinde açar. */
const inApp = '<p class="tip" data-inapp hidden>Bu sayfa başka bir uygulamanın içinde açılmış. Dosya inmezse köşedeki <b>⋮</b> düğmesine, sonra <b>Tarayıcıda aç</b> yazısına dokunun.</p>';

const wrong = {
  windows: `<p class="tip wrong on-android">Şu an telefondasınız. Bu dosya yalnızca Windows bilgisayarda açılır. <a href="/android/#indir">Telefon için olan burada</a>.</p>`,
  android: `<p class="tip wrong on-windows">Şu an bilgisayardasınız. Bu dosya yalnızca Android telefon ve tablette açılır. <a href="/windows/#indir">Bilgisayar için olan burada</a>.</p>`
};

/** Tek platformun indirme düğmesi. /indir/… adresi sunucuda son sürümün dosyasına yönlenir, JS gerekmez. */
export function download(id) {
  return `<div class="dl-one" id="indir" data-dl="${id}"><a class="btn btn-l" data-release="${id}" href="/indir/${id}" rel="nofollow">${icon('download')}<span>${platforms[id].name} için indir</span></a>
<p class="dl-note" data-dl-note role="status">Ücretsiz. ${id === 'windows' ? 'EXE dosyası, yaklaşık 80 MB. Windows 10 ve 11 içindir.' : 'APK dosyası, yaklaşık 24 MB. Android 8.0 ve üzeri içindir.'}</p>
${wrong[id]}<p class="tip wrong on-yok">iPhone, iPad ve Mac’te çalışan bir sürüm yok.</p>
${id === 'android' ? inApp : ''}</div>`;
}

const picture = ({ src, alt, w, h, small, dark, ring }) => {
  const img = (tone, text) => `<img${dark ? ` class="on-${tone}"` : ''} src="/assets/img/uygulama/${src}${tone === 'dark' ? '-koyu' : ''}.webp"${small ? ` srcset="/assets/img/uygulama/${src}${tone === 'dark' ? '-koyu' : ''}-${small}.webp ${small}w, /assets/img/uygulama/${src}${tone === 'dark' ? '-koyu' : ''}.webp ${w}w" sizes="(min-width: 960px) 560px, 92vw"` : ''} width="${w}" height="${h}" loading="lazy" decoding="async" alt="${text}">`;
  const mark = ring ? `<i class="ring" style="left:${ring[0]}%;top:${ring[1]}%;width:${ring[2]}%;height:${ring[3]}%"></i>` : '';
  return `<span class="pic">${img('light', alt)}${dark ? img('dark', alt) : ''}${mark}</span>`;
};
export const shot = (image, caption = '', cls = '') => `<figure class="shot ${cls}">${picture(image)}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;

/** Resimli adımlar: her adımda basılacak tek şey. */
export const walk = steps => `<ol class="walk">${steps.map(([title, text, media = '', more = '']) => `<li><div class="walk-text"><h3>${title}</h3>${text}</div>${media && `<div class="walk-media">${media}</div>`}${more && `<div class="walk-more">${more}</div>`}</li>`).join('')}</ol>`;

export const faq = items => `<div class="faq">${items.map(([q, a]) => `<details><summary><h3>${q}</h3></summary><div>${a}</div></details>`).join('')}</div>`;

export const table = (caption, headRow, rows, cls = '') => `<div class="table ${cls}" tabindex="0" role="region" aria-label="${caption}"><table><caption>${caption}</caption><thead><tr>${headRow.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td data-label="${headRow[i]}">${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export const next = items => `<nav class="next" aria-label="Sıradaki okumalar"><h2>Buradan devam edin</h2><ul>${items.map(([h, t, d]) => `<li><a href="${h}">${t}</a><p>${d}</p></li>`).join('')}</ul></nav>`;

const byline = page => `<p class="byline">Güncelleme: <time datetime="${page.updated}">${trDate(page.updated)}</time></p>`;

/** Rehber düzeni: gövdedeki <h2 id="…"> başlıklarından içindekiler listesi çıkarır. */
export function guide(page) {
  const toc = (page.walk ? '<li><a href="#kurulum">Kurulum adımları</a></li>' : '') + [...page.body.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map(([, id, text]) => `<li><a href="#${id}">${text.replace(/<[^>]+>/g, '')}</a></li>`).join('');
  return `<main id="icerik" class="wrap guide">
<header class="guide-head"><nav class="crumbs" aria-label="Konum"><a href="/">DPI Bypass</a><span aria-hidden="true">/</span><span aria-current="page">${page.crumb}</span></nav>
<h1>${page.h1}</h1>
<div class="lead">${page.lead}</div>
${page.hero ?? ''}
${page.walk ? '' : byline(page)}</header>
${page.walk ? `<section class="walk-box" aria-labelledby="kurulum">${page.walk}</section>${byline(page)}` : ''}
<div class="guide-grid"><aside class="toc"><details open><summary>Bu sayfada</summary><ol>${toc}</ol></details><script>if(matchMedia('(max-width:959px)').matches)document.querySelector('.toc details').open=false</script></aside>
<article class="prose">${page.body}
${page.next ? next(page.next) : ''}</article></div>
</main>`;
}

export function render(page, version) {
  const main = page.main ?? guide(page);
  return `${head(page, version)}
<body data-page="${slug(page)}">
${header(page)}
${main}
${footer()}
<div class="toast" data-toast role="status" aria-live="polite"></div>
<script src="/assets/js/downloads.js?v=${version}" defer></script>
<script src="/assets/js/app.js?v=${version}" defer></script>
</body>
</html>
`;
}
