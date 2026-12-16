/* islamducoran.fr — Coran mot à mot : clic sur un mot arabe d'un verset → racine, lemme, occurrences.
   Données : /assets/lab/ (Quranic Arabic Corpus v0.4, voir /laboratoire/). */
(function () {
  'use strict';
  var verses = document.querySelectorAll('.verset[data-ref] .verset__arabe');
  if (!verses.length) return;
  var DIAC = /[ً-ٰٟۖ-ۭـ]/g;
  var MAPN = { 'ٱ': 'ا', 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ى': 'ي', 'ؤ': 'و', 'ئ': 'ي' };
  function norm(t) { return t.replace(DIAC, '').replace(/[ٱأإآىؤئ]/g, function (c) { return MAPN[c]; }).replace(/[اءةه]/g, function (c) { return c === 'ة' ? 'ه' : ''; }); }
  var SYM = /^[؀-؅ۖ-ۭ۝࣢٠-٩\s]+$/;
  var cache = {}, occ = null;
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function getJSON(n) {
    if (cache[n]) return cache[n];
    cache[n] = fetch('/assets/lab/' + n + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); });
    return cache[n];
  }

  // Alignement des mots du site avec ceux du corpus (le site sépare parfois un mot en deux).
  function align(tokens, words) {
    var map = [], j = 0, i = 0;
    while (i < tokens.length && j < words.length) {
      var a = norm(tokens[i]), b = norm(words[j][0]);
      if (a === b) { map[i] = j; i++; j++; }
      else if (tokens[i + 1] !== undefined && a + norm(tokens[i + 1]) === b) { map[i] = j; map[i + 1] = j; i += 2; j++; }
      else if (words[j + 1] && a === b + norm(words[j + 1][0])) { map[i] = j; i++; j += 2; }
      else if (tokens[i + 1] !== undefined && norm(tokens[i + 1]) === b) { i++; }
      else if (words[j + 1] && a === norm(words[j + 1][0])) { j++; }
      else { i++; j++; }
    }
    return map;
  }

  function enhance(el) {
    var m = (el.closest('.verset').getAttribute('data-ref') || '').match(/^S\.(\d+):(\d+)$/);
    if (!m) return;
    var s = +m[1], v = m[2];
    getJSON('s' + s).then(function (d) {
      var e = d[v]; if (!e) return;
      var toks = el.textContent.split(/\s+/).filter(Boolean);
      var real = [], idx = [];
      toks.forEach(function (t, k) { if (!SYM.test(t)) { real.push(t); idx.push(k); } });
      var map = align(real, e.w), html = [], r = 0;
      toks.forEach(function (t, k) {
        if (SYM.test(t)) { html.push(esc(t)); return; }
        var cw = map[r]; r++;
        if (cw === undefined || !e.w[cw]) { html.push(esc(t)); return; }
        var w = e.w[cw];
        html.push('<span class="mot" tabindex="0" role="button" data-s="' + s + '" data-v="' + v + '" data-root="' + esc(w[1]) + '" data-lem="' + esc(w[2]) + '" title="Racine et occurrences">' + esc(t) + '</span>');
      });
      el.innerHTML = html.join(' ');
    }).catch(function () {});
  }
  var seen = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (x) { if (x.isIntersecting) { seen.unobserve(x.target); enhance(x.target); } });
  }, { rootMargin: '600px' }) : null;
  verses.forEach(function (el) { seen ? seen.observe(el) : enhance(el); });

  // Astuce unique en tête de la lecture
  var first = document.querySelector('.verset[data-ref]');
  if (first && first.parentNode && !document.getElementById('mot-astuce')) {
    var p = document.createElement('p'); p.id = 'mot-astuce'; p.className = 'mot-astuce no-print';
    p.textContent = 'Cliquez sur un mot arabe pour voir sa racine, son lemme et ses occurrences dans le Coran.';
    first.parentNode.insertBefore(p, first);
  }

  // Panneau
  var panel = document.createElement('div');
  panel.id = 'mot-panel'; panel.className = 'mot-panel no-print'; panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Racine et occurrences');
  document.body.appendChild(panel);
  function close() { panel.hidden = true; document.querySelectorAll('.mot--meme,.mot--sel').forEach(function (n) { n.classList.remove('mot--meme', 'mot--sel'); }); }
  function openWord(sp) {
    var root = sp.getAttribute('data-root'), lem = sp.getAttribute('data-lem');
    document.querySelectorAll('.mot--meme,.mot--sel').forEach(function (n) { n.classList.remove('mot--meme', 'mot--sel'); });
    sp.classList.add('mot--sel');
    if (root) document.querySelectorAll('.mot[data-root="' + root + '"]').forEach(function (n) { if (n !== sp) n.classList.add('mot--meme'); });
    try { if (window.umami) window.umami.track('Mot', { racine: root || 'sans racine' }); } catch (e) {}
    var base = '<button type="button" class="mot-panel__x" aria-label="Fermer">✕</button><div class="mot-panel__mot" dir="rtl">' + esc(sp.textContent) + '</div>';
    if (!root) {
      panel.innerHTML = base + '<p class="mot-panel__l">Lemme : <span dir="rtl">' + esc(lem || '—') + '</span></p><p class="mot-panel__n">Ce mot n\'a pas de racine dans le corpus (particule, pronom ou nom propre).</p>';
      panel.hidden = false; return;
    }
    panel.innerHTML = base + '<p class="mot-panel__l">Racine : <b dir="rtl">' + esc(root.split('').join(' ')) + '</b> · Lemme : <span dir="rtl">' + esc(lem || '—') + '</span></p><p class="mot-panel__n">Chargement…</p>';
    panel.hidden = false;
    (occ || (occ = getJSON('occ'))).then(function (o) {
      var lems = o[root] || {}, tot = 0; Object.keys(lems).forEach(function (l) { tot += lems[l].split(' ').length; });
      var mine = (lems[lem] || '').split(' ').filter(Boolean);
      var refs = mine.slice(0, 8).map(function (r) { var p = r.split(':'); return '<a href="/laboratoire/?q=' + p[0] + ':' + p[1] + '">' + p[0] + ':' + p[1] + '</a>'; }).join(' · ');
      panel.innerHTML = base +
        '<p class="mot-panel__l">Racine : <b dir="rtl">' + esc(root.split('').join(' ')) + '</b> · Lemme : <span dir="rtl">' + esc(lem || '—') + '</span></p>' +
        '<p class="mot-panel__n">Ce lemme : ' + mine.length + ' occurrence' + (mine.length > 1 ? 's' : '') + ' · racine entière : ' + tot + '</p>' +
        (refs ? '<p class="mot-panel__r">' + refs + (mine.length > 8 ? ' …' : '') + '</p>' : '') +
        '<p class="mot-panel__go"><a href="/laboratoire/?q=' + encodeURIComponent(root) + '">Toutes les occurrences de la racine →</a></p>';
    }).catch(function () { panel.querySelector('.mot-panel__n').textContent = 'Occurrences indisponibles pour le moment.'; });
  }
  document.addEventListener('click', function (e) {
    var sp = e.target.closest && e.target.closest('.mot');
    if (sp) { openWord(sp); return; }
    if (e.target.closest && e.target.closest('.mot-panel__x')) { close(); return; }
    if (!e.target.closest || !e.target.closest('#mot-panel')) { if (!panel.hidden) close(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) close();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('mot')) { e.preventDefault(); openWord(e.target); }
  });
})();
