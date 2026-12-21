/* Questions (FAQ) : envoi, suivi avec vérification de la compréhension, liste des refus. */
(function () {
  'use strict';
  var cfg = window.QS || {};
  var API = (cfg.api || '').replace(/\/$/, '');
  var $ = function (id) { return document.getElementById(id); };
  var MOTIFS = { personnelle: 'Question personnelle', polemique: 'Question polémique', injurieuse: 'Question injurieuse', autre: 'Autre motif' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dateFr(d) { try { return new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } }
  function montrer(el, msg) { el.textContent = msg; el.hidden = !msg; }
  function appel(chemin, opt) {
    if (!API) return Promise.reject(new Error('Le service de questions n’est pas encore ouvert. Revenez bientôt.'));
    return fetch(API + chemin, opt).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) throw new Error(j.erreur || 'Service momentanément indisponible.');
        return j;
      });
    });
  }
  function post(chemin, corps) {
    return appel(chemin, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps) });
  }

  /* ── Page d'envoi ── */
  var form = $('qs-form');
  if (form) {
    var ta = $('qs-texte'), n = $('qs-n'), err = $('qs-erreur'), tsToken = '';
    var params = new URLSearchParams(location.search), refo = params.get('reformuler') || '';
    ta.addEventListener('input', function () { n.textContent = ta.value.length; });
    if (cfg.turnstile) {
      var s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true;
      s.onload = function () { window.turnstile.render('#qs-turnstile', { sitekey: cfg.turnstile, callback: function (t) { tsToken = t; } }); };
      document.head.appendChild(s);
    }
    if (!API) { montrer(err, 'Le service de questions n’est pas encore ouvert. Revenez bientôt.'); $('qs-envoi').disabled = true; }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); montrer(err, '');
      var t = ta.value.trim().replace(/\s+/g, ' ');
      if (t.length < 20) return montrer(err, 'La question doit contenir au moins 20 caractères.');
      if ((t.match(/[?؟]/g) || []).length > 1) return montrer(err, 'Une seule question par envoi, s’il vous plaît.');
      if (/(https?:\/\/|www\.|\S+@\S+\.\S+)/i.test(t)) return montrer(err, 'Merci de ne mettre ni lien ni adresse e-mail.');
      if (cfg.turnstile && !tsToken) return montrer(err, 'Merci de valider le contrôle anti-robot.');
      var btn = $('qs-envoi'); btn.disabled = true;
      post('/api/questions', { texte: t, site: $('qs-site').value, 'cf-turnstile-response': tsToken, reformulation_de: refo })
        .then(function (j) {
          form.hidden = true; $('qs-recu').hidden = false; $('qs-code').textContent = j.code;
          $('qs-suivre').href = '/questions/suivi/?code=' + encodeURIComponent(j.code);
          $('qs-copier').onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText(j.code); this.textContent = 'Code copié'; };
        })
        .catch(function (x) { montrer(err, x.message); btn.disabled = false; });
    });
  }

  /* ── Page de suivi ── */
  var sv = $('sv-form');
  if (sv) {
    var champ = $('sv-code'), serr = $('sv-erreur'), box = $('sv-etat'), code = '';
    var q0 = new URLSearchParams(location.search).get('code');
    if (q0) { champ.value = q0; setTimeout(charger, 0); }
    sv.addEventListener('submit', function (e) { e.preventDefault(); charger(); });

    function charger() {
      montrer(serr, ''); code = champ.value.trim();
      if (code.replace(/[^A-Za-z0-9]/g, '').length !== 12) return montrer(serr, 'Le code compte 12 caractères (par exemple ABCD-EFGH-JKLM).');
      appel('/api/suivi?code=' + encodeURIComponent(code)).then(afficher).catch(function (x) { box.hidden = true; montrer(serr, x.message); });
    }
    function afficher(r) {
      var h = '<h2>' + esc(r.etat) + '</h2><p class="meta">Reçue le ' + dateFr(r.recu_le) + '</p>';
      h += '<p><strong>Votre question :</strong> ' + esc(r.texte) + '</p>';
      if (r.statut === 'verification') {
        h += '<div class="qs-avis"><p><strong>Voici comment nous l’avons comprise :</strong></p><p>' + esc(r.comprehension_proposee) + '</p></div>';
        h += '<div class="qs-actions"><button type="button" class="portes__btn" data-act="oui">Oui, c’est ma question</button><button type="button" class="portes__btn" data-act="non-form">Non, je précise</button></div>';
        h += '<div id="sv-prec" hidden><label class="qs-label" for="sv-prec-t">Votre précision</label><textarea class="qs-texte" id="sv-prec-t" rows="3" maxlength="300"></textarea><p class="qs-erreur" id="sv-prec-e" hidden></p><button type="button" class="portes__btn" data-act="non">Envoyer la précision</button></div>';
      } else if (r.statut === 'comprise' || r.statut === 'prise_en_charge') {
        h += '<p><strong>Question validée :</strong> ' + esc(r.texte_valide) + '</p>';
        if (r.echeance) h += '<p>Réponse publiée au plus tard le <strong>' + dateFr(r.echeance) + '</strong>.</p>';
        if (r.peut_contester) h += '<p class="meta">Un point à corriger ? <a href="#" data-act="non-form">Préciser ma question</a></p><div id="sv-prec" hidden><label class="qs-label" for="sv-prec-t">Votre précision</label><textarea class="qs-texte" id="sv-prec-t" rows="3" maxlength="300"></textarea><p class="qs-erreur" id="sv-prec-e" hidden></p><button type="button" class="portes__btn" data-act="non">Envoyer la précision</button></div>';
      } else if (r.statut === 'nouvelle') {
        h += '<p>L’équipe va la lire et vous proposera, si besoin, une reformulation à valider. Revenez avec votre code.</p>';
      } else if (r.statut === 'publiee' && r.slug) {
        h += '<p><a class="portes__btn" href="/questions/' + esc(r.slug) + '/">Lire la réponse</a></p>';
      } else if (r.statut === 'doublon' && r.slug) {
        h += '<p>Une réponse à une question proche existe déjà.</p><p><a class="portes__btn" href="/questions/' + esc(r.slug) + '/">Lire cette réponse</a></p><p class="meta">Elle ne vous satisfait pas ? <a href="/questions/?reformuler=' + esc(r.slug) + '">Reformulez votre question</a>.</p>';
      } else if (r.statut === 'refusee') {
        h += '<p>Motif : <strong>' + esc(MOTIFS[r.motif] || r.motif) + '</strong>. Voir les <a href="/questions/non-retenues/">motifs de refus</a>.</p>';
      } else if (r.statut === 'sans_suite') {
        h += '<p>Cette question est classée sans suite. Vous pouvez en <a href="/questions/">poser une nouvelle</a>, plus précise.</p>';
      }
      box.innerHTML = h; box.hidden = false;
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      e.preventDefault(); var a = b.getAttribute('data-act');
      if (a === 'non-form') { $('sv-prec').hidden = false; return; }
      var corps = { code: code, action: a };
      if (a === 'non') { corps.precision = ($('sv-prec-t').value || '').trim(); }
      b.disabled = true;
      post('/api/suivi', corps).then(afficher).catch(function (x) {
        b.disabled = false; var pe = $('sv-prec-e') || serr; montrer(pe, x.message);
      });
    });
  }

  /* ── Liste publique des refus ── */
  var nr = $('nr-liste');
  if (nr) {
    appel('/api/refus').then(function (rows) {
      nr.innerHTML = rows.length ? rows.map(function (r) {
        return '<li><span class="qs-date">' + dateFr(r.date) + '</span>' + esc(MOTIFS[r.motif] || r.motif) + '</li>';
      }).join('') : '<li>Aucune question refusée pour le moment.</li>';
    }).catch(function () { nr.innerHTML = '<li>La liste sera affichée à l’ouverture du service.</li>'; });
  }
})();
