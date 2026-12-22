---
layout: default
title: "Constructions remarquables du Livre"
subtitle: "نَظْمُ الْكِتَابِ"
permalink: /etudes/constructions/
---

<div class="site-main">
  <div class="page-header">
    <div class="page-header__categorie" style="font-family:var(--font-arabe);font-size:1.4rem;color:var(--or3);margin-bottom:.5rem;direction:rtl;">نَظْمُ الْكِتَابِ</div>
    <h1 class="page-header__titre">Constructions remarquables du Livre</h1>
    <p class="page-header__subtitle">Faits de composition du texte, relevés et mis à l’épreuve par la lecture intratextuelle : ce que le Livre construit, répète, ouvre ou laisse ouvert.</p>
  </div>

  <p style="text-align:center;margin:2rem 0;">
    <a href="/etudes/" style="font-family:var(--font-titre);font-size:.65rem;letter-spacing:.1em;text-transform:uppercase;color:var(--or2);background:var(--bg4);border:1px solid var(--bg5);border-radius:3px;padding:.35rem .8rem;text-decoration:none;">← Toutes les études</a>
  </p>

  <div class="etudes-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.4rem;margin-top:2rem;">
    {% assign cat_etudes = site.etudes | where: "categorie_slug", "constructions" %}{% assign cat_etudes_2 = site.etudes | where: "categorie_slug_2", "constructions" %}{% assign cat_etudes = cat_etudes | concat: cat_etudes_2 | sort: "order" %}
    {% for etude in cat_etudes %}
    {% unless etude.coming_soon %}
    <a class="etude-card" href="{{ etude.url | relative_url }}">
      {% if etude.racine_ar %}
      <div class="etude-card__arabic">{{ etude.racine_ar }}</div>
      {% endif %}
      <div class="etude-card__title">{{ etude.title }}</div>
      {% if etude.subtitle %}
      <div class="etude-card__subtitle">{{ etude.subtitle | truncate: 80 }}</div>
      {% endif %}
    </a>
    {% endunless %}
    {% endfor %}
  </div>
</div>
