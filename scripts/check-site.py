"""Yayınlanan HTML'i, iç bağlantıları, yapılandırılmış veriyi ve sitemap'i denetler.

Önce `node scripts/build-site.mjs`. Yalnız Python standart kitaplığını kullanır.
"""
from datetime import date
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
import re
import struct
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent / 'public'
SITE = 'https://dpi.atomland.xyz'
NS = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
NGINX = (ROOT.parent / 'nginx.conf').read_text(encoding='utf-8')
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}


class Page(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.ids, self.links, self.assets, self.headings, self.words = [], [], [], [], []
        self.meta, self.data = {}, {}
        self.canonical = None
        self.title = self.lang = ''
        self.stack = []
        self.images = []
        self.graph = []
        self.feed(source)
        self.close()
        assert not self.stack, ('Kapanmayan etiket', self.stack)

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        if tag not in VOID:
            self.stack.append(tag)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if tag == 'html':
            self.lang = attrs.get('lang')
        if tag in ('h1', 'h2', 'h3', 'h4'):
            self.headings.append([int(tag[1]), ''])
        if tag == 'a' and 'href' in attrs:
            self.links.append(attrs['href'])
        if tag == 'img':
            self.images.append(attrs)
        if tag in ('img', 'script') and 'src' in attrs:
            self.assets.append(attrs['src'])
        if 'srcset' in attrs:
            self.assets += [item.split()[0] for item in attrs['srcset'].split(',')]
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonical = attrs.get('href')
        if tag == 'link' and attrs.get('rel') in ('stylesheet', 'icon', 'apple-touch-icon', 'preload'):
            self.assets.append(attrs['href'])
        if tag == 'meta':
            self.meta[attrs.get('name') or attrs.get('property')] = attrs.get('content')
        if tag == 'script':
            self.stack[-1] = 'json' if attrs.get('type') == 'application/ld+json' else 'script'

    def handle_data(self, text):
        top = self.stack[-1] if self.stack else ''
        if top == 'title':
            self.title += text
        elif top == 'json':
            self.graph += json.loads(text)['@graph']
        elif top != 'script':
            if any(tag in ('h1', 'h2', 'h3', 'h4') for tag in self.stack):
                self.headings[-1][1] += text
            if 'main' in self.stack:
                self.words += text.split()

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        last = self.stack.pop()
        assert last == tag or (tag == 'script' and last == 'json'), ('Yanlış kapanan etiket', last, tag)


def local_file(route):
    target = ROOT / unquote(route).lstrip('/')
    return target / 'index.html' if route.endswith('/') else target


sitemap = ET.parse(ROOT / 'sitemap.xml').findall(f'.//{NS}url')
routes = [node.find(f'{NS}loc').text.removeprefix(SITE) for node in sitemap]
on_disk = {'/' + str(file.parent.relative_to(ROOT)).replace('.', '') + '/' for file in ROOT.rglob('index.html')}
assert {route.replace('//', '/') for route in on_disk} == set(routes), 'Sitemap ile sayfalar farklı'
for node in sitemap:
    date.fromisoformat(node.find(f'{NS}lastmod').text)

pages = {route: Page(local_file(route).read_text(encoding='utf-8')) for route in routes}
titles, descriptions, incoming = set(), set(), {route: set() for route in routes}
link_count = 0
for route, page in pages.items():
    source = local_file(route).read_text(encoding='utf-8')
    assert page.lang == 'tr', (route, 'Dil belirtilmemiş')
    levels = [level for level, _ in page.headings]
    assert levels[0] == 1 and levels.count(1) == 1, (route, 'Tek ve ilk başlık H1 olmalı')
    assert all(b - a <= 1 for a, b in zip(levels, levels[1:])), (route, 'Başlık düzeyi atlanmış', page.headings)
    assert len(page.ids) == len(set(page.ids)), (route, 'Aynı kimlik iki kez kullanılmış')
    assert page.title and page.title not in titles, (route, 'Başlık yok ya da tekrar ediyor')
    assert len(page.title) <= 60, (route, 'Başlık arama sonucunda kesilir', len(page.title))
    titles.add(page.title)
    description = page.meta.get('description')
    assert description and description not in descriptions, (route, 'Açıklama yok ya da tekrar ediyor')
    assert 110 <= len(description) <= 165, (route, 'Açıklama uzunluğu', len(description))
    descriptions.add(description)
    assert 'noindex' not in page.meta['robots']
    assert page.canonical == page.meta.get('og:url') == SITE + route, (route, 'Canonical ya da og:url yanlış')
    assert len(page.words) >= 150, (route, 'Sayfa neredeyse boş', len(page.words))

    share = page.meta['og:image'].removeprefix(SITE)
    png = local_file(share).read_bytes()
    assert png[:8] == b'\x89PNG\r\n\x1a\n' and struct.unpack('>II', png[16:24]) == (1200, 630), (route, share)
    if route != '/':
        assert route.strip('/') in share, (route, 'Sayfanın kendi paylaşım görseli yok')

    for image in page.images:
        assert 'alt' in image and image.get('width') and image.get('height'), (route, 'Görselin alt metni ya da boyutu yok', image)

    kinds = [item['@type'] for item in page.graph]
    if route == '/':
        assert {'WebSite', 'Organization'} <= set(kinds), (route, kinds)
    else:
        assert 'BreadcrumbList' in kinds, (route, kinds)
    for item in page.graph:
        assert not {'aggregateRating', 'review'} & set(item), (route, 'Sayfada olmayan puan ya da yorum')
        if item['@type'] == 'SoftwareApplication':
            assert item['offers']['price'] == '0'
        if item['@type'] == 'Article':
            assert item['headline'] == re.sub(r'\s+', ' ', page.headings[0][1]), (route, 'Yazı başlığı H1 ile aynı değil')

    for href in page.links + page.assets:
        url = urlsplit(href)
        if url.scheme or url.netloc:
            assert url.scheme == 'https', (route, href, 'Dış bağlantı https olmalı')
            continue
        target_route = url.path or route
        assert target_route.startswith('/'), (route, href, 'İç bağlantı kökten başlamalı')
        assert not target_route.endswith('index.html'), (route, href, 'Klasör adresi kullanın')
        if target_route.startswith('/indir/'):
            name = target_route.removeprefix('/indir/')
            assert f'location = {target_route} {{' in NGINX and (ROOT.parent / f'docker/son-surum/{name}.conf').is_file(), (route, href, 'Sunucuda bu indirme adresi yok')
            continue
        target = local_file(target_route)
        assert target.is_file(), (route, href, 'Bağlantının hedefi yok')
        if url.fragment:
            other = pages.get(target_route) or Page(target.read_text(encoding='utf-8'))
            assert unquote(url.fragment) in other.ids, (route, href, 'Bağlantının bölümü yok')
        if target_route in incoming and target_route != route:
            incoming[target_route].add(route)
        link_count += 1
    assert '/releases/download/' not in source, (route, 'Sürüme sabitlenmiş indirme adresi')
    assert '—' not in ' '.join(page.words), (route, 'Uzun çizgi')

assert all(incoming.values()), ('Hiçbir sayfadan bağlantı almayan sayfa', incoming)
assert f'Sitemap: {SITE}/sitemap.xml' in (ROOT / 'robots.txt').read_text(encoding='utf-8')
lost = Page((ROOT / '404.html').read_text(encoding='utf-8'))
assert 'noindex' in lost.meta['robots'] and lost.canonical is None
keys = [file for file in ROOT.glob('*.txt') if re.fullmatch(r'[0-9a-f]{32}', file.stem)]
assert len(keys) == 1 and keys[0].read_text() == keys[0].stem, 'IndexNow anahtarı dosya adıyla aynı olmalı'
print(f'GEÇTİ: {len(pages)} sayfa, {link_count} iç bağlantı ve dosya; başlıklar, JSON-LD, sitemap, 404 ve paylaşım görselleri')
