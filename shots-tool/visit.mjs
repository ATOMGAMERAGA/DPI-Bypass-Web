// Canlı sitede ilk kez gelen biri gibi: ana sayfa, büyük düğme, gerçek dosya, resimli adımlar.
import { chromium } from 'playwright-core';
const UA = { windows: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36', edge: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0', android: 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36' };
const b = await chromium.launch({ channel: 'chrome' });
for (const os of ['windows', 'edge', 'android']) {
  const phone = os === 'android', c = await b.newContext({ userAgent: UA[os], viewport: phone ? { width: 390, height: 844 } : { width: 1366, height: 768 }, isMobile: phone, hasTouch: phone, acceptDownloads: true, locale: 'tr-TR' });
  const p = await c.newPage(), bad = []; p.on('pageerror', e => bad.push('JS ' + e.message)); p.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
  const t = Date.now(); await p.goto('https://dpi.atomland.xyz/', { timeout: 20000 }); const load = Date.now() - t;
  const key = phone ? 'android' : 'windows', big = p.locator(`.go-to[data-os=${key}]`), box = await big.boundingBox();
  const [d] = await Promise.all([p.waitForEvent('download', { timeout: 20000 }), big.click()]); await p.waitForTimeout(1200);
  await p.screenshot({ path: `shots/${os}-1.png` });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } });
  const pics = await p.evaluate(() => [...document.images].filter(i => i.offsetParent).map(i => i.complete && i.naturalWidth > 0));
  console.log(`${os}: ana sayfa ${load} ms, düğme ekranda ${box.y + box.height <= p.viewportSize().height}, inen ${d.suggestedFilename()}, sayfa ${new URL(p.url()).pathname}, "İndirme başladı" ${await p.getByText('İndirme başladı.').isVisible()}, resim ${pics.filter(Boolean).length}/${pics.length}, hata ${bad.join('; ') || 'yok'}`);
  d.cancel().catch(() => {}); await p.screenshot({ path: `shots/${os}-2.png`, fullPage: true }); await c.close();
}
await b.close();
