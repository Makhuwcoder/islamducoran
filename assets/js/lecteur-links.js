/* Les liens vers /downloads/*.pdf|epub ouvrent d'abord le lecteur en ligne (/lecteur/) ;
   le téléchargement se fait ensuite, à la demande du lecteur. Sans JS : lien direct. */
(function () {
  if (location.pathname.indexOf('/lecteur') === 0) return;
  var links = document.querySelectorAll('a[href*="/downloads/"]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i], u;
    try { u = new URL(a.getAttribute('href'), location.href); } catch (e) { continue; }
    if (u.origin !== location.origin || !/^\/downloads\/[A-Za-z0-9._-]+\.(pdf|epub)$/i.test(u.pathname)) continue;
    var row = a.closest('.dl-row');
    var nom = row ? (row.querySelector('.sourate-card__nom') || {}).textContent : '';
    var t = a.getAttribute('data-title') || ((nom ? nom.trim() + ' — ' : '') + a.textContent.replace(/^[^\wÀ-ÿ]+/, '').trim());
    a.setAttribute('href', '/lecteur/?f=' + encodeURIComponent(u.pathname) + '&t=' + encodeURIComponent(t));
    a.removeAttribute('download');
  }
})();
