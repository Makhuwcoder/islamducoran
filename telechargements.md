---
layout: default
title: "Téléchargements PDF — Kitāb"
permalink: /telechargements/
description: "PDF téléchargeables du Kitāb : par sourate (texte seul ou étude complète) et bloc par bloc."
---
<div class="site-main">
<header class="page-header">
  <div class="page-header__categorie">islamducoran.fr</div>
  <h1 class="page-header__title">Téléchargements PDF</h1>
  <p class="page-header__subtitle">Par sourate — texte seul ou étude complète — et bloc par bloc</p>
</header>
<div class="page-body kitab-hub">
{% include kitab-bar.html %}
<p><a class="kitab-btn" href="{{ '/downloads/kitab.epub' | relative_url }}">▸ Lire l'ebook EPUB complet en ligne</a></p>
{% assign dl = site.data.downloads %}
<div class="kitab-search no-print"><input type="search" id="kitab-filter" placeholder="Filtrer : numéro ou nom de sourate…" aria-label="Filtrer les sourates"></div>
<div class="dl-list" data-filter-list-dl>
{% for n in (1..114) %}{% assign sk = 's' | append: n %}{% assign sp = site.pages | where: "sourate_key", sk | where: "layout", "sourate" | first %}{% assign d = dl[sk] %}{% assign tt = sp.title | split: ' · ' | last | split: ' — ' %}
<div class="dl-row" id="s{{ n }}">
  <div class="dl-row__id"><span class="sourate-card__n">{{ n }}</span><span class="sourate-card__txt"><span class="sourate-card__nom">{% if sp %}{{ tt[0] }}{% else %}Sourate {{ n }}{% endif %}</span>{% if tt[1] %}<span class="sourate-card__sub">{{ tt[1] }}</span>{% endif %}</span></div>
  {% if d %}
  <div class="dl-row__btns">
    <a class="dl-pill" href="{{ '/downloads/' | append: d.texte | relative_url }}">▸ Texte seul</a>
    <a class="dl-pill" href="{{ '/downloads/' | append: d.etude | relative_url }}">▸ Étude complète</a>
    {% for b in d.blocs %}<a class="dl-pill dl-pill--bloc" href="{{ '/downloads/' | append: b.file | relative_url }}">{{ b.label }}</a>{% endfor %}
  </div>
  {% else %}<div class="dl-row__btns"><em class="dl-soon">bientôt disponible</em></div>{% endif %}
</div>
{% endfor %}
</div>
<p class="kitab-retour-bas no-print"><a class="kitab-btn" href="{{ '/traduction/' | relative_url }}">← Retour à la Traduction linguistique du Coran</a></p>
<script>
(function(){var i=document.getElementById("kitab-filter");if(!i)return;i.addEventListener("input",function(){var q=i.value.trim().toLowerCase();document.querySelectorAll(".dl-row").forEach(function(r){r.hidden=!!q&&r.textContent.toLowerCase().indexOf(q)<0;});});})();
</script>
</div></div>
