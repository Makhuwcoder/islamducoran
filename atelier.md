---
layout: default
title: "Atelier d'étude"
permalink: /atelier/
description: "Composez votre étude du Coran par lui-même : choisissez un sujet, votre âge, votre niveau et la profondeur souhaitée, puis lisez-la en ligne ou téléchargez-la en PDF."
search: false
---
<div class="site-main">
  <header class="page-header">
    <div class="page-header__categorie">islamducoran.fr</div>
    <h1 class="page-header__title">Atelier d'étude</h1>
    <p class="page-header__subtitle">Composez une étude à votre mesure — le texte coranique d'abord, vos réglages ensuite</p>
  </header>

  <nav class="at-modes" aria-label="Modes de l'Atelier">
    <a href="{{ '/atelier/' | relative_url }}" aria-current="page">Composer une étude</a>
    <a href="{{ '/atelier/analyseur/' | relative_url }}">Analyser un document</a>
  </nav>

  <form class="at-form" id="at-form" autocomplete="off">
    <label class="at-label" for="at-sujet">Que voulez-vous étudier ?</label>
    <input class="at-sujet" type="text" id="at-sujet" name="sujet" list="at-suggest" maxlength="300" required
           placeholder="Un thème, un mot arabe, une racine (k-l-m), un verset (25:30)…" dir="auto">
    <datalist id="at-suggest"></datalist>
    <p class="lab-exemples">Exemples :
      <a href="#" data-sujet="La prière dans le Coran">La prière</a> ·
      <a href="#" data-sujet="Le Jour dernier">Le Jour dernier</a> ·
      <a href="#" data-sujet="Ce que dit le Coran des nabiyyūn">Les nabiyyūn</a> ·
      <a href="#" data-sujet="La racine ك ل م">ك ل م</a> ·
      <a href="#" data-sujet="Le verset 25:30">25:30</a>
    </p>

    <div class="at-grille">
      <fieldset class="at-groupe"><legend>Pour qui ?</legend>
        <label><input type="radio" name="age" value="enfant"> Enfant <small>8–11 ans</small></label>
        <label><input type="radio" name="age" value="ado"> Adolescent <small>12–17 ans</small></label>
        <label><input type="radio" name="age" value="adulte" checked> Adulte</label>
      </fieldset>
      <fieldset class="at-groupe"><legend>Niveau de complexité</legend>
        <label><input type="radio" name="niv" value="debutant" checked> Débutant <small>tout est expliqué</small></label>
        <label><input type="radio" name="niv" value="intermediaire"> Intermédiaire</label>
        <label><input type="radio" name="niv" value="avance"> Avancé <small>racines, occurrences</small></label>
        <label><input type="radio" name="niv" value="erudit"> Érudit <small>analyse serrée, objections</small></label>
      </fieldset>
      <fieldset class="at-groupe"><legend>Profondeur et longueur</legend>
        <label><input type="radio" name="prof" value="resume"> Résumé <small>≈ 300 mots · 1 min</small></label>
        <label><input type="radio" name="prof" value="synthese" checked> Synthèse <small>≈ 750 mots · 5 sections</small></label>
        <label><input type="radio" name="prof" value="detaille"> Détaillé <small>≈ 1 600 mots · 7 sections</small></label>
        <label><input type="radio" name="prof" value="expert"> Expert <small>≈ 3 000 mots · 10 sections</small></label>
      </fieldset>
      <fieldset class="at-groupe"><legend>Affichage</legend>
        <label><input type="checkbox" name="arabe" checked> Texte arabe des versets</label>
        <label><input type="checkbox" name="trl" checked> Translittération</label>
        <label><input type="checkbox" name="questions"> Questions de réflexion à la fin</label>
      </fieldset>
    </div>

    <div class="at-actions-form">
      <button type="submit" class="portes__btn" id="at-go">Composer l'étude</button>
      <button type="button" class="at-lien" id="at-lien">Copier le lien de ces réglages</button>
      <button type="button" class="at-lien" id="at-stop" hidden>Arrêter</button>
    </div>
  </form>

  <div class="at-prog" id="at-prog" hidden><div class="at-bar"><i id="at-bar"></i></div></div>
  <p class="at-status" id="at-status" aria-live="polite"></p>

  <article class="at-result" id="at-result" hidden>
    <header class="at-entete">
      <div class="at-entete__site">islamducoran.fr — Atelier d'étude</div>
      <h2 id="at-titre"></h2>
      <p id="at-meta"></p>
    </header>
    <div id="at-body"></div>
    <footer class="at-pied">
      <p><strong>À lire avant de s'appuyer sur cette étude.</strong> Elle est composée à la demande à partir du corpus de islamducoran.fr ; les versets et traductions sont repris tels quels des blocs de traduction du site, mais le commentaire est rédigé automatiquement et peut comporter des erreurs. Elle n'a pas la valeur d'une étude publiée. Vérifiez chaque point dans le <a href="/laboratoire/">Laboratoire</a> et dans les <a href="/etudes/">études publiées</a>.</p>
    </footer>
  </article>

  <div class="at-actions" id="at-actions" hidden>
    <button type="button" class="portes__btn" id="at-pdf">Télécharger en PDF</button>
    <button type="button" class="at-lien" id="at-md">Télécharger en Markdown</button>
    <p class="at-aide">PDF : dans la fenêtre d'impression, choisissez « Enregistrer au format PDF » comme destination.</p>
  </div>
</div>
<script src="{{ '/assets/js/ancrage.js' | relative_url }}"></script>
<script src="{{ '/assets/js/atelier.js' | relative_url }}"></script>
