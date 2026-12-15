/* Événements de mesure (Umami Cloud, sans cookie). Chargé seulement si umami_website_id est renseigné. */
(function () {
  function track(n, p) { try { if (window.umami) window.umami.track(n, p); } catch (e) {} }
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

  // Profondeur de lecture : 50 et 100 % (peu d'événements, pour rester sous le plafond gratuit)
  var done = {};
  function onScroll() {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    if (max < 400) return;
    var pct = Math.round((h.scrollTop / max) * 100);
    [50, 100].forEach(function (s) {
      if (pct >= s && !done[s]) { done[s] = 1; track('Profondeur', { page: location.pathname, seuil: s + '%' }); }
    });
  }
  // Liens externes cliqués
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.hostname === location.hostname || !/^https?:$/.test(a.protocol)) return;
    track('Lien externe', { destination: a.hostname });
  });
  window.addEventListener('scroll', onScroll, { passive: true });
})();
