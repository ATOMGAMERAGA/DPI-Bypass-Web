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

  /* İndirme. Ana sayfadaki düğme cihazın sayfasını açar ve indirmeyi orada başlatır; böylece
     dosya inerken kurulum adımları ekranda olur. Düğmenin kendisi JS olmadan da çalışır. */
  var helper = window.DPIBypassDownloads;
  var pending = 'dpib-indir';
  all('[data-start]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      try { sessionStorage.setItem(pending, link.dataset.start); } catch (_) {}
    });
  });
  if (helper && root.dataset.os === 'android' && helper.inApp(navigator)) all('[data-inapp]').forEach(function (tip) { tip.hidden = false; });

  var box = one('[data-dl]');
  if (box && helper) {
    var platform = box.dataset.dl;
    var button = box.querySelector('[data-release]');
    var note = box.querySelector('[data-dl-note]');
    var file = platform === 'windows' ? 'DpiBypass-Setup' : 'DPIBypass';
    var found = helper.findRelease(platform).then(function (release) {
      button.href = release.href;
      if (release.fallback) {
        button.target = '_blank';
        button.rel = 'noopener nofollow';
        note.innerHTML = 'Açılan sayfada adı <b>' + file + '</b> ile başlayan yazıya basın, dosya iner.';
      } else if (!box.classList.contains('is-started')) {
        note.textContent += ' Sürüm ' + release.version.replace(/^v/, '') + '.';
      }
      return release;
    });
    var started = function (release) {
      if (release.fallback) return;
      box.classList.add('is-started');
      note.innerHTML = '<b>İndirme başladı.</b> Dosyanın adı <span></span>. Başlamadıysa <a rel="nofollow">buraya basın</a>. Sonra aşağıdaki adımları sırayla yapın.';
      note.querySelector('span').textContent = release.fileName;
      note.querySelector('a').href = release.href;
      box.scrollIntoView({ block: 'start' });
    };
    button.addEventListener('click', function (event) {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      found.then(started);
    });
    var wanted = null;
    try { wanted = sessionStorage.getItem(pending); sessionStorage.removeItem(pending); } catch (_) {}
    if (wanted === platform) found.then(function (release) {
      if (release.fallback) return;
      started(release);
      window.location.href = release.href;
    });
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

  /* #kimlik ile gelinen kapalı soru açılır. */
  function openTarget() {
    var target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    var closed = target && target.closest('details');
    if (closed) closed.open = true;
  }
  openTarget();
  window.addEventListener('hashchange', openTarget);
})();
