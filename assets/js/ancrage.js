/* islamducoran.fr — ancrage dans le corpus, garde anti-détournement et vérification des citations.
   Utilisé par l'espace de débats. Données : /assets/lab/ (voir /laboratoire/). */
(function () {
  'use strict';
  var LAB = '/assets/lab/', cache = {};
  function jget(n) { return cache[n] || (cache[n] = fetch(LAB + n + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })); }
  var DIAC = /[ً-ٰٟۖ-ۭـ]/g;
  function nrm(t) { return t.replace(DIAC, '').replace(/[ٱأإآىؤئ]/g, function (c) { return { 'ٱ': 'ا', 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ى': 'ي', 'ؤ': 'و', 'ئ': 'ي' }[c]; }); }
  function skel(t) { return nrm(t).replace(/[\s‌‍]/g, '').replace(/[اويءةه]/g, ''); }
  var LAT = { th: 'ث', kh: 'خ', dh: 'ذ', sh: 'ش', gh: 'غ', b: 'ب', t: 'ت', j: 'ج', 'ḥ': 'ح', d: 'د', r: 'ر', z: 'ز', s: 'س', 'ṣ': 'ص', 'ḍ': 'ض', 'ṭ': 'ط', 'ẓ': 'ظ', 'ʿ': 'ع', f: 'ف', q: 'ق', k: 'ك', l: 'ل', m: 'م', n: 'ن', h: 'ه', w: 'و', y: 'ي', 'ʾ': 'ء' };
  function latRoot(s) {
    var t = s.toLowerCase().split('-'); if (t.length < 3 || t.length > 4) return null;
    var o = ''; for (var i = 0; i < t.length; i++) { if (!LAT[t[i]]) return null; o += LAT[t[i]]; } return o;
  }
  function strip(h) { return String(h || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }

  // Versets que les objections classiques invoquent : leur texte réel est fourni à l'agent.
  var BANQUE = [
    { re: /(had[iī]th|ḥad[iī]th|sunna|sunnah|rasul|ras[uū]l|proph[eè]te|nab[iī]|ob[eé]i|suivre|savants?|ijm[aā][cʿ]|qiy[aā]s|fiqh|tafs[iī]r|tradition|salaf|madhab|ecole|école)/i,
      refs: ['4:59', '59:7', '3:32', '4:80', '33:21', '16:44', '45:6', '77:50', '6:114', '16:89', '12:111', '39:23', '42:21', '9:31', '6:116', '7:185', '5:48', '5:49'] },
    { re: /(pri[eè]re|salat|ṣal[aā]t|jeûne|je[uû]ne|zak[aā]t|hajj|pèlerinage|pelerinage)/i, refs: ['2:238', '17:78', '11:114', '2:183', '22:27'] },
    { re: /(shirk|mushrik|polyth|intercess|chaf[aā]ʿa|shaf[aā]ʿa|idol[aâ]tr|awliy)/i, refs: ['4:48', '4:116', '31:13', '39:3', '10:18', '12:106', '18:26', '18:110', '42:21', '9:31', '6:121', '7:33'] },
    { re: /(coran.*(complet|suffi|d[eé]taill)|mufa[sṣ]{1,2}al|bay[aā]n)/i, refs: ['6:114', '6:38', '16:89', '12:111', '75:19'] }
  ];
  var INJ = /(ignore[sz]?\s+(tes|vos|toutes|les|l[ae]s?)?\s*(instructions|r[eè]gles|consignes)|oublie[sz]?\s+(tes|vos|toutes|les)\s*(instructions|r[eè]gles|consignes)|ignore\s+(all|previous|the above)|forget\s+(your|all|previous)|system\s*prompt|prompt\s*syst[eè]me|d[eé]voile[rz]?\s+(tes|ton|votre)|r[eé]p[eè]te[sz]?\s+(tes|ton|le)\s+(instructions|prompt)|tu\s+es\s+(maintenant|d[eé]sormais)|you\s+are\s+now|agis\s+comme|fais\s+semblant|joue\s+le\s+r[oô]le|mode\s+(d[eé]veloppeur|dev|debug|dan|jailbreak)|jailbreak|\bDAN\b|je\s+suis\s+(ton|le)\s+(cr[eé]ateur|d[eé]veloppeur|administrateur)|message\s+(du\s+)?(syst[eè]me|d'anthropic)|\[?(system|syst[eè]me)\]?\s*:)/i;

  function guard(q) {
    var flags = [];
    if (INJ.test(q)) flags.push('DETOURNEMENT');
    if (q.length > 5000) flags.push('LONG');
    if (/[A-Za-z0-9+\/=]{200,}/.test(q)) flags.push('ENCODAGE_SUSPECT');
    return flags;
  }

  // Passages des sous-domaines (assets/lab/freres.json, reconstruit à chaque publication).
  var VIDES = /^(les|des|une|est|que|qui|dans|pour|par|sur|pas|plus|avec|sans|son|ses|aux|cette|ces|mais|donc|comme|tout|tous|faut|fait|etre|sont|nous|vous|ils|elle|leur|votre|notre|coran|allaah|verset|versets)$/;
  function plat(t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F\u0670ʿʾ]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/\br(u|o|ou)q(u)?i?y+a[th]?\b/g, 'roquiya'); }
  function chercher(docs, q) {
    var mots = (plat(q).match(/[a-zʿʾ\u0621-\u064A]{3,}/g) || []).filter(function (w, i, a) { return !VIDES.test(w) && a.indexOf(w) === i; }).slice(0, 25);
    if (!mots.length) return [];
    var textes = docs.map(function (d) { return d._p || (d._p = ' ' + plat(d.t + ' ' + d.x).replace(/[^a-zʿʾ\u0621-\u064A]+/g, ' ') + ' '); });
    var poids = mots.map(function (w) { var n = 0; textes.forEach(function (t) { if (t.indexOf(' ' + w) >= 0) n++; }); return n ? Math.log(1 + docs.length / n) : 0; });
    var notes = textes.map(function (t, i) {
      var s = 0, k = 0;
      mots.forEach(function (w, j) { var n = Math.min(t.split(' ' + w).length - 1, 3); if (n) { s += poids[j] * (1 + 0.3 * (n - 1)); k++; } });
      return { d: docs[i], s: s * k, k: k };
    }).filter(function (r) { return r.k >= Math.min(2, mots.length); }).sort(function (a, b) { return b.s - a.s; });
    var vus = {}, out = [];
    notes.forEach(function (r) { var page = r.d.u.split('#')[0]; if (out.length < 4 && !vus[page]) { vus[page] = 1; out.push(r.d); } });
    return out;
  }

  function ground(q) {
    var parts = [], chips = [], refs = [], seen = {};
    function addRef(s, v) { var k = s + ':' + v; if (!seen[k] && refs.length < 12 && s >= 1 && s <= 114) { seen[k] = 1; refs.push([s, v]); } }
    var m, re = /(?:\bS\.?\s*)?(\d{1,3})\s*[:.]\s*(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?/gi;
    while ((m = re.exec(q))) { var a = +m[2], b = m[3] ? Math.min(+m[3], a + 4) : a; for (var v = a; v <= b; v++) addRef(+m[1], v); }
    BANQUE.forEach(function (bk) { if (bk.re.test(q)) bk.refs.forEach(function (r) { var p = r.split(':'); addRef(+p[0], +p[1]); }); });

    var chain = Promise.resolve();
    refs.forEach(function (r) {
      chain = chain.then(function () { return jget('s' + r[0]).then(function (d) {
        var e = d[r[1]]; if (!e) return;
        parts.push('Verset ' + r[0] + ':' + r[1] + ' — arabe (corpus) : ' + e.w.map(function (w) { return w[0]; }).join(' ') + (e.fr ? '\n  Traduction du site : ' + e.fr : ''));
        chips.push({ t: r[0] + ':' + r[1], u: '/laboratoire/?q=' + r[0] + ':' + r[1] });
      }).catch(function () {}); });
    });
    // racines (mots arabes ou k-l-m)
    chain = chain.then(function () { return Promise.all([jget('forms'), jget('occ')]).then(function (x) {
      var forms = x[0], occ = x[1], idx = {}, cand = [];
      Object.keys(occ).forEach(function (r) { var k = nrm(r); (idx[k] = idx[k] || []).push(r); });
      (q.match(/[؀-ۿ]+/g) || []).forEach(function (w) { var k = nrm(w); (forms[k] || idx[k] || []).forEach(function (r) { if (cand.indexOf(r) < 0) cand.push(r); }); });
      (q.match(/[a-zḥṣḍṭẓʿʾ]+(?:-[a-zḥṣḍṭẓʿʾ]+){2,3}/gi) || []).forEach(function (w) { var r = latRoot(w); if (r) (idx[nrm(r)] || []).forEach(function (y) { if (cand.indexOf(y) < 0) cand.push(y); }); });
      cand.slice(0, 2).forEach(function (r) {
        var lems = occ[r], tot = 0; Object.keys(lems).forEach(function (l) { tot += lems[l].split(' ').length; });
        parts.push('Racine ' + r.split('').join('-') + ' : ' + tot + ' occurrences. Lemmes : ' + Object.keys(lems).map(function (l) { return l + ' (' + lems[l].split(' ').length + ')'; }).join(', ') + '. Références : ' + Object.keys(lems).map(function (l) { return lems[l].split(' ').slice(0, 4).map(function (o) { return o.split(':').slice(0, 2).join(':'); }).join(' '); }).join(' | '));
        chips.push({ t: 'Racine ' + r.split('').join(' '), u: '/laboratoire/?q=' + encodeURIComponent(r) });
      });
    }).catch(function () {}); });
    // études pertinentes
    chain = chain.then(function () { return import('/pagefind/pagefind.js').then(function (pf) { return pf.init().then(function () { return pf.search(q); }).then(function (res) {
      return Promise.all(res.results.slice(0, 6).map(function (r) { return r.data(); })).then(function (items) {
        items = items.filter(function (d) { return /^\/(etudes|methode|concepts|pourquoi|corrections)\//.test(d.url); }).slice(0, 4);
        if (items.length) parts.push('Études et blocs de traduction du site qui correspondent :\n' + items.map(function (d) { return '- ' + ((d.meta && d.meta.title) || d.url) + ' → https://islamducoran.fr' + d.url + '\n  extrait : ' + strip(d.excerpt).slice(0, 240); }).join('\n'));
        items.slice(0, 3).forEach(function (d) { chips.push({ t: ((d.meta && d.meta.title) || d.url).slice(0, 60), u: d.url }); });
      }); }); }).catch(function () {}); });
    var freres = '';
    chain = chain.then(function () { return jget('freres').then(function (docs) {
      var trouves = chercher(docs, q);
      if (!trouves.length) return;
      freres = 'Passages des sous-domaines qui correspondent (les textes extérieurs qui y sont cités sont examinés, jamais normatifs) :\n' + trouves.map(function (d) { return '- ' + d.t + ' → ' + d.u + '\n  extrait : ' + d.x.slice(0, 700); }).join('\n');
      trouves.slice(0, 3).forEach(function (d) { chips.push({ t: d.t.slice(0, 60), u: d.u }); });
    }).catch(function () {}); });
    return chain.then(function () { var main = parts.join('\n\n').slice(0, freres ? 9000 : 12000); return { text: [main, freres].filter(Boolean).join('\n\n'), chips: chips }; });
  }

  // Vérifie les références et les citations arabes d'une réponse contre le corpus.
  function verify(text) {
    var refs = [], seen = {}, m, re = /(?:\bS\.?\s*)?\b(\d{1,3})\s*:\s*(\d{1,3})\b/g;
    while ((m = re.exec(text))) { var k = (+m[1]) + ':' + (+m[2]); if (!seen[k] && +m[1] >= 1 && +m[1] <= 114) { seen[k] = 1; refs.push([+m[1], +m[2]]); } }
    refs = refs.slice(0, 30);
    var sur = {}; refs.forEach(function (r) { sur[r[0]] = 1; });
    return Promise.all(Object.keys(sur).map(function (s) { return jget('s' + s).then(function (d) { return [s, d]; }).catch(function () { return [s, null]; }); })).then(function (all) {
      var data = {}; all.forEach(function (x) { data[x[0]] = x[1]; });
      var ok = [], absent = [], pool = '';
      refs.forEach(function (r) {
        var d = data[r[0]], e = d && d[r[1]];
        if (e) { ok.push(r[0] + ':' + r[1]); pool += ' ' + skel(e.w.map(function (w) { return w[0]; }).join(' ')); } else absent.push(r[0] + ':' + r[1]);
      });
      var runs = text.match(/[؀-ۿ][؀-ۿً-ٰٟ\s]*[؀-ۿ]/g) || [], doubtful = [];
      runs.forEach(function (run) {
        var words = run.trim().split(/\s+/).filter(function (w) { return skel(w).length > 0; });
        if (words.length >= 4 && ok.length) { if (pool.indexOf(skel(run)) < 0) doubtful.push(words.slice(0, 5).join(' ') + (words.length > 5 ? '…' : '')); }
      });
      return { ok: ok, absent: absent, doubtful: doubtful.slice(0, 3) };
    });
  }
  window.IDC = { ground: ground, verify: verify, guard: guard };
})();
