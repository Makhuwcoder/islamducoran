---
layout: default
title: "Lire le Kitāb — présentation, ebook et affichage continu"
permalink: /kitab/
description: "Le Kitāb traduit selon la méthode islamducoran.fr : lecture continue, affichage continu des blocs avec notes, ebook EPUB et PDF téléchargeables."
---
<div class="site-main">
<header class="page-header">
  <div class="page-header__categorie">islamducoran.fr</div>
  <h1 class="page-header__title">Lire le Kitāb</h1>
  <p class="page-header__subtitle">Présentation, ebook, affichage continu des blocs et téléchargements</p>
</header>
<div class="page-body kitab-hub">

<div class="kitab-intro">
  <div class="kitab-intro__ar" dir="rtl" lang="ar">الْكِتَاب</div>
  <p>Ce Kitāb réunit la traduction française des 114 sourates, conduite selon la méthode islamducoran.fr : racines arabes classiques, dit / non-dit, sans tafsīr et sans ḥadīth. Il se lit de quatre façons, selon l'usage que tu en as.</p>
</div>

<div class="kitab-cards">
  <a class="kitab-card" href="#ebook"><span class="kitab-card__titre">▸ Ebook</span><span class="kitab-card__desc">Lire en ligne, ou télécharger l'EPUB complet</span></a>
  <a class="kitab-card" href="#blocs"><span class="kitab-card__titre">▸ Blocs en continu</span><span class="kitab-card__desc">Les blocs d'une sourate enchaînés, avec notes</span></a>
  <a class="kitab-card" href="{{ '/telechargements/' | relative_url }}"><span class="kitab-card__titre">▸ PDF téléchargeables</span><span class="kitab-card__desc">Par sourate et bloc par bloc</span></a>
</div>

<h2 id="ebook">Ebook</h2>
<p><a class="kitab-btn" href="{{ '/downloads/kitab.epub' | relative_url }}" download>⬇ Télécharger l'EPUB</a></p>
<p>Lecture en ligne, sourate par sourate (arabe, translittération, traduction) :</p>
<ul class="kitab-list">
{% for n in (1..114) %}{% assign sk = 's' | append: n %}{% assign sp = site.pages | where: "sourate_key", sk | where: "layout", "sourate" | first %}
  <li><a href="{{ '/sourate/' | append: n | append: '/' | relative_url }}">{% if sp %}{{ sp.title }}{% else %}Sourate {{ n }}{% endif %}</a></li>
{% endfor %}
</ul>

<h2 id="blocs">Affichage continu des blocs</h2>
<p>Une page par sourate : tous ses blocs d'étude à la suite, avec notes lexicales.</p>
<ul class="kitab-list">
{% for n in (1..114) %}{% assign sk = 's' | append: n %}{% assign sp = site.pages | where: "sourate_key", sk | where: "layout", "sourate" | first %}
  <li><a href="{{ '/blocs/' | append: n | append: '/' | relative_url }}">{% if sp %}{{ sp.title }}{% else %}Sourate {{ n }}{% endif %}</a></li>
{% endfor %}
</ul>
</div>
</div>
