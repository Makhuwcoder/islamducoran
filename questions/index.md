---
layout: default
title: "Questions"
permalink: /questions/
description: "Posez une question sur le Coran ou sur la méthode du site, de façon anonyme. L'équipe vérifie qu'elle l'a bien comprise, puis publie la réponse sous 7 jours."
search: false
---
<div class="site-main">
  <header class="page-header">
    <div class="page-header__categorie">islamducoran.fr</div>
    <h1 class="page-header__title">Questions <span class="attr-arabic">سُؤَال</span></h1>
    <p class="page-header__subtitle">Une question, une réponse vérifiée, publiée pour tous</p>
  </header>

  <div class="qs-boite">
    <h2>Comment cela fonctionne</h2>
    <ol class="qs-etapes">
      <li>Vous posez <strong>une seule question</strong>, sans vous identifier. Vous recevez un <strong>code de suivi</strong>.</li>
      <li>L’équipe vérifie qu’elle l’a bien comprise et, si besoin, vous propose une reformulation que <strong>vous validez</strong> avec votre code.</li>
      <li>La réponse est rédigée, relue par une seconde personne, puis publiée <strong>sous 7 jours</strong> à compter de votre validation, avec la question.</li>
      <li>Si une question proche a déjà reçu une réponse, vous y êtes renvoyé ; si elle ne vous satisfait pas, vous pouvez reformuler.</li>
    </ol>
  </div>

  {% assign faq = site.faq | sort: "date" | reverse %}
  {% if faq.size > 0 %}
  <h2 class="qs-h2">Questions déjà traitées</h2>
  {% assign cats = faq | map: "categorie" | uniq | sort %}
  {% for c in cats %}
  <h3 class="qs-h3">{{ c }}</h3>
  <ul class="qs-liste">
    {% for r in faq %}{% if r.categorie == c %}<li><span class="qs-date">{{ r.date | date: "%d/%m/%Y" }}</span><a href="{{ r.url | relative_url }}">{{ r.title }}</a></li>{% endif %}{% endfor %}
  </ul>
  {% endfor %}
  {% endif %}

  <form class="qs-form" id="qs-form" novalidate>
    <label class="qs-label" for="qs-texte">Votre question</label>
    <textarea class="qs-texte" id="qs-texte" rows="4" maxlength="300" placeholder="Une seule question, entre 20 et 300 caractères" required></textarea>
    <div class="qs-compteur"><span id="qs-n">0</span> / 300</div>
    <div class="qs-piege" aria-hidden="true"><label>Ne pas remplir <input type="text" id="qs-site" tabindex="-1" autocomplete="off"></label></div>
    <div id="qs-turnstile"></div>
    <p class="qs-avis">N’indiquez ni nom, ni lien, ni adresse. Une fois validée, votre question sera <strong>publiée telle quelle, de façon anonyme</strong>, avec la réponse. Les questions personnelles, polémiques ou injurieuses ne sont pas retenues ; la liste des <a href="/questions/non-retenues/">motifs de refus</a> est publique.</p>
    <p class="qs-erreur" id="qs-erreur" role="alert" hidden></p>
    <button type="submit" class="portes__btn" id="qs-envoi">Envoyer ma question</button>
  </form>

  <div class="qs-boite" id="qs-recu" hidden>
    <h2>Question reçue</h2>
    <p>Voici votre code de suivi. <strong>Notez-le maintenant : il ne sera plus affiché</strong> et nous ne pouvons pas le retrouver, car nous ne gardons aucune information sur vous.</p>
    <div class="qs-code-affiche" id="qs-code"></div>
    <div class="qs-actions">
      <button type="button" class="portes__btn" id="qs-copier">Copier le code</button>
      <a class="portes__btn" id="qs-suivre" href="/questions/suivi/">Suivre ma question</a>
    </div>
  </div>

  <p class="lab-exemples">Vous avez déjà un code ? <a href="/questions/suivi/">Suivre ma question</a> · <a href="/questions/non-retenues/">Questions non retenues</a></p>
</div>
<script>window.QS = { api: {{ site.questions_api_url | jsonify }}, turnstile: {{ site.turnstile_site_key | jsonify }} };</script>
<script src="{{ '/assets/js/questions.js' | relative_url }}"></script>
