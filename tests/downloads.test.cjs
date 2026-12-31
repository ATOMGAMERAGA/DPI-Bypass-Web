const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const modulePath = path.join(__dirname, '../public/assets/js/downloads.js');
const api = fs.existsSync(modulePath) ? require(modulePath) : {};
function feature(name) {
  assert.equal(typeof api[name], 'function', `${name} download behavior is not implemented`);
  return api[name];
}
const winUrl = 'https://github.com/ATOMGAMERAGA/DPI-Bypass-Windows/releases/download/v9.4/DpiBypass-Setup-9.4.exe';
const apkUrl = 'https://github.com/ATOMGAMERAGA/DPI-Bypass-Android/releases/download/v9.4/DPIBypass-9.4.apk';
function response(assets, extra = {}) {
  return { ok: true, json: async () => ({ tag_name: 'v9.4', draft: false, prerelease: false, assets, ...extra }) };
}
/* Cihazı <head> içindeki kısa betik belirler; yayınlanan sayfadaki hâli sınanır. */
function device(userAgent) {
  const page = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8');
  const script = page.match(/<script>(\(function\(d\)\{var u=navigator[\s\S]*?)<\/script>/)[1];
  const root = { dataset: {} };
  new Function('navigator', 'document', 'localStorage', script)({ userAgent }, { documentElement: root }, { getItem: () => null });
  return root.dataset.os;
}
test('Android phones are offered the Android app, not the Linux one', () => {
  assert.equal(device('Mozilla/5.0 (Linux; Android 16; K) Chrome/143.0.0.0 Mobile Safari/537.36'), 'android');
});
test('iPhones, iPads, Macs and Chromebooks are told there is no app', () => {
  for (const agent of ['Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'Mozilla/5.0 (X11; CrOS x86_64 14541.0.0)']) assert.equal(device(agent), 'yok');
});
test('Windows and desktop Linux are detected, anything unknown gets Windows', () => {
  assert.equal(device('Mozilla/5.0 (Windows NT 10.0; Win64; x64)'), 'windows');
  assert.equal(device('Mozilla/5.0 (X11; Linux x86_64)'), 'linux');
  assert.equal(device(''), 'windows');
});
test('Windows chooses the current setup executable rather than portable or debug artifacts', async () => {
  const result = await feature('latestRelease')('windows', { fetch: async () => response([
    { name: 'portable.exe', browser_download_url: winUrl.replace('DpiBypass-Setup-9.4.exe', 'portable.exe') },
    { name: 'DpiBypass-Setup-9.4.exe', browser_download_url: winUrl }
  ]) });
  assert.equal(result.href, winUrl);
  assert.equal(result.version, 'v9.4');
  assert.equal(result.fallback, false);
});
test('Android chooses a release APK and ignores debug builds', async () => {
  const result = await feature('latestRelease')('android', { fetch: async () => response([
    { name: 'app-debug.apk', browser_download_url: apkUrl.replace('DPIBypass-9.4.apk', 'app-debug.apk') },
    { name: 'DPIBypass-9.4.apk', browser_download_url: apkUrl }
  ]) });
  assert.equal(result.href, apkUrl);
  assert.equal(result.fileName, 'DPIBypass-9.4.apk');
});
test('API rate limits preserve a usable latest release page instead of an old installer', async () => {
  const result = await feature('latestRelease')('android', { fetch: async () => ({ ok: false, status: 403 }) });
  assert.equal(result.href, 'https://github.com/ATOMGAMERAGA/DPI-Bypass-Android/releases/latest');
  assert.equal(result.fallback, true);
});
test('network failures preserve a usable latest release page', async () => {
  const result = await feature('latestRelease')('windows', { fetch: async () => { throw new Error('offline'); } });
  assert.equal(result.href, 'https://github.com/ATOMGAMERAGA/DPI-Bypass-Windows/releases/latest');
  assert.equal(result.fallback, true);
});
test('a release without the installer does not select source archives', async () => {
  const result = await feature('latestRelease')('android', { fetch: async () => response([{ name: 'source.zip', browser_download_url: apkUrl.replace('.apk', '.zip') }]) });
  assert.equal(result.fallback, true);
});
test('drafts, prereleases and download URLs outside the expected repository are rejected', async () => {
  const latest = feature('latestRelease');
  for (const extra of [{ draft: true }, { prerelease: true }]) {
    const result = await latest('android', { fetch: async () => response([{ name: 'DPIBypass.apk', browser_download_url: apkUrl }], extra) });
    assert.equal(result.fallback, true);
  }
  for (const url of ['https://example.com/app.apk', 'http://github.com/ATOMGAMERAGA/DPI-Bypass-Android/releases/download/v9.4/app.apk', apkUrl.replace('DPI-Bypass-Android', 'different-repo')]) {
    const result = await latest('android', { fetch: async () => response([{ name: 'DPIBypass.apk', browser_download_url: url }]) });
    assert.equal(result.fallback, true);
  }
});
test('a stalled API request stops waiting and offers the latest release page', async () => {
  const result = await feature('latestRelease')('android', { timeout: 15, fetch: () => new Promise(() => {}) });
  assert.equal(result.fallback, true);
});
const served = { windows: { url: winUrl, version: '9.4' }, android: { url: apkUrl, version: '9.4' } };
const json = body => async () => ({ ok: true, json: async () => body });
test('the version the server already knows is used without asking the GitHub API', async () => {
  const asked = [];
  const result = await feature('findRelease')('android', { fetch: async url => { asked.push(url); return json(served)(); } });
  assert.deepEqual(result, { href: apkUrl, version: '9.4', fileName: 'DPIBypass-9.4.apk', fallback: false });
  assert.deepEqual(asked, ['/surum.json']);
});
test('when the server does not know the version the GitHub API is asked', async () => {
  for (const first of [json({}), async () => ({ ok: false }), async () => { throw new Error('offline'); }]) {
    const result = await feature('findRelease')('windows', {
      fetch: async (url, options) => url === '/surum.json' ? first(options) : response([{ name: 'DpiBypass-Setup-9.4.exe', browser_download_url: winUrl }])
    });
    assert.equal(result.href, winUrl);
    assert.equal(result.fallback, false);
  }
});
test('a file outside the project releases is never taken from the server list', async () => {
  for (const url of ['https://example.com/DpiBypass-Setup-9.4.exe', winUrl.replace('DPI-Bypass-Windows', 'other'), winUrl + '?x=1', apkUrl]) {
    assert.equal(await feature('serverRelease')('windows', { fetch: json({ windows: { url, version: '9.4' } }) }), null);
  }
});
test('browsers opened inside social apps are recognised, ordinary phone browsers are not', () => {
  const inApp = feature('inApp');
  assert.equal(inApp({ userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-A546E; wv) AppleWebKit/537.36 Chrome/143.0 Mobile Safari/537.36' }), true);
  assert.equal(inApp({ userAgent: 'Mozilla/5.0 (Linux; Android 14) Chrome/143.0 Mobile Instagram 300.0' }), true);
  assert.equal(inApp({ userAgent: 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 Chrome/143.0.0.0 Mobile Safari/537.36' }), false);
});
