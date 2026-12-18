---
layout: default
title: "Analyseur de document"
permalink: /atelier/analyseur/
description: "Déposez un document (PDF ou Word) ou collez un texte : l'analyseur confronte ses affirmations au texte coranique et produit un rapport pédagogique — conforme, contradictoire, non traité — avec les versets pour preuves."
search: false
---
<div class="site-main">
  <header class="page-header">
    <div class="page-header__categorie">islamducoran.fr</div>
    <h1 class="page-header__title">Analyseur de document</h1>
    <p class="page-header__subtitle">Que dit le Coran de ce que ce document affirme ? Le texte coranique répond, verset à l'appui</p>
  </header>

  <nav class="at-modes" aria-label="Modes de l'Atelier">
    <a href="{{ '/atelier/' | relative_url }}">Composer une étude</a>
    <a href="{{ '/atelier/analyseur/' | relative_url }}" aria-current="page">Analyser un document</a>
  </nav>

  <p class="an-intro">L'analyseur lit votre document, en isole les affirmations qui touchent au <em>dīn</em>, puis les confronte au seul texte coranique. Pour chacune, il rend l'un de quatre verdicts, <strong>toujours accompagné des versets</strong> sur lesquels il s'appuie. Ce qui n'est pas dans le Coran n'est pas déclaré « faux » : il est dit <em>non traité</em>.</p>

  <form class="at-form" id="an-form" autocomplete="off">
    <div class="an-depot">
      <label class="at-label" for="an-fichier">Votre document (PDF ou Word .docx)</label>
      <input type="file" id="an-fichier" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document">
      <p class="an-ou">ou</p>
      <label class="at-label" for="an-texte">Collez un texte</label>
      <textarea id="an-texte" rows="6" maxlength="40000" placeholder="Collez ici le texte à analyser (6 000 mots au plus)…" dir="auto"></textarea>
      <p class="at-aide">Le fichier n'est ni envoyé ni conservé : son texte est lu dans votre navigateur, et seuls des extraits de ce texte sont transmis au service d'analyse, le temps de l'analyse. Limites : 12 pages ou 6 000 mots ; les PDF scannés (images) ne sont pas lus ; deux analyses par heure.</p>
    </div>

    <div class="an-consigne-champ">
      <label class="at-label" for="an-consigne">Votre consigne <small>(facultatif)</small></label>
      <input class="at-sujet" type="text" id="an-consigne" name="consigne" maxlength="300" dir="auto"
             placeholder="Que voulez-vous que l'analyse mette en évidence dans ce document ?">
      <p class="lab-exemples">Exemples :
        <a href="#" data-consigne="Montre-moi en quoi ce document comporte du shirk">le shirk</a> ·
        <a href="#" data-consigne="Relève ce qui s'appuie sur autre chose que le Coran">hors du Coran</a> ·
        <a href="#" data-consigne="Vérifie ce que ce document dit de la prière">la prière</a> ·
        <a href="#" data-consigne="Quelles attributions à Allaah sont conformes ou non au Coran ?">les attributs d'Allaah</a>
      </p>
      <p class="at-aide">La consigne oriente la lecture : l'analyseur relève en priorité les passages concernés et dit en quoi, d'après le texte coranique, ils s'y rapportent. Elle ne change ni la méthode ni les quatre verdicts, et le rapport qualifie ce que le document <em>énonce</em>, jamais les personnes ni leur foi.</p>
    </div>

    <div class="at-grille">
      <fieldset class="at-groupe"><legend>Affichage des versets</legend>
        <label><input type="checkbox" name="arabe" checked> Texte arabe</label>
        <label><input type="checkbox" name="trl" checked> Translittération</label>
      </fieldset>
      <fieldset class="at-groupe"><legend>Attention</legend>
        <p class="an-note">L'analyseur mesure la <strong>conformité au texte coranique</strong>. Il ne juge ni les personnes ni leurs intentions, et son rapport peut comporter des erreurs : vérifiez chaque point dans les versets cités.</p>
      </fieldset>
    </div>

    <div class="at-actions-form">
      <button type="submit" class="portes__btn" id="an-go">Analyser le document</button>
      <button type="button" class="at-lien" id="an-stop" hidden>Arrêter</button>
    </div>
  </form>

  <div class="at-prog" id="an-prog" hidden><div class="at-bar"><i id="an-bar"></i></div></div>
  <p class="at-status" id="an-status" aria-live="polite"></p>

  <article class="at-result an-rapport" id="an-rapport" hidden></article>

  <div class="at-actions" id="an-actions" hidden>
    <button type="button" class="portes__btn" id="an-pdf">Télécharger le rapport en PDF</button>
    <button type="button" class="at-lien" id="an-md">Télécharger en Markdown</button>
    <p class="at-aide">PDF : dans la fenêtre d'impression, choisissez « Enregistrer au format PDF » comme destination.</p>
  </div>
</div>
<script src="{{ '/assets/js/ancrage.js' | relative_url }}"></script>
<script src="{{ '/assets/js/analyseur.js' | relative_url }}"></script>
