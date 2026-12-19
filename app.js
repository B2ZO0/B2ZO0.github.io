// Portfolio d'Enzo MARECHAL : lecteur de procédures et fil de veille. Rien d'autre.
(function () {
  'use strict';
  var DOCS = window.DOCS || {};
  var reader = document.getElementById('reader');
  var pages = document.getElementById('readerPages');
  var title = document.getElementById('readerTitle');
  var pdf = document.getElementById('readerPdf');

  function openDoc(key) {
    var d = DOCS[key];
    if (!d) return;
    // sur téléphone, le PDF s'ouvre dans la visionneuse du téléphone, où l'on peut zoomer
    var small = window.matchMedia && window.matchMedia('(max-width: 700px)').matches;
    if (small || !reader || typeof reader.showModal !== 'function') { window.location.href = d.pdf; return; }
    title.textContent = d.title;
    pdf.href = d.pdf;
    pages.textContent = '';
    if (d.fiche) {
      var note = document.createElement('p');
      note.className = 'reader__note';
      note.textContent = 'Écrans commentés · illustrations avec des valeurs d’exemple';
      pages.appendChild(note);
      var f = new Image();
      f.src = d.fiche; f.alt = d.title + ' : écrans commentés'; f.width = 1429; f.height = 2021;
      pages.appendChild(f);
      var note2 = document.createElement('p');
      note2.className = 'reader__note';
      note2.textContent = 'La procédure';
      pages.appendChild(note2);
    }
    for (var i = 1; i <= d.pages; i++) {
      var img = new Image();
      img.src = 'procedures/' + key + '-p' + i + '.webp';
      img.alt = d.title + ', page ' + i + ' sur ' + d.pages;
      img.width = 1241; img.height = 1754;
      if (i > 2) img.loading = 'lazy';
      pages.appendChild(img);
    }
    reader.showModal();
    pages.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
  }
  function closeDoc() { if (reader && reader.open) reader.close(); }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-doc]');
    if (b) { e.preventDefault(); openDoc(b.getAttribute('data-doc')); }
  });
  if (reader) {
    document.getElementById('readerClose').addEventListener('click', closeDoc);
    reader.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
    reader.addEventListener('click', function (e) { if (e.target === reader) closeDoc(); });
  }

  // ------------------------------------------------ clair / sombre
  var root = document.documentElement;
  var themeBtns = Array.prototype.slice.call(document.querySelectorAll('.theme-btn-none'));
  var label = function () {
    var dark = root.getAttribute('data-theme') === 'dark';
    themeBtns.forEach(function (b) {
      var t = b.querySelector('.theme-btn__txt');
      if (t) t.textContent = dark ? 'Mode clair' : 'Mode sombre';
      b.setAttribute('aria-label', dark ? 'Passer en mode clair' : 'Passer en mode sombre');
    });
  };
  themeBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('em-theme', next); } catch (e) {}
      label();
    });
  });
  label();

  // ------------------------------------------------ apparition douce des blocs
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); revealer.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 60 + 'ms';
      revealer.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // ------------------------------------------------ titres de section : le néon s'allume en arrivant à l'écran
  var heads = Array.prototype.slice.call(document.querySelectorAll('.h'));
  if ('IntersectionObserver' in window) {
    var lighter = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-lit'); lighter.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    heads.forEach(function (h) { lighter.observe(h); });
  } else {
    heads.forEach(function (h) { h.classList.add('is-lit'); });
  }

  // ------------------------------------------------ fil de veille (page Veille)
  var list = document.getElementById('feedList');
  if (list) {
    var FEEDS = {
      cert: { url: 'https://www.cert.ssi.gouv.fr/alerte/feed/', site: 'https://www.cert.ssi.gouv.fr/alerte/', name: 'CERT-FR' },
      itc: { url: 'https://www.it-connect.fr/feed/', site: 'https://www.it-connect.fr/', name: 'IT-Connect' }
    };
    var showFeed = function (k) {
      var f = FEEDS[k];
      var fail = function () {
        list.textContent = '';
        var li = document.createElement('li'); li.className = 'feed__msg';
        li.append('Le fil ne répond pas pour le moment. À lire directement sur ');
        var a = document.createElement('a'); a.href = f.site; a.target = '_blank'; a.rel = 'noopener'; a.textContent = f.name;
        li.append(a, '.'); list.appendChild(li);
      };
      list.innerHTML = '<li class="feed__msg">Chargement…</li>';
      fetch('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(f.url))
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (!data || data.status !== 'ok' || !data.items || !data.items.length) return fail();
          list.textContent = '';
          data.items.slice(0, 6).forEach(function (it) {
            var li = document.createElement('li');
            var a = document.createElement('a'); a.href = it.link; a.target = '_blank'; a.rel = 'noopener'; a.textContent = it.title;
            var t = document.createElement('time');
            var d = new Date((it.pubDate || '').replace(' ', 'T'));
            t.textContent = isNaN(d) ? '' : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
            li.append(a, t); list.appendChild(li);
          });
        })
        .catch(fail);
    };
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.feedtabs button'));
    tabs.forEach(function (b) {
      b.addEventListener('click', function () {
        tabs.forEach(function (x) { x.classList.toggle('is-on', x === b); });
        showFeed(b.getAttribute('data-feed'));
      });
    });
    showFeed('cert');
  }

  // ------------------------------------------------ menu sur téléphone
  var menu = document.getElementById('menu');
  var navEl = document.getElementById('nav');
  if (menu && navEl) {
    menu.addEventListener('click', function () {
      var open = navEl.classList.toggle('open');
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
})();
