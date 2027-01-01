/* ════════════════════════════════════════════════
   ÉCOUTE CONTINUE — islamducoran.fr  (/ecoute/)
   Trois modes : bloc par bloc, sourate par sourate, livre entier.
   Textes : /assets/lab/v/sN.json (déjà utilisés par l'Atelier).
   Blocs : _data/verse_bridge.yml (injectés par la page).
   Audio : everyayah.com, Ḥuṣarī 128 kbps (même source que audio.js).
════════════════════════════════════════════════ */
(function () {
  'use strict';
  var root = document.getElementById('ecoute');
  if (!root) return;
  var D = window.ECOUTE || { titles: {}, bridge: {} };
  var BASE = 'https://everyayah.com/data/Husary_128kbps/';
  /* nombre de versets de chacune des 114 sourates (total 6 236) */
  var COUNTS = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
  var TOTAL = 6236, CUM = [0];
  COUNTS.forEach(function (c, i) { CUM[i + 1] = CUM[i] + c; });

  var $ = function (id) { return document.getElementById(id); };
  var el = { sel: $('ec-sel'), chips: $('ec-chips'), list: $('ec-list'), status: $('ec-status'), chain: $('ec-chain'),
    chainL: $('ec-chain-l'), resume: $('ec-resume'), seg: $('ec-seg').firstElementChild, now: $('ec-now'), pos: $('ec-pos'),
    play: $('ec-play'), prev: $('ec-prev'), next: $('ec-next'), rate: $('ec-rate'), timer: $('ec-timer'), rep: $('ec-rep'), scope: $('ec-scope'), follow: $('ec-follow'), dock: $('ec-dock'), dref: $('ec-defil-ref'), dtrain: $('ec-defil-train'), segw: $('ec-seg'), sl: $('ec-sl'), livre: $('ec-livre'), selL: document.querySelector('.ec-pick__l'),
    tileR: $('ec-tile-r'), lvS: $('ec-lv-s'), lvP: $('ec-lv-p'), lvSegs: $('ec-lv-segs'), lvRef: $('ec-lv-ref'), lvTx: $('ec-lv-tx'), pills: document.querySelectorAll('.ec-pill[data-t]'), goto: $('ec-goto'), debut: $('ec-debut') };

  var S = 1, entries = [], blocks = [], idx = 0, sub = 0;   // position : sourate, entrée (a..z), verset dans l'entrée
  var touched = false, stopEnd = false, mode = 'bloc', chain = false, playing = false, follow = true, rate = 1;
  var repN = 1, repDone = 0, blockDone = 0, scope = 'verset', lastG = 0, cache = {}, lastF = 0, ap = 0, timerId = 0, loadTok = 0, shown = '', tw = 0, tc = 0;
  var players = [new Audio(), new Audio()];
  /* horodatage exact des mots (alignement forcé sur les fichiers audio) : /assets/lab/t/sN.json ; absent ou peu fiable → estimation */
  var TT = {}, CONF_MIN = 0.35;
  function fetchT(n) {
    if (n in TT) return; TT[n] = null;
    fetch('/assets/lab/t/s' + n + '.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { TT[n] = j; }).catch(function () {});
  }
  players.forEach(function (p) { p.preload = 'auto'; });

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function md(s) { return esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>'); }
  /* mots : chaque mot (porteur d'une lettre) devient <span class="w" data-n="poids"> ; la ponctuation et les signes de pause restent hors des mots */
  var LET = /\p{L}/gu;
  function weight(w) { var m = w.match(LET); return m ? m.length : 0; }
  function wrapW(s, italics) {
    var out = '';
    String(s).replace(italics ? /\*([^*]+)\*|[^*]+/g : /[\s\S]+/g, function (seg, em) {
      var isEm = italics && typeof em === 'string' && em !== '', txt = isEm ? em : seg;
      txt.split(/(\s+)/).forEach(function (tok) {
        if (!tok) return;
        var n = /^\s+$/.test(tok) ? 0 : weight(tok), h = esc(tok);
        if (isEm) h = '<em>' + h + '</em>';
        out += n ? '<span class="w" data-n="' + n + '">' + h + '</span>' : h;
      });
    });
    return out;
  }
  function pad(n) { return ('000' + n).slice(-3); }
  function url(s, v) { return BASE + pad(s) + pad(v) + '.mp3'; }
  function sname(n) { var t = D.titles[n] || ('Sourate ' + n); return t.replace(/^Sourate\s+/, ''); }
  function say(m) { el.status.textContent = m; }
  function save() {
    if (!touched) return;   /* le chargement initial ne doit pas écraser la position à reprendre */
    var v = entries[idx] ? entries[idx].a + sub : 1;
    try {
      localStorage.setItem('ecoute.pos', JSON.stringify({ s: S, v: entries[idx] ? entries[idx].a : 1 }));
      var pg = prog(); if (!(pg[S] >= v)) { pg[S] = v; localStorage.setItem('ecoute.prog', JSON.stringify(pg)); }
    } catch (e) {}
  }
  function prog() { try { return JSON.parse(localStorage.getItem('ecoute.prog') || '{}') || {}; } catch (e) { return {}; } }
  function saved() { try { return JSON.parse(localStorage.getItem('ecoute.pos') || 'null'); } catch (e) { return null; } }

  /* ── données ── */
  function fetchS(n) {
    return cache[n] || (cache[n] = fetch('/assets/lab/v/s' + n + '.json').then(function (r) {
      if (!r.ok) throw new Error(r.status); return r.json();
    }).catch(function (e) { delete cache[n]; throw e; }));
  }
  function blocksOf(n, ents) {
    var b = (D.bridge['s' + n] || []).slice();
    if (!b.length) b = [{ f: ents[0].a, t: ents[ents.length - 1].z, u: '', n: '' }];
    return b;
  }
  function blockIndex(a) {
    for (var k = 0; k < blocks.length; k++) if (a >= blocks[k].f && a <= blocks[k].t) return k;
    return Math.max(0, blocks.length - 1);
  }

  /* ── rendu ── */
  function render() {
    var h = '', lastB = -1; HL.i = -1; HL.set = [];
    entries.forEach(function (e, i) {
      var b = blockIndex(e.a); e.b = b;
      if (b !== lastB) {
        lastB = b; var B = blocks[b];
        h += '<h2 class="ec-b" id="ec-b' + b + '" data-b="' + b + '"><span class="ec-b__e"></span><span class="ec-b__n">Bloc ' + (b + 1) + ' / ' + blocks.length + ' · S' + S + ':' + B.f + '–' + B.t + '</span>' +
          (B.n ? '<span class="ec-b__t">' + esc(B.n) + '</span>' : '') +
          (B.u ? '<a class="ec-b__a" href="' + esc(B.u) + '">Ouvrir l\'étude</a>' : '') + '</h2>';
      }
      var ref = 'S' + S + ':' + e.a + (e.z > e.a ? '–' + e.z : '');
      h += '<article class="ec-v" id="ec-v' + i + '" data-i="' + i + '" data-b="' + b + '">' +
        '<button type="button" class="ec-ref" data-i="' + i + '" aria-label="Écouter à partir de ' + ref + '">▶ ' + ref + '</button>' +
        '<div class="ec-ar" lang="ar" dir="rtl">' + wrapW(e.ar) + '</div>' +
        '<p class="ec-trl">' + wrapW(e.trl) + '</p><p class="ec-trad">' + wrapW(e.trad, true) + '</p><div class="ec-bar"><i></i></div></article>';
    });
    el.list.innerHTML = h;
    var c = '';
    blocks.forEach(function (B, k) { c += '<button type="button" class="bloc-chip" data-b="' + k + '"><span class="bloc-chip__n">' + (k + 1) + '</span><span class="bloc-chip__t">S' + S + ':' + B.f + '–' + B.t + '</span></button>'; });
    el.chips.innerHTML = blocks.length > 1 ? c : '';
    el.sel.value = String(S);
    buildSeg();
  }
  /* ── barre de progression : un segment par bloc (mode bloc), sinon une barre continue ── */
  var segs = [];
  function buildSeg() {
    var h = '';
    if (mode === 'bloc' && blocks.length > 1) { for (var k = 0; k < blocks.length; k++) h += '<b class="ec-seg__b"><i></i></b>'; el.segw.classList.add('ec-seg--blocs'); }
    else { h = '<i></i>'; el.segw.classList.remove('ec-seg--blocs'); }
    el.segw.innerHTML = h;
    segs = el.segw.classList.contains('ec-seg--blocs') ? [].slice.call(el.segw.children) : [];
    el.seg = segs.length ? null : el.segw.firstElementChild;
  }
  function setSeg(pct, e) {
    if (!segs.length) { if (el.seg) el.seg.style.width = pct + '%'; return; }
    segs.forEach(function (b, k) { b.firstChild.style.width = k < e.b ? '100%' : k === e.b ? pct + '%' : '0'; b.classList.toggle('is-done', k < e.b); b.classList.toggle('is-on', k === e.b); });
  }
  /* ── mode « Le livre en entier » : tuiles, barre des 114 sourates ── */
  (function () { var h = ''; for (var k = 1; k <= 114; k++) h += '<i data-s="' + k + '" title="' + esc(sname(k)) + '"></i>'; el.lvSegs.innerHTML = h; })();
  function updLivre() {
    var e = entries[idx]; if (!e || mode !== 'livre') return;
    var v = e.a + sub, pct = (CUM[S - 1] + v) / TOTAL * 100;
    el.lvS.textContent = 'Sourate ' + S + (playing ? ' · en lecture' : '');
    el.lvP.textContent = Math.round(pct) + ' % des versets lus';
    el.lvSegs.childNodes.forEach(function (n, k) { n.className = k + 1 < S ? 'is-done' : k + 1 === S ? 'is-on' : ''; });
    el.lvRef.textContent = 'S.' + S + ':' + v + ' · bloc ' + (e.b + 1) + ' / ' + blocks.length;
    el.lvTx.innerHTML = md(e.trad);
    var r = saved(); el.tileR.textContent = r ? 'S' + r.s + ':' + r.v : 'S' + S + ':' + v;
  }
  /* ── mode « Sourate par sourate » : liste des 114 sourates ── */
  (function () {
    var h = '';
    for (var k = 1; k <= 114; k++) {
      var nm = sname(k).replace(/^\d+\s·\s/, '').split(' — ')[0];
      h += '<button type="button" class="ec-sr" role="listitem" data-s="' + k + '"><span class="ec-sr__i" aria-hidden="true">▶</span><span class="ec-sr__n">' + k + '</span>' +
        '<span class="ec-sr__t"><span class="ec-sr__nm">' + esc(nm) + '</span><span class="ec-sr__d"></span><span class="ec-sr__b"><i></i></span></span></button>';
    }
    el.sl.innerHTML = h;
  })();
  function updSL() {
    var pg = prog();
    el.sl.childNodes.forEach(function (n) {
      var k = +n.dataset.s, c = COUNTS[k - 1], v = Math.min(c, pg[k] || 0), cur = (k === S && entries.length);
      if (cur) v = Math.max(v, entries[idx].a + sub);
      var done = v >= c && (!cur || v >= c);
      n.classList.toggle('is-on', !!cur); n.classList.toggle('is-done', done && !cur);
      n.querySelector('.ec-sr__i').textContent = cur ? (playing ? '❚❚' : '▶') : done ? '✓' : '▶';
      n.querySelector('.ec-sr__d').textContent = c + ' versets' + (done && !cur ? ' · écoutée' : v > 1 || cur ? ' · verset ' + v + ' sur ' + c : '');
      n.querySelector('.ec-sr__b i').style.width = (v / c * 100) + '%';
      if (cur) n.setAttribute('aria-current', 'true'); else n.removeAttribute('aria-current');
    });
  }
  /* ── mode « Bloc par bloc » : bloc lu / en lecture / suivant, les autres blocs sont masqués ── */
  function updBlocs() {
    var e = entries[idx]; if (!e) return; var b = e.b;
    el.list.querySelectorAll('[data-b]').forEach(function (n) {
      var k = +n.dataset.b, st = k === b ? 'cur' : k === b - 1 ? 'lu' : k === b + 1 ? 'suiv' : 'hors';
      n.setAttribute('data-st', st);
      var t = n.querySelector('.ec-b__e'); if (t) t.textContent = st === 'lu' ? 'Lu' : st === 'cur' ? (playing ? 'En lecture' : 'Bloc courant') : st === 'suiv' ? 'Suivant' : '';
    });
  }
  /* ── bandeau défilant : traduction française, glissée au rythme de la voix ── */
  function setDefil() {
    var e = entries[idx]; if (!e) return;
    var k = S + ':' + idx; if (shown === k) return; shown = k;
    var ref = 'S' + S + ':' + e.a + (e.z > e.a ? '–' + e.z : '');
    el.dref.textContent = sname(S).replace(/^\d+\s·\s/, '').split(' — ')[0] + ' · ' + ref + ' →';
    el.dref.href = '/sourate/' + S + '/#ayah-s-' + S + '-' + e.a;
    el.dtrain.innerHTML = md(e.trad);
    measure();
  }
  function measure() { tw = el.dtrain.offsetWidth; tc = el.dtrain.parentNode.clientWidth; }
  function slide(g) {
    var pad = 16, x;
    if (tw + 2 * pad <= tc) x = (tc - tw) / 2;
    else x = pad - (tw + 2 * pad - tc) * Math.min(1, Math.max(0, g));
    el.dtrain.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
  }
  function mark() {
    var cur = el.list.querySelector('.ec-v.on'); if (cur) cur.classList.remove('on');
    var e = entries[idx]; if (!e) return;
    var node = $('ec-v' + idx); if (node) node.classList.add('on');
    el.list.querySelectorAll('.ec-v').forEach(function (n, i) { n.classList.toggle('done', i < idx); });
    el.chips.querySelectorAll('.bloc-chip').forEach(function (n, k) { n.classList.toggle('is-on', k === e.b); });
    setDefil();
    var v = e.a + sub;
    el.now.textContent = mode === 'bloc' ? 'Bloc ' + (e.b + 1) + ' / ' + blocks.length + ' · S.' + S + ':' + blocks[e.b].f + (blocks[e.b].t > blocks[e.b].f ? '–' + blocks[e.b].t : '') : sname(S).replace(/^\d+\s·\s/, 'S' + S + ' · ').split(' — ')[0] + ' · bloc ' + (e.b + 1) + '/' + blocks.length + ' · verset ' + v;
    var pct = (CUM[S - 1] + v) / TOTAL * 100;
    el.pos.textContent = mode === 'livre' ? Math.round(pct) + ' % du livre' : '';
    el.play.textContent = playing ? '❚❚ Pause' : '▶ Lecture';
    updBlocs(); updLivre(); updSL();
    document.title = (playing ? '▶ ' : '') + 'Écouter · S' + S + ':' + v + ' — islamducoran.fr';
  }
  /* surveillance mot à mot : chaque langue avance en proportion de la durée de l'audio (pas d'horodatage mot à mot disponible : estimation par longueur des mots) */
  var HL = { i: -1, set: [] };
  function prep(i) {
    var n = $('ec-v' + i); if (!n) return null;
    if (n._hl) return n._hl;
    var H = [];
    ['.ec-ar', '.ec-trl', '.ec-trad'].forEach(function (sel) {
      var ws = [].slice.call(n.querySelectorAll(sel + ' .w')), tot = 0, c = 0;
      ws.forEach(function (w) { tot += +w.dataset.n; });
      var list = ws.map(function (w) { var a = c / tot; c += +w.dataset.n; return { w: w, a: a, z: c / tot }; });
      H.push(list);
    });
    return (n._hl = H);
  }
  function clearHL() { if (HL.i < 0) return; var n = $('ec-v' + HL.i); if (n) n.querySelectorAll('.w.on').forEach(function (w) { w.classList.remove('on'); }); HL.i = -1; HL.set = []; }
  /* position (0..1) dans le texte arabe du verset d'après l'instant exact de chaque mot ; null si indisponible */
  function exactQ(H, p) {
    var e = entries[idx]; if (!p || !e || e.a !== e.z || !p.duration || !H) return null;
    var T = TT[S] && TT[S].v && TT[S].v[e.a], L = H[0];
    if (!T || T.c < CONF_MIN || !L || !L.length || T.w.length !== 2 * L.length) return null;
    if (Math.abs(p.duration - T.d) > Math.max(0.25, T.d * 0.015)) return null;
    var w = T.w, n = L.length, ct = p.currentTime, j = -1, k;
    for (k = 0; k < n; k++) { if (w[2 * k] <= ct) j = k; else break; }
    if (j < 0) return 0;
    var s1 = j + 1 < n ? w[2 * j + 2] : w[2 * j + 1] + 0.3;
    var fr = Math.min(0.98, Math.max(0, (ct - w[2 * j]) / Math.max(0.05, s1 - w[2 * j])));
    return L[j].a + fr * (L[j].z - L[j].a);
  }
  function hl(g, qx) {
    if (HL.i !== idx) clearHL();
    var H = prep(idx); if (!H) return; HL.i = idx;
    var q = (qx !== null && qx !== undefined) ? qx : Math.min(1, Math.max(0, (g - 0.02) / 0.96));
    H.forEach(function (list, k) {
      if (!list.length) return;
      var j = 0; while (j < list.length - 1 && q >= list[j].z) j++;
      if (HL.set[k] !== j) { if (HL.set[k] !== undefined) list[HL.set[k]].w.classList.remove('on'); list[j].w.classList.add('on'); HL.set[k] = j; }
    });
  }
  function bar(f, p) {
    var e = entries[idx]; if (!e) return;
    var n = $('ec-v' + idx); if (!n) return;
    var span = e.z - e.a + 1, g = Math.min(1, (sub + f) / span);
    n.querySelector('.ec-bar i').style.width = (g * 100) + '%';
    var qx = exactQ(prep(idx), p);
    slide(qx !== null ? (sub + qx) / span : g); lastG = g; lastF = f; hl(g, qx);
    if (mode === 'livre') setSeg((CUM[S - 1] + e.a + sub - 1 + f) / TOTAL * 100, e);
    else { var B = blocks[e.b], sp = mode === 'bloc' ? (B.t - B.f + 1) : COUNTS[S - 1], st = mode === 'bloc' ? B.f : 1;
      setSeg(Math.min(100, (e.a + sub - st + f) / sp * 100), e); }
  }
  function scrollTo() {
    if (!follow) return;
    var n = $('ec-v' + idx); if (!n) return;
    n.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* ── chargement d'une sourate ── */
  function loadS(n, i, andPlay, quiet) {
    var tok = ++loadTok;
    fetchT(n);
    say('Chargement de la sourate ' + n + '…');
    return fetchS(n).then(function (ents) {
      if (tok !== loadTok) return;
      S = n; entries = ents; blocks = blocksOf(n, ents);
      render();
      idx = Math.max(0, Math.min(entries.length - 1, i || 0)); sub = 0;
      players.forEach(function (p) { delete p.dataset.k; });
      mark(); bar(0); save(); hash();
      if (andPlay) startUnit(); else say('Prêt : S' + S + '. Appuyez sur Lecture.');
      if (!quiet) scrollTo();
    }).catch(function () { say('La sourate ' + n + ' n\'a pas pu être chargée. Vérifiez la connexion et réessayez.'); playing = false; mark(); });
  }
  function hash() { try { history.replaceState(null, '', '#s' + S + (entries[idx] ? ':' + entries[idx].a : '')); } catch (e) {} }
  function entryFor(v) { for (var i = 0; i < entries.length; i++) if (v >= entries[i].a && v <= entries[i].z) return i; return 0; }

  /* ── lecture ── */
  function key(i, k) { return S + ':' + entries[i].a + ':' + k; }
  function setSrc(p, s, v, k) { var u = url(s, v); if (p.dataset.u !== u) { p.src = u; p.dataset.u = u; } p.dataset.k = k; }
  function startUnit() {
    var e = entries[idx]; if (!e) return;
    var p = players[ap];
    setSrc(p, S, e.a + sub, key(idx, sub));
    p.playbackRate = rate; p.currentTime = 0; repDone = 0; blockDone = 0;
    mark(); bar(0); save();
    if (playing) p.play().then(function () { say('Lecture en continu. Le texte suit la voix.'); preload(); }).catch(fail);
  }
  function peek() { /* prochain verset dans la même sourate, sinon null */
    var e = entries[idx]; if (!e) return null;
    if (e.a + sub < e.z) return { s: S, v: e.a + sub + 1 };
    if (idx + 1 < entries.length) return { s: S, v: entries[idx + 1].a };
    return null;
  }
  function preload() { var n = peek(); if (n) setSrc(players[1 - ap], n.s, n.v, 'pre'); }
  function fail() { playing = false; mark(); say('Le son ne peut pas démarrer (réseau ou autorisation du navigateur). Appuyez de nouveau sur Lecture.'); }
  function atEnd() {
    playing = false; mark();
    var e = entries[idx];
    if (mode === 'bloc') say('Fin du bloc ' + (e.b + 1) + '. Appuyez sur Suivant ou cochez « Enchaîner les blocs ».');
    else say('Fin de la sourate ' + S + '.');
  }
  function advance() {
    var e = entries[idx];
    if (e.a + sub < e.z) { sub++; ap = 1 - ap; players[ap].playbackRate = rate; return playNow(); }
    /* fin d'un bloc, répétition « par bloc » : on reprend au premier verset du bloc */
    if (scope === 'bloc' && (idx + 1 >= entries.length || blockIndex(entries[idx + 1].a) !== e.b) && (repN === 0 || blockDone < repN - 1)) {
      blockDone++;
      for (var f = 0; f < entries.length; f++) if (entries[f].b === e.b) break;
      idx = f; sub = 0; ap = 1 - ap; players[ap].playbackRate = rate;
      say(repN === 0 ? 'Bloc répété en boucle.' : 'Bloc répété : ' + (blockDone + 1) + ' / ' + repN + '.');
      return playNow(true);
    }
    if (idx + 1 < entries.length) {
      var nb = blockIndex(entries[idx + 1].a);
      if (mode === 'bloc' && !chain && nb !== e.b) { sub = 0; idx++; ap = 1 - ap; mark(); bar(0); save(); return atEnd(); }
      idx++; sub = 0; ap = 1 - ap; players[ap].playbackRate = rate; return playNow(true);
    }
    /* fin de sourate */
    if (stopEnd) { stopEnd = false; el.timer.value = '0'; syncPills(); playing = false; players.forEach(function (p) { p.pause(); }); mark(); return say('Minuteur : lecture arrêtée à la fin de la sourate ' + S + '.'); }
    if (mode === 'livre' || (mode === 'sourate' && chain)) {
      if (S < 114) return loadS(S + 1, 0, true);
      playing = false; mark(); return say('Fin du livre : les 114 sourates ont été écoutées.');
    }
    atEnd();
  }
  function playNow(scroll) {
    var p = players[ap], e = entries[idx];
    if (p.dataset.k !== 'pre' || p.dataset.u !== url(S, e.a + sub)) setSrc(p, S, e.a + sub, key(idx, sub)); else p.dataset.k = key(idx, sub);
    p.currentTime = 0; p.playbackRate = rate; repDone = 0;
    mark(); bar(0); save(); hash();
    if (scroll) scrollTo();
    p.play().then(preload).catch(fail);
  }
  players.forEach(function (p, k) {
    p.addEventListener('ended', function () {
      if (k !== ap || !playing) return;
      if (scope === 'verset' && (repN === 0 || repDone < repN - 1)) { repDone++; p.currentTime = 0; p.playbackRate = rate; say(repN === 0 ? 'Répétition en boucle.' : 'Répétition ' + (repDone + 1) + ' / ' + repN + '.'); p.play().catch(fail); return; }
      advance();
    });
    p.addEventListener('error', function () { if (k === ap && playing) fail(); });
  });

  function play() { touched = true; playing = true; mark(); startUnit(); scrollTo(); }
  function pause() { playing = false; players[ap].pause(); mark(); say('En pause.'); }
  function jump(i, andPlay) {
    touched = true;
    players.forEach(function (p) { p.pause(); }); ap = 0;
    idx = Math.max(0, Math.min(entries.length - 1, i)); sub = 0;
    if (andPlay) playing = true;
    startUnit(); scrollTo(); hash();
  }
  function step(dir) {
    touched = true;
    if (mode === 'bloc') {
      var b = entries[idx].b + dir;
      if (b < 0 || b >= blocks.length) { if (b < 0 && S > 1) return loadS(S - 1, 0, playing); if (b >= blocks.length && S < 114) return loadS(S + 1, 0, playing); return; }
      for (var i = 0; i < entries.length; i++) if (entries[i].b === b) return jump(i, playing);
    } else {
      var n = S + dir; if (n < 1 || n > 114) return;
      players.forEach(function (p) { p.pause(); });
      loadS(n, 0, playing);
    }
  }

  /* ── modes et réglages ── */
  function setMode(m) {
    mode = m;
    document.querySelectorAll('.ec-mode').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.mode === m ? 'true' : 'false'); });
    root.setAttribute('data-mode', m);
    el.chain.parentNode.hidden = (m === 'livre');
    el.chips.hidden = (m !== 'bloc');
    el.sl.hidden = (m !== 'sourate'); el.livre.hidden = (m !== 'livre');
    el.sel.hidden = el.selL.hidden = (m !== 'bloc'); el.timer.hidden = false;
    if (blocks.length) buildSeg();
    el.chainL.textContent = m === 'bloc' ? 'Enchaîner les blocs' : 'Enchaîner la sourate suivante';
    chain = (m === 'sourate'); el.chain.checked = chain;
    el.resume.hidden = !(m === 'livre' && saved());
    say(m === 'bloc' ? 'Bloc par bloc : la lecture s\'arrête à la fin de chaque bloc.' : m === 'sourate' ? 'Sourate par sourate : la sourate suivante démarre à la fin.' : 'Livre entier : lecture de la sourate 1 à la sourate 114, sans arrêt.');
    mark(); bar(lastF);
  }
  document.querySelectorAll('.ec-mode').forEach(function (b) { b.addEventListener('click', function () { setMode(b.dataset.mode); }); });
  el.chain.addEventListener('change', function () { chain = el.chain.checked; });
  el.sel.addEventListener('change', function () { touched = true; players.forEach(function (p) { p.pause(); }); loadS(+el.sel.value, 0, playing); });
  el.chips.addEventListener('click', function (e) {
    var c = e.target.closest('[data-b]'); if (!c) return; var b = +c.dataset.b;
    for (var i = 0; i < entries.length; i++) if (entries[i].b === b) return jump(i, true);
  });
  el.list.addEventListener('click', function (e) { var r = e.target.closest('.ec-ref'); if (r) { follow = true; el.follow.setAttribute('aria-pressed', 'true'); jump(+r.dataset.i, true); } });
  el.sl.addEventListener('click', function (e) { var r = e.target.closest('[data-s]'); if (!r) return; touched = true; follow = true; el.follow.setAttribute('aria-pressed', 'true'); players.forEach(function (p) { p.pause(); }); loadS(+r.dataset.s, 0, true); });
  function syncPills() { el.pills.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.t === el.timer.value)); }); }
  el.pills.forEach(function (b) { b.addEventListener('click', function () { el.timer.value = b.dataset.t; el.timer.dispatchEvent(new Event('change')); }); });
  el.goto.addEventListener('click', function () { el.sel.hidden = el.selL.hidden = !el.sel.hidden; if (!el.sel.hidden) el.sel.focus(); });
  el.lvSegs.addEventListener('click', function (e) { var n = e.target.closest('[data-s]'); if (n) { touched = true; players.forEach(function (p) { p.pause(); }); loadS(+n.dataset.s, 0, playing); } });
  el.debut.addEventListener('click', function () { touched = true; players.forEach(function (p) { p.pause(); }); playing = false; loadS(1, 0, false); });
  el.resume.addEventListener('click', function () { var s = saved(); if (!s) return; loadS(s.s, 0, false).then(function () { jump(entryFor(s.v), true); }); });
  el.play.addEventListener('click', function () { playing ? pause() : play(); });
  el.prev.addEventListener('click', function () { if (players[ap].currentTime > 3) return jump(idx, playing); step(-1); });
  el.next.addEventListener('click', function () { step(1); });
  function saveRep() { try { localStorage.setItem('sm.rep', String(repN)); localStorage.setItem('sm.scope', scope); } catch (e) {} }
  el.scope.addEventListener('change', function () { scope = el.scope.value; blockDone = 0; saveRep(); say(scope === 'bloc' ? 'La répétition porte sur le bloc entier.' : 'La répétition porte sur chaque verset.'); });
  el.rep.addEventListener('change', function () { repN = +el.rep.value; blockDone = 0; saveRep(); say(repN === 1 ? 'Pas de répétition.' : repN === 0 ? 'Chaque verset est répété en boucle.' : 'Chaque verset est répété ' + repN + ' fois.'); });
  el.rate.addEventListener('change', function () { rate = +el.rate.value; players.forEach(function (p) { p.playbackRate = rate; }); });
  el.follow.addEventListener('click', function () { follow = !follow; el.follow.setAttribute('aria-pressed', follow); if (follow) scrollTo(); });
  el.timer.addEventListener('change', function () {
    clearTimeout(timerId); stopEnd = el.timer.value === 'fin'; syncPills();
    if (stopEnd) return say('La lecture s\'arrêtera à la fin de la sourate.');
    var m = +el.timer.value; if (!m) return say('Minuteur désactivé.');
    timerId = setTimeout(function () { if (playing) pause(); say('Minuteur écoulé : lecture arrêtée.'); el.timer.value = '0'; syncPills(); }, m * 60000);
    say('La lecture s\'arrêtera dans ' + m + ' minutes.');
  });
  function userScrolled() { if (follow && playing) { follow = false; el.follow.setAttribute('aria-pressed', 'false'); say('Suivi interrompu. Appuyez sur « Suivi » pour revenir à la voix.'); } }
  addEventListener('wheel', userScrolled, { passive: true });
  addEventListener('touchmove', userScrolled, { passive: true });
  addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input,select,textarea,button,a')) return;
    if (e.code === 'Space') { e.preventDefault(); el.play.click(); }
    else if (e.code === 'ArrowRight') el.next.click(); else if (e.code === 'ArrowLeft') el.prev.click();
  });
  if ('mediaSession' in navigator) {
    navigator.mediaSession.setActionHandler('play', play); navigator.mediaSession.setActionHandler('pause', pause);
    navigator.mediaSession.setActionHandler('previoustrack', function () { step(-1); }); navigator.mediaSession.setActionHandler('nexttrack', function () { step(1); });
  }

  /* ── boucle d'animation : bandeau et page suivent la position réelle de l'audio ── */
  function followScroll(g) {
    var n = $('ec-v' + idx); if (!n) return;
    var nav = document.querySelector('.site-nav'), top = (nav ? nav.getBoundingClientRect().bottom : 76) + 14;
    var bottom = el.dock.getBoundingClientRect().top - 14, avail = bottom - top;
    var r = n.getBoundingClientRect();
    var d;
    if (r.height <= avail) d = r.top - (top + (avail - r.height) / 2);
    else {
      var a = n.querySelector('.ec-ar .w.on'), tr = n.querySelector('.ec-trad .w.on'), y;
      var ya = a ? a.getBoundingClientRect().top + a.offsetHeight / 2 : null, yt = tr ? tr.getBoundingClientRect().top + tr.offsetHeight / 2 : null;
      if (ya !== null && yt !== null && Math.abs(ya - yt) < avail * 0.7) y = (ya + yt) / 2;
      else y = ya !== null ? ya : (yt !== null ? yt : r.top + r.height * g);
      d = y - (top + avail * 0.4);
    }
    if (Math.abs(d) > 1) window.scrollBy({ top: d * 0.14, left: 0, behavior: 'instant' });
  }
  function frame() {
    if (playing) {
      var p = players[ap];
      if (p.duration && !p.paused) { bar(p.currentTime / p.duration, p); }
      if (follow) followScroll(lastG);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  addEventListener('resize', function () { measure(); slide(lastG); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); slide(lastG); });

  /* ── démarrage ── */
  var opts = ''; for (var n = 1; n <= 114; n++) opts += '<option value="' + n + '">' + esc(sname(n)) + '</option>';
  el.sel.innerHTML = opts;
  try { var r0 = localStorage.getItem('sm.rep'), s0r = localStorage.getItem('sm.scope'); if (r0 !== null && el.rep.querySelector('option[value="' + r0 + '"]')) { repN = +r0; el.rep.value = r0; } if (s0r === 'bloc') { scope = 'bloc'; el.scope.value = 'bloc'; } } catch (e) {}
  setMode('bloc');
  var m = (location.hash || '').match(/^#s(\d{1,3})(?::(\d{1,3}))?/), s0 = 1, v0 = 1;
  if (m && +m[1] >= 1 && +m[1] <= 114) { s0 = +m[1]; v0 = m[2] ? +m[2] : 1; }
  loadS(s0, 0, false, true).then(function () { if (v0 > 1) { idx = entryFor(v0); mark(); bar(0); setTimeout(scrollTo, 150); } });
})();
