(function () {
  'use strict';
  var all = function (selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); };
  var one = function (selector) { return document.querySelector(selector); };
  var root = document.documentElement;

  var toastTimer;
  function notify(message) {
    var toast = one('[data-toast]');
    toast.textContent = message;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 3200);
  }

  /* Tema: seçim yapılmadıysa sistemin teması geçerlidir. */
  var toggle = one('[data-theme-toggle]');
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  function isDark() { return root.dataset.theme ? root.dataset.theme === 'dark' : system.matches; }
  function syncTheme() {
    toggle.querySelector('.sr').textContent = isDark() ? 'Açık temaya geç' : 'Koyu temaya geç';
    all('meta[name="theme-color"]').forEach(function (meta) { meta.content = isDark() ? '#0b1220' : '#f4f7fc'; });
  }
  if (toggle) {
    toggle.hidden = false;
    syncTheme();
    toggle.addEventListener('click', function () {
      root.dataset.theme = isDark() ? 'light' : 'dark';
      try { localStorage.setItem('dpib-theme', root.dataset.theme); } catch (_) {}
      syncTheme();
    });
    if (system.addEventListener) system.addEventListener('change', syncTheme);
  }

  /* Telefon menüsü: dışarı dokununca ya da Esc ile kapanır. */
  var menu = one('.menu');
  if (menu) {
    document.addEventListener('click', function (event) { if (menu.open && !menu.contains(event.target)) menu.open = false; });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
    });
  }

  /* İndirme: bağlantılar GitHub'daki son sürüm sayfasını gösterir; dosyanın kendisi bulunursa oraya döner. */
  var helper = window.DPIBypassDownloads;
  var links = all('[data-release]');
  var lookups = {};
  function lookup(platform) {
    if (!lookups[platform]) {
      lookups[platform] = helper.latestRelease(platform).then(function (release) {
        links.forEach(function (link) {
          if (link.dataset.release !== platform) return;
          link.href = release.href;
          link.dataset.ready = '1';
        });
        if (!release.fallback && links.length && (one('.dl-one') || root.dataset.os === platform)) {
          var note = one('[data-dl-note]');
          if (note && !note.dataset.keep) note.textContent = 'Son sürüm: ' + release.version.replace(/^v/, '') + ' · ' + release.fileName;
        }
        return release;
      });
    }
    return lookups[platform];
  }
  if (helper) {
    var os = helper.detectOS(navigator);
    if (os) {
      root.dataset.os = os;
      all('.dl-seg').forEach(function (segment) { segment.classList.toggle('is-mine', segment.dataset.os === os); });
    } else {
      all('.dl [data-dl-note]').forEach(function (note) {
        note.dataset.keep = '1';
        note.textContent = 'iPhone, iPad ve Mac için uygulama yok. Bu dosyalar Windows, Android ve Linux içindir.';
      });
    }
    links.forEach(function (link) {
      var platform = link.dataset.release;
      ['pointerenter', 'focus', 'touchstart'].forEach(function (name) {
        link.addEventListener(name, function () { lookup(platform); }, { passive: true, once: true });
      });
      link.addEventListener('click', function (event) {
        if (link.dataset.ready || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        notify('Son sürüm hazırlanıyor…');
        lookup(platform).then(function (release) { window.location.href = release.href; });
      });
    });
    var first = one('.dl-one [data-release]');
    var mine = first ? first.dataset.release : (os === 'windows' || os === 'android') && one('.dl') ? os : '';
    if (mine) setTimeout(function () { lookup(mine); }, 400);
  }

  /* Komut kopyalama */
  all('[data-copy]').forEach(function (button) {
    var label = button.textContent;
    button.hidden = false;
    button.addEventListener('click', function () {
      var text = button.parentNode.querySelector('code');
      var done = function () {
        button.textContent = 'Kopyalandı';
        setTimeout(function () { button.textContent = label; }, 2200);
      };
      var select = function () {
        var range = document.createRange();
        range.selectNodeContents(text);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        notify('Komut seçildi, şimdi kopyalayabilirsiniz.');
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text.textContent.trim()).then(done, select);
      else select();
    });
  });

  /* Hat çizimi: görünür olunca önce kesilen paketi, sonra bölünmüş paketi bir kez gösterir. */
  var wire = one('.wire');
  if (wire && 'IntersectionObserver' in window) {
    var on = wire.querySelector('#hat-acik');
    var touched = false;
    var timer;
    wire.addEventListener('change', function () { touched = true; clearTimeout(timer); });
    new IntersectionObserver(function (entries, observer) {
      wire.classList.toggle('is-live', entries[0].isIntersecting);
      if (entries[0].isIntersecting && !touched && !timer) timer = setTimeout(function () { if (!touched) on.checked = true; }, 4200);
    }, { threshold: 0.35 }).observe(wire);
  }

  /* Geniş ekranda içindekiler açık, telefonda kapalı başlar. */
  var toc = one('.toc details');
  if (toc && window.matchMedia('(max-width: 959px)').matches) toc.open = false;

  /* #kimlik ile gelinen kapalı soru açılır. */
  function openTarget() {
    var target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    var closed = target && target.closest('details');
    if (closed) closed.open = true;
  }
  openTarget();
  window.addEventListener('hashchange', openTarget);
})();
