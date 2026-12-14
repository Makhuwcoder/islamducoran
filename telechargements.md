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
<p><a class="kitab-btn" href="{{ '/downloads/kitab.epub' | relative_url }}" download>⬇ Ebook EPUB complet</a></p>
{% assign dl = site.data.downloads %}
<table class="trad-table kitab-dl">
<thead><tr><th>Sourate</th><th>Texte seul</th><th>Étude complète</th><th>Blocs</th></tr></thead>
<tbody>
{% for n in (1..114) %}{% assign sk = 's' | append: n %}{% assign sp = site.pages | where: "sourate_key", sk | where: "layout", "sourate" | first %}{% assign d = dl[sk] %}
<tr id="s{{ n }}"><td>{% if sp %}{{ sp.title }}{% else %}Sourate {{ n }}{% endif %}</td>
{% if d %}
<td><a href="{{ '/downloads/' | append: d.texte | relative_url }}">PDF</a></td>
<td><a href="{{ '/downloads/' | append: d.etude | relative_url }}">PDF</a></td>
<td>{% for b in d.blocs %}<a href="{{ '/downloads/' | append: b.file | relative_url }}">{{ b.label }}</a>{% unless forloop.last %} · {% endunless %}{% endfor %}</td>
{% else %}<td colspan="3"><em>bientôt</em></td>{% endif %}
</tr>
{% endfor %}
</tbody></table>
</div></div>
