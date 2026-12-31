// Değişen sayfaları IndexNow ile bildirir (Bing, Yandex ve diğer katılımcılar).
// Site yayına çıktıktan sonra çalıştırın: node scripts/indexnow.mjs
// Yalnız bazı sayfalar için: node scripts/indexnow.mjs /discord/ /windows/
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { out, site } from './site/layout.mjs';

const key = readdirSync(out).find(name => /^[0-9a-f]{32}\.txt$/.test(name))?.replace('.txt', '');
if (!key) throw new Error('public/ içinde IndexNow anahtar dosyası yok.');
const host = new URL(site).host;
const all = [...readFileSync(path.join(out, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const wanted = process.argv.slice(2).map(route => site + route);
const unknown = wanted.filter(url => !all.includes(url));
if (unknown.length) throw new Error(`Sitemap'te olmayan adres: ${unknown.join(', ')}`);
const urlList = wanted.length ? wanted : all;

const live = await fetch(`${site}/${key}.txt`);
if (!live.ok || (await live.text()).trim() !== key) throw new Error('Anahtar dosyası canlı sitede görünmüyor. Önce siteyi yayına alın.');
const answer = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `${site}/${key}.txt`, urlList })
});
if (!answer.ok) throw new Error(`IndexNow ${answer.status}: ${await answer.text()}`);
console.log(`${urlList.length} adres bildirildi (${answer.status}).`);
