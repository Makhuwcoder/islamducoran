---
layout: default
title: "Questions non retenues"
permalink: /questions/non-retenues/
description: "Les motifs pour lesquels une question n'est pas retenue, et la liste publique des refus (motif et date, jamais le texte)."
search: false
---
<div class="site-main">
  <header class="page-header">
    <div class="page-header__categorie">islamducoran.fr · Questions</div>
    <h1 class="page-header__title">Questions non retenues</h1>
    <p class="page-header__subtitle">Ce que nous refusons, et pourquoi</p>
  </header>

  <div class="qs-boite">
    <h2>Les motifs de refus</h2>
    <ul>
      <li><strong>Question personnelle</strong> : elle porte sur la situation d’une personne précise (avis sur un cas, consultation). Le site n’émet pas d’avis individuel.</li>
      <li><strong>Question polémique</strong> : elle vise à opposer des personnes ou des groupes plutôt qu’à comprendre le texte.</li>
      <li><strong>Question injurieuse</strong> : elle contient des insultes ou des propos haineux.</li>
      <li><strong>Autre motif</strong> : question hors sujet, plusieurs questions en une, ou impossible à comprendre après deux échanges.</li>
    </ul>
    <p>Le texte d’une question refusée n’est jamais publié : seuls la date et le motif apparaissent ci-dessous.</p>
  </div>

  <ul class="qs-liste" id="nr-liste"><li>Chargement…</li></ul>
  <p class="lab-exemples"><a href="/questions/">Poser une question</a></p>
</div>
<script>window.QS = { api: {{ site.questions_api_url | jsonify }} };</script>
<script src="{{ '/assets/js/questions.js' | relative_url }}"></script>
