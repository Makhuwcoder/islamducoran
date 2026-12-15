/* Événements de mesure (Plausible, sans cookie). Chargé seulement si plausible_domain est renseigné. */
(function () {
  function track(n, p) { try { if (window.plausible) window.plausible(n, { props: p }); } catch (e) {} }
  window.idcTrack = track;

  // Recherche interne : termes saisis et absence de résultat
  var si = document.getElementById('search-input'), t;
  if (si) si.addEventListener('input', function () {
    clearTimeout(t);
    t = setTimeout(function () {
      var q = si.value.trim().toLowerCase();
      if (q.length < 3) return;
      var res = document.getElementById('search-results');
      var n = res ? res.children.length : 0;
      track('Recherche', { terme: q.slice(0, 60), resultat: n ? 'oui' : 'aucun' });
    }, 1500);
  });

  // Profondeur de lecture : 25 / 50 / 75 / 100 %
  var done = {};
  function onScroll() {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    if (max < 400) return;
    var pct = Math.round((h.scrollTop / max) * 100);
    [25, 50, 75, 100].forEach(function (s) {
      if (pct >= s && !done[s]) { done[s] = 1; track('Profondeur', { page: location.pathname, seuil: s + '%' }); }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();
