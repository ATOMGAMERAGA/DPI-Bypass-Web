// Paylaşım görsellerini (1200×630), favicon.ico ve Apple simgesini üretir.
// Yalnız geliştirme aracıdır; üretilen dosyalar depoda durur, yayın için gerekmez.
//   npm install --no-save playwright-core sharp
//   CHROME=/usr/bin/chromium node scripts/render-images.mjs && node scripts/build-site.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pages } from './build-site.mjs';
import { out, slug } from './site/layout.mjs';

// TOOLS: node_modules başka bir klasördeyse o klasörün yolu.
const require = createRequire(process.env.TOOLS ? path.join(process.env.TOOLS, 'x.js') : import.meta.url);
const { chromium } = require('playwright-core');
const sharp = require('sharp');
const img = path.join(out, 'assets/img');
const logo = readFileSync(path.join(img, 'logo.svg'));
const draw = size => sharp(logo, { density: 600 }).resize(size, size, { fit: 'contain', background: '#0000' }).png().toBuffer();

// favicon.ico içinde 16, 32 ve 48 piksellik üç PNG bulunur.
const sizes = [16, 32, 48];
const icons = await Promise.all(sizes.map(draw));
const dir = Buffer.alloc(6 + 16 * sizes.length);
dir.writeUInt16LE(1, 2);
dir.writeUInt16LE(sizes.length, 4);
let offset = dir.length;
icons.forEach((png, i) => {
  const at = 6 + 16 * i;
  dir[at] = dir[at + 1] = sizes[i];
  dir.writeUInt16LE(1, at + 4);
  dir.writeUInt16LE(32, at + 6);
  dir.writeUInt32LE(png.length, at + 8);
  dir.writeUInt32LE(offset, at + 12);
  offset += png.length;
});
writeFileSync(path.join(out, 'favicon.ico'), Buffer.concat([dir, ...icons]));
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#f4f7fc' } })
  .composite([{ input: await draw(136) }]).png({ palette: true }).toFile(path.join(img, 'apple-touch-icon.png'));

const font = name => `data:font/woff2;base64,${readFileSync(path.join(out, 'assets/fonts', name)).toString('base64')}`;
const card = page => {
  const title = page.route === '/' ? 'Discord’a ve engelli sitelere VPN’siz bağlanın' : page.h1;
  return `<!DOCTYPE html><meta charset="utf-8"><style>
@font-face{font-family:A;src:url(${font('archivo-tr.woff2')});font-weight:400 750;font-stretch:100% 118%}
@font-face{font-family:M;src:url(${font('redhatmono-tr.woff2')});font-weight:400 600}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#101b2e;color:#fff;font-family:A;position:relative;overflow:hidden}
header{position:absolute;left:64px;right:64px;top:52px;display:flex;align-items:center;gap:18px;font-size:34px;font-weight:700;font-stretch:112%}
header img{width:58px}header span{margin-left:auto;font:500 25px M;color:#a9b7ce}
h1{position:absolute;left:64px;top:140px;width:1072px;height:270px;display:flex;align-items:center;font-size:${title.length > 26 ? 84 : 108}px;line-height:1.03;letter-spacing:-.03em;font-weight:700;font-stretch:116%;text-wrap:balance}
i{position:absolute;left:0;right:0;height:3px;background:#33435f}
u{position:absolute;height:13px;border-radius:7px;background:#33435f;width:120px}
b{position:absolute;left:588px;top:432px;width:26px;height:166px;border-radius:9px;background:#d9434a}
s{position:absolute;top:481px;height:66px;display:grid;place-items:center;font:600 29px M;color:#071325;text-decoration:none}
</style><header><img src="data:image/svg+xml;base64,${logo.toString('base64')}">DPI Bypass<span>dpi.atomland.xyz</span></header>
<h1>${title}</h1>
<i style="top:458px"></i><i style="top:513px"></i><i style="top:568px"></i>
<u style="left:300px;top:453px"></u><u style="left:760px;top:453px"></u><u style="left:410px;top:563px"></u><u style="left:880px;top:563px"></u><b></b>
<s style="left:690px;width:112px;border-radius:33px 8px 8px 33px;background:linear-gradient(90deg,#25cbef,#36b5f1)">disc</s>
<s style="left:850px;width:166px;border-radius:8px 33px 33px 8px;background:linear-gradient(90deg,#36b5f1,#4d97f7)">ord.com</s>`;
};

mkdirSync(path.join(img, 'social'), { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox'] });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const page of pages) {
  await tab.setContent(card(page));
  await tab.evaluate(() => document.fonts.ready);
  const file = path.join(img, 'social', `${slug(page)}.png`);
  const info = await sharp(await tab.screenshot()).png({ palette: true, colours: 128 }).toFile(file);
  console.log(path.relative(out, file), `${Math.round(info.size / 1024)} KB`);
}
await browser.close();
