---
layout: default
title: "Suivre ma question"
permalink: /questions/suivi/
description: "Consultez l'état de votre question, confirmez ou précisez la reformulation proposée par l'équipe."
search: false
---
<div class="site-main">
  <header class="page-header">
    <div class="page-header__categorie">islamducoran.fr · Questions</div>
    <h1 class="page-header__title">Suivre ma question</h1>
    <p class="page-header__subtitle">Saisissez le code de suivi reçu à l’envoi</p>
  </header>

  <form class="qs-form" id="sv-form">
    <label class="qs-label" for="sv-code">Code de suivi</label>
    <input class="qs-code" id="sv-code" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX" maxlength="16">
    <button type="submit" class="portes__btn">Voir l’état</button>
    <p class="qs-erreur" id="sv-erreur" role="alert" hidden></p>
  </form>

  <div id="sv-etat" class="qs-boite" hidden></div>
  <p class="lab-exemples"><a href="/questions/">Poser une question</a> · <a href="/questions/non-retenues/">Questions non retenues</a></p>
</div>
<script>window.QS = { api: {{ site.questions_api_url | jsonify }} };</script>
<script src="{{ '/assets/js/questions.js' | relative_url }}"></script>
