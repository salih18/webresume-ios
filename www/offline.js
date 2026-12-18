// The app's offline page (Capacitor server.errorPath). It shows the résumés the
// site kept on the phone (webresume: src/lib/ios-bridge.ts, keepOfflineCopy):
//   LIBRARY_NO_CLOUD/offline/index.json = { v: 1, items: [{ id, title, updated_at }] }
//   LIBRARY_NO_CLOUD/offline/<id>.html
// and goes back to the site as soon as it can be reached.
(function () {
  'use strict';
  var SITE = window.WR_SITE || 'https://webresume.live';
  var DIR = 'LIBRARY_NO_CLOUD';
  var plugins = (window.Capacitor && window.Capacitor.Plugins) || {};
  var fs = plugins.Filesystem;
  var $ = function (id) { return document.getElementById(id); };

  function backOnline() {
    // Any answer at all (no-cors gives an opaque one) means the site is reachable.
    var ctl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 6000);
    return fetch(SITE + '/api/health', { mode: 'no-cors', cache: 'no-store', signal: ctl && ctl.signal })
      .then(function () { return true; }, function () { return false; })
      .finally(function () { clearTimeout(timer); });
  }

  var leaving = false;
  function goBack() {
    if (leaving) return;
    leaving = true;
    window.location.replace(SITE + '/');
  }

  function tryAgain(button) {
    if (button) { button.disabled = true; button.textContent = 'Checking…'; }
    return backOnline().then(function (ok) {
      if (ok) return goBack();
      if (button) { button.disabled = false; button.textContent = 'Try again'; }
    });
  }

  function dateLabel(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try { return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }); } catch (e) { return ''; }
  }

  function read(path) {
    return fs.readFile({ directory: DIR, path: path, encoding: 'utf8' }).then(function (r) { return r.data; });
  }

  function openCopy(item) {
    read('offline/' + item.id + '.html').then(function (html) {
      var frame = $('frame');
      var box = $('frameBox');
      $('viewerTitle').textContent = item.title || 'Résumé';
      $('viewer').classList.add('open');
      frame.onload = function () {
        // A4 pages are 794 CSS px wide: scale them to the screen. Scripts never
        // run in the copy (sandbox without allow-scripts).
        var doc = frame.contentDocument;
        var w = Math.max(doc.documentElement.scrollWidth, 794);
        var h = doc.documentElement.scrollHeight;
        var scale = Math.min(1, (box.clientWidth - 16) / w);
        frame.style.width = w + 'px';
        frame.style.height = h + 'px';
        frame.style.transform = 'scale(' + scale + ')';
        var sizer = $('sizer');
        sizer.style.width = Math.ceil(w * scale) + 'px';
        sizer.style.height = Math.ceil(h * scale) + 'px';
      };
      frame.srcdoc = html;
    }, function () {
      alert('This copy could not be opened.');
    });
  }

  function showList() {
    var list = $('list');
    if (!fs) { $('empty').hidden = false; return; }
    read('offline/index.json').then(function (raw) {
      var index = JSON.parse(raw);
      var items = index && index.v === 1 && Array.isArray(index.items) ? index.items : [];
      if (!items.length) { $('empty').hidden = false; return; }
      items.forEach(function (item) {
        if (!item || typeof item.id !== 'string') return;
        var li = document.createElement('li');
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'item';
        var name = document.createElement('span');
        name.textContent = item.title || 'Résumé';
        var when = document.createElement('small');
        when.textContent = dateLabel(item.updated_at);
        b.appendChild(name);
        b.appendChild(when);
        b.addEventListener('click', function () { openCopy(item); });
        li.appendChild(b);
        list.appendChild(li);
      });
    }, function () { $('empty').hidden = false; });
  }

  $('retry').addEventListener('click', function (e) { tryAgain(e.currentTarget); });
  $('close').addEventListener('click', function () {
    $('viewer').classList.remove('open');
    $('frame').srcdoc = '';
  });
  window.addEventListener('online', function () { tryAgain(null); });

  // Capacitor shows this page for network failures only (NavigationFilter.swift),
  // but a flaky moment can pass: if the site answers already, go straight back.
  showList();
  if (navigator.onLine !== false) tryAgain(null);
})();
