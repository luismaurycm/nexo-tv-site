// Selector de idioma sin compilar nada: cada página trae un bloque
// <section data-lang="xx"> por idioma y aquí se muestra sólo uno.
// Orden de prioridad: ?lang=xx, lo elegido antes, el idioma del navegador, inglés.
(function () {
  var codes = ['es', 'en', 'fr', 'de', 'pt'];
  var names = { es: 'ES', en: 'EN', fr: 'FR', de: 'DE', pt: 'PT' };
  document.documentElement.classList.add('js');

  function pick() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && codes.indexOf(q) >= 0) return q;
    try {
      var saved = localStorage.getItem('nexo-lang');
      if (saved && codes.indexOf(saved) >= 0) return saved;
    } catch (e) {}
    var langs = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < langs.length; i++) {
      var c = String(langs[i]).slice(0, 2).toLowerCase();
      if (codes.indexOf(c) >= 0) return c;
    }
    return 'en';
  }

  function apply(code) {
    document.documentElement.lang = code;
    document.querySelectorAll('[data-lang]').forEach(function (el) {
      el.classList.toggle('show', el.getAttribute('data-lang') === code);
    });
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.code === code);
    });
    // Los enlaces entre páginas conservan el idioma.
    document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
      a.href = a.getAttribute('href').split('?')[0] + '?lang=' + code;
    });
    var t = document.querySelector('[data-lang="' + code + '"] [data-title]');
    if (t) document.title = t.getAttribute('data-title');
    try { localStorage.setItem('nexo-lang', code); } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    var box = document.querySelector('.langs');
    if (box) {
      codes.forEach(function (c) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = names[c];
        b.dataset.code = c;
        b.addEventListener('click', function () { apply(c); });
        box.appendChild(b);
      });
    }
    apply(pick());
  });
})();
