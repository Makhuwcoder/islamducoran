---
layout: default
title: "Traduction Linguistique du Coran"
subtitle: "Traduction française conduite selon la méthode islamducoran.fr — Arabe classique · Sans tafsīr · Sans ḥadīth"
date: 2024-01-01
description: "Traduction du Coran en français selon la méthode islamducoran.fr : lexicographie arabe classique, dit/non-dit, respect de la structure linguistique du français."
permalink: /traduction/
---

<div class="site-main">

<header class="page-header">
  <div class="page-header__categorie">islamducoran.fr</div>
  <h1 class="page-header__title">Traduction Linguistique du Coran</h1>
  <p class="page-header__subtitle">Méthode exclusive : racines arabes anciennes · sans Tafsīr · sans Ḥadīth</p>
</header>

<div class="page-body trad-page">

<style>
/* ═══════════════════════════════════════════
   NAVIGATION PRINCIPALE — SÉLECTEUR DE MODE
═══════════════════════════════════════════ */
.trad-mode-tabs {
  display: flex;
  gap: .5rem;
  margin: 0 0 -1px;
  position: relative;
  z-index: 1;
}
.trad-mode-tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: .2rem;
  text-align: left;
  cursor: pointer;
  font-family: var(--font-texte, 'Cormorant Garamond', serif);
  background: var(--bg2, #16130e);
  border: 1px solid var(--bg5, #3a3020);
  border-bottom: none;
  border-radius: 6px 6px 0 0;
  padding: .85rem 1.1rem;
  transition: background .15s, border-color .15s;
}
.trad-mode-tab__titre {
  font-family: var(--font-titre, 'Cinzel', serif);
  font-size: .68rem;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--texte-2, #c8b89a);
}
.trad-mode-tab__desc {
  font-size: .8rem;
  font-style: italic;
  color: var(--texte-2, #c8b89a);
  opacity: .75;
}
.trad-mode-tab.is-active {
  background: var(--bg3, #1e1a12);
  border-color: var(--or3, #8a6a2a);
}
.trad-mode-tab.is-active .trad-mode-tab__titre { color: var(--or2, #c9a84c); }
.trad-mode-tab:not(.is-active):hover { background: var(--bg3, #1e1a12); }
.trad-mode-panel { display: none; }
.trad-mode-panel.is-active { display: block; }

/* ═══════════════════════════════════════════
   NAVIGATION PRINCIPALE
═══════════════════════════════════════════ */
.trad-nav {
  margin: 0 0 2.5rem;
  background: var(--bg3, #1e1a12);
  border: 1px solid var(--or3, #8a6a2a);
  border-radius: 0 6px 6px 6px;
  padding: 1.3rem 1.5rem;
}
.trad-nav__label {
  display: block;
  font-family: var(--font-titre, 'Cinzel', serif);
  font-size: .6rem;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: var(--or2, #c9a84c);
  margin-bottom: .75rem;
}
.trad-nav__select {
  display: block;
  width: 100%;
  background: var(--bg4, #2a2318);
  color: var(--texte, #f0e2c0);
  border: 1px solid var(--or3, #8a6a2a);
  border-radius: 4px;
  padding: .6rem .85rem;
  font-family: var(--font-texte, 'Cormorant Garamond', serif);
  font-size: 1rem;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23c9a84c' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right .85rem center;
  padding-right: 2.4rem;
  transition: border-color .2s;
}
.trad-nav__select:focus { outline: none; border-color: var(--or2, #c9a84c); }
.trad-nav__select option { background: #1e1a12; color: #f0e2c0; }
.trad-nav__select optgroup { color: #c9a84c; font-style: normal; font-weight: 600; }
.trad-nav__row {
  display: flex;
  gap: .6rem;
  margin-top: .8rem;
  flex-wrap: wrap;
}
.trad-nav__btn {
  font-family: var(--font-titre, 'Cinzel', serif);
  font-size: .58rem;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--bg2, #16130e);
  background: var(--or2, #c9a84c);
  border: none;
  border-radius: 3px;
  padding: .38rem .9rem;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  transition: background .15s;
}
.trad-nav__btn:hover { background: var(--or1, #e2c97e); }
.trad-nav__btn--outline {
  background: transparent;
  color: var(--or2, #c9a84c);
  border: 1px solid var(--or3, #8a6a2a);
}
.trad-nav__btn--outline:hover { background: var(--bg3, #1e1a12); }

/* ═══════════════════════════════════════════
   SECTIONS INTERNES
═══════════════════════════════════════════ */
.trad-section {
  margin: 2.5rem 0;
  padding-top: 1.5rem;
  border-top: 1px solid var(--bg5, #3a3020);
}
.trad-section__titre {
  font-family: var(--font-titre, 'Cinzel', serif);
  font-size: .75rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--or2, #c9a84c);
  margin-bottom: 1.2rem;
}

/* ═══════════════════════════════════════════
   CALLOUTS
═══════════════════════════════════════════ */
.trad-callout {
  margin: 1.5rem 0;
  padding: 1rem 1.3rem;
  border-radius: 4px;
  border-left: 3px solid var(--or3, #8a6a2a);
  background: var(--bg3, #1e1a12);
}
.trad-callout--pivot {
  border-left-color: #910D0D;
  background: rgba(145, 13, 13, .08);
}
.trad-callout--avert {
  border-left-color: #c9a84c;
  background: rgba(201, 168, 76, .07);
}
.trad-callout__label {
  font-family: var(--font-titre, 'Cinzel', serif);
  font-size: .6rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--or3, #8a6a2a);
  display: block;
  margin-bottom: .5rem;
}
.trad-callout--pivot .trad-callout__label { color: #c04040; }
.trad-callout--avert .trad-callout__label { color: var(--or2, #c9a84c); }

/* ═══════════════════════════════════════════
   FICHES TERMINOLOGIQUES
═══════════════════════════════════════════ */
.trad-fiche {
  margin: 2rem 0;
  border: 1px solid var(--bg5, #3a3020);
  border-radius: 5px;
  overflow: hidden;
}
.trad-fiche__header {
  background: var(--bg3, #1e1a12);
  padding: .9rem 1.3rem;
  display: flex;
  align-items: baseline;
  gap: 1rem;
  flex-wrap: wrap;
}
.trad-fiche__ar {
  font-family: 'Amiri', serif;
  font-size: 1.6rem;
  color: var(--or2, #c9a84c);
  direction: rtl;
}
.trad-fiche__titre {
  font-family: var(--font-titre, 'Cinzel', serif);
  font-size: .8rem;
  letter-spacing: .08em;
  color: var(--texte, #f0e2c0);
  text-transform: uppercase;
}
.trad-fiche__body {
  padding: 1.1rem 1.3rem;
  background: var(--bg2, #16130e);
}
.trad-fiche__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2rem;
  margin-top: 1rem;
}
@media (max-width: 640px) { .trad-fiche__row { grid-template-columns: 1fr; } }
.trad-fiche__col-label {
  font-family: var(--font-titre, 'Cinzel', serif);
  font-size: .6rem;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--or3, #8a6a2a);
  margin-bottom: .4rem;
}

/* ═══════════════════════════════════════════
   TABLEAU COMPARATIF
═══════════════════════════════════════════ */
.trad-table {
  width: 100%;
  border-collapse: collapse;
  font-size: .9rem;
  margin: 1.2rem 0;
}
.trad-table th {
  background: var(--bg3, #1e1a12);
  color: var(--or2, #c9a84c);
  font-family: var(--font-titre, 'Cinzel', serif);
  font-size: .6rem;
  letter-spacing: .1em;
  text-transform: uppercase;
  padding: .55rem .8rem;
  text-align: center;
  border: 1px solid var(--bg5, #3a3020);
}
.trad-table td {
  padding: .5rem .8rem;
  border: 1px solid var(--bg5, #3a3020);
  text-align: center;
  color: var(--texte, #f0e2c0);
  background: var(--bg2, #16130e);
}
.trad-table td.ar {
  font-family: 'Amiri', serif;
  font-size: 1.1rem;
  direction: rtl;
}
.trad-table tr:hover td { background: var(--bg3, #1e1a12); }

/* ═══════════════════════════════════════════
   BOUTON RETOUR HAUT
═══════════════════════════════════════════ */
.trad-back {
  display: inline-block;
  margin: 2rem 0 0;
  font-family: var(--font-titre, 'Cinzel', serif);
  font-size: .65rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--bg2, #16130e);
  background: var(--or3, #8a6a2a);
  text-decoration: none;
  border: none;
  border-radius: 4px;
  padding: .55rem 1.2rem;
  transition: background .15s;
}
.trad-back:hover { background: var(--or2, #c9a84c); color: var(--bg2, #16130e); }

/* ═══════════════════════════════════════════
   PROGRESSION CHANTIER
═══════════════════════════════════════════ */
.trad-progress {
  margin: 2rem 0;
}
.trad-progress__item {
  display: flex;
  align-items: center;
  gap: .9rem;
  padding: .7rem 1rem;
  border-radius: 4px;
  margin-bottom: .5rem;
  background: var(--bg3, #1e1a12);
  border: 1px solid var(--bg5, #3a3020);
}
.trad-progress__badge {
  font-family: var(--font-titre, 'Cinzel', serif);
  font-size: .55rem;
  letter-spacing: .08em;
  text-transform: uppercase;
  padding: .2rem .55rem;
  border-radius: 3px;
  white-space: nowrap;
  flex-shrink: 0;
}
.trad-progress__badge--live {
  background: rgba(44, 74, 62, .6);
  color: #7ec8a0;
  border: 1px solid #2c4a3e;
}
.trad-progress__badge--wip {
  background: rgba(90, 56, 32, .5);
  color: #d4a57a;
  border: 1px solid #5a3820;
}
.trad-progress__text {
  font-size: .92rem;
  color: var(--texte, #f0e2c0);
  flex: 1;
}
.trad-progress__link {
  font-family: var(--font-titre, 'Cinzel', serif);
  font-size: .55rem;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--or2, #c9a84c);
  text-decoration: none;
  border: 1px solid var(--or3, #8a6a2a);
  border-radius: 3px;
  padding: .22rem .6rem;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background .15s;
}
.trad-progress__link:hover { background: var(--bg4, #2a2318); }
</style>

<!-- ═══ ANCRE HAUT ═══ -->
<div id="top-trad"></div>

<!-- ═══════════════════════════════════════════════════════════
     DEUX OUTILS DE NAVIGATION — PAR BLOCS / PAR SOURATE
═══════════════════════════════════════════════════════════ -->
<div class="trad-mode-tabs">
  <div class="trad-mode-tab is-active" id="tab-blocs" onclick="tradShowMode('blocs')">
    <span class="trad-mode-tab__titre">▸ Naviguer par blocs</span>
    <span class="trad-mode-tab__desc">Étude détaillée — notes lexicales, dit/non-dit</span>
  </div>
  <div class="trad-mode-tab" id="tab-sourate" onclick="tradShowMode('sourate')">
    <span class="trad-mode-tab__titre">▸ Naviguer par sourate</span>
    <span class="trad-mode-tab__desc">Lecture continue — sourate entière, sans séparation</span>
  </div>
  <div class="trad-mode-tab" id="tab-lire" onclick="tradShowMode('lire')">
    <span class="trad-mode-tab__titre">▸ Lire le Kitāb</span>
    <span class="trad-mode-tab__desc">Ebook · blocs en continu · PDF téléchargeables</span>
  </div>
</div>

<div class="trad-nav trad-mode-panel is-active" id="panel-blocs">
  <span class="trad-nav__label">▸ Choisir un bloc d'étude</span>
  <select class="trad-nav__select" id="trad-select" onchange="tradSetVal(this.value)">
    <option value="" disabled selected>― Choisir une section ―</option>

    <optgroup label="Outils préliminaires">
      <option value="#problematique">↓ Problématique — Al-Kitmān wa-l-Ṣadd</option>
      <option value="#principes">↓ Principes de traduction</option>
      <option value="#fiches">↓ Fiches terminologiques</option>
    </optgroup>

    <optgroup label="Note · Sommaires">
      <option value="/etudes/trad-methode-note/">↓ Note méthodologique</option>
      <option value="/etudes/trad-nomenclature-sourates/">↓ Nomenclature des sourates — passe préliminaire S5–S114</option>
      <option value="/etudes/trad-sommaire-1/">↓ Sommaire Partie 1 — S1 · S2:1–29</option>
      <option value="/etudes/trad-sommaire-2/">↓ Sommaire Partie 2 — S2:30–129</option>
      <option value="/etudes/trad-sommaire-3/">↓ Sommaire Partie 3 — S2:130–286</option>
      <option value="/etudes/trad-sommaire-s3/">↓ Sommaire Sourate 3 — S3:1–200</option>
      <option value="/etudes/trad-sommaire-s4/">↓ Sommaire Sourate 4 — S4:1–176</option>
    </optgroup>

    <optgroup label="Études préliminaires">
      <option value="/etudes/trad-muqattaat/">↓ Les Muqaṭṭaʿāt — Lettres séparées du Coran</option>
    </optgroup>

    <optgroup label="Sourate 1 · S1:1–7 · Al-Ṭalab — La Requête">
      <option value="/etudes/trad-s1-al-talab/">↓ S1:1–7 · Al-Ṭalab — 7 versets avec audio</option>
    </optgroup>

    <optgroup label="Sourate 2 · Al-Ijāba — La Réponse · S2:1–129">
      <option value="/etudes/trad-s2-bloc1/">↓ Bloc I · S2:1–29 — Portraits · Taḥaddī</option>
      <option value="/etudes/trad-s2-bloc2/">↓ Bloc II · S2:30–74 — Ādam · Fils d'Isrāʾīl</option>
      <option value="/etudes/trad-s2-bloc3/">↓ Bloc III · S2:75–103 — Falsifications · Bābil</option>
      <option value="/etudes/trad-s2-bloc4/">↓ Bloc IV · S2:104–129 — Qibla · Ibrāhīm</option>
    </optgroup>

    <optgroup label="Sourate 2 · Al-Ijāba — S2:130–179">
      <option value="/etudes/trad-s2-bloc5/">↓ Bloc V · S2:130–157 — Milla · Qibla · Épreuve</option>
      <option value="/etudes/trad-s2-bloc6/">↓ Bloc VI · S2:158–179 — Shaʿāʾir · Birr · Qiṣāṣ</option>
    </optgroup>

    <optgroup label="Sourate 2 · Al-Ijāba — S2:180–286 (intégrale)">
      <option value="/etudes/trad-s2-bloc7/">↓ Bloc VII · S2:180–199 — Waṣiyya · Ṣiyām · Qitāl · Ḥajj</option>
      <option value="/etudes/trad-s2-bloc8/">↓ Bloc VIII · S2:200–227 — Qitāl · Khamr · Maysir · Mariage · Maḥīḍ</option>
      <option value="/etudes/trad-s2-bloc9/">↓ Bloc IX · S2:228–242 — ʿIdda · Ṭalāq · Allaitement · Veuvage</option>
      <option value="/etudes/trad-s2-bloc10/">↓ Bloc X · S2:243–253 — Ṭālūt et Jālūt · Les rusul distingués</option>
      <option value="/etudes/trad-s2-bloc11/">↓ Bloc XI · S2:254–266 — Āyat al-Kursī · Lā ikrāha fī l-dīn · Ibrāhīm</option>
      <option value="/etudes/trad-s2-bloc12/">↓ Bloc XII · S2:267–283 — Ribā · Āyat al-dayn</option>
      <option value="/etudes/trad-s2-bloc13/">↓ Bloc XIII · S2:284–286 — Āmana l-rasūl · Clôture de la sourate</option>
    </optgroup>

    <optgroup label="Sourate 3 · Al-Tamḥīṣ, al-Tabyīn wa-l-Iʿtiṣām — Le tri par l'épreuve, la clarification et l'attachement ferme — S3:1–200 (complète)">
      <option value="/etudes/trad-s3-bloc1/">↓ Bloc I · S3:1–32 — Tanzīl · Muḥkamāt/Mutashābihāt · Al-islām · Mālik al-Mulk</option>
      <option value="/etudes/trad-s3-bloc2/">↓ Bloc II · S3:33–63 — Āl ʿImrān · Maryam · ʿĪsā · Mubāhala</option>
      <option value="/etudes/trad-s3-bloc3/">↓ Bloc III · S3:64–99 — Parole commune · Ibrāhīm · Mīthāq des nabiyyūn · Maison de Bakka</option>
      <option value="/etudes/trad-s3-bloc4/">↓ Bloc IV · S3:100–129 — Al-Iʿtiṣām · Meilleure umma · Biṭāna · Ouverture de Badr</option>
      <option value="/etudes/trad-s3-bloc5/">↓ Bloc V · S3:130–148 — Ribā · Bayān · Al-Tamḥīṣ · Muḥammad n'est qu'un rasūl</option>
      <option value="/etudes/trad-s3-bloc6/">↓ Bloc VI · S3:149–180 — Uḥud · Second tamḥīṣ · Munāfiqūn · Tués sur le chemin d'Allaah</option>
      <option value="/etudes/trad-s3-bloc7/">↓ Bloc VII · S3:181–200 — Al-Tabyīn (mīthāq S3:187) · Ūlū l-albāb · Clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 4 · Al-ʿAdl wa-l-Qisṭ — La justice et l'équité — S4:1–176 (complète)">
      <option value="/etudes/trad-s4-bloc1/">↓ Bloc I · S4:1–23 — Origine unique · Orphelins · Farāʾiḍ de l'héritage · Unions interdites</option>
      <option value="/etudes/trad-s4-bloc2/">↓ Bloc II · S4:24–43 — Muḥṣanāt · Grands péchés · Qawwāmūn et nushūz · Iḥsān · Ṣalāt et tayammum</option>
      <option value="/etudes/trad-s4-bloc3/">↓ Bloc III · S4:44–57 — Distorsion de la parole · Le shirk · Jibt et ṭāghūt · Croire ou se détourner</option>
      <option value="/etudes/trad-s4-bloc4/">↓ Bloc IV · S4:58–70 — Al-amāna et al-ʿadl · Ūlī l-amr · Arbitrage du rasūl · Les quatre compagnies</option>
      <option value="/etudes/trad-s4-bloc5/">↓ Bloc V · S4:71–91 — Le qitāl fī sabīli llāh · Obéir au rasūl, méditer le Coran · Les munāfiqūn dans le conflit</option>
      <option value="/etudes/trad-s4-bloc6/">↓ Bloc VI · S4:92–100 — L'homicide du croyant · Vérifier avant d'agir · Les mustaḍʿafīn et l'hijra</option>
      <option value="/etudes/trad-s4-bloc7/">↓ Bloc VII · S4:101–115 — La ṣalāt en voyage et en crainte · Juger selon le ḥaqq, ne pas défendre les traîtres · Le conseil secret</option>
      <option value="/etudes/trad-s4-bloc8/">↓ Bloc VIII · S4:116–134 — Le shirk et le shayṭān · Remettre son wajh à Allaah · Le nushūz de l'époux · Ce qui appartient à Allaah</option>
      <option value="/etudes/trad-s4-bloc9/">↓ Bloc IX · S4:135–152 — Se tenir pour la justice, même contre soi-même · Les munāfiqūn démasqués · Ne pas différencier entre les rusul</option>
      <option value="/etudes/trad-s4-bloc10/">↓ Bloc X · S4:153–176 — Ce que les gens du Livre ont demandé · Ils ne l'ont pas tué avec certitude · Ne pas dire « trois » · Clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 5 · Al-Māʾida — La Table — S5:1–120 (complète)">
      <option value="/etudes/trad-s5-bloc1/">↓ Bloc I · S5:1–6 — Al-ʿuqūd · Les shaʿāʾir · L'illicite alimentaire · L'achèvement du dīn · Wuḍūʾ et tayammum</option>
      <option value="/etudes/trad-s5-bloc2/">↓ Bloc II · S5:7–16 — Le mīthāq rappelé · La justice envers ceux qu'on hait · Le mīthāq rompu de Banū Isrāʾīl et des Naṣārā · Le nūr et le kitāb mubīn</option>
      <option value="/etudes/trad-s5-bloc3/">↓ Bloc III · S5:17–32 — Le rejet de « Allaah, c'est al-Masīḥ » et de « nous sommes les fils d'Allaah » · Mūsā et le refus d'entrer en terre sanctifiée · Le récit des deux fils d'Ādam · Le principe posé sur la vie humaine</option>
      <option value="/etudes/trad-s5-bloc4/">↓ Bloc IV · S5:33–40 — La muḥāraba et le fasād fī l-arḍ · L'exception du retour avant capture · La taqwā, la wasīla et l'effort · Nulle rançon contre le châtiment · Le vol et son retour possible</option>
      <option value="/etudes/trad-s5-bloc5/">↓ Bloc V · S5:41–50 — Le ḥukm dans la Tawrāh, l'Injīl et le Kitāb · La shirʿa et le minhāj distincts · Le ḥukm de la jāhiliyya</option>
      <option value="/etudes/trad-s5-bloc6/">↓ Bloc VI · S5:51–64 — La wilāya interdite · Le ḥizb d'Allaah · La dérision du dīn et de la ṣalāt · Yad Allaah face à l'accusation d'avarice</option>
      <option value="/etudes/trad-s5-bloc7/">↓ Bloc VII · S5:65–71 — L'iqāma des Livres · Le tablīgh, essence de la risāla · Le critère universel de la foi · Le mīthāq des Banū Isrāʾīl</option>
      <option value="/etudes/trad-s5-bloc8/">↓ Bloc VIII · S5:72–81 — Le rejet de « Allaah, c'est al-Masīḥ » et de « le troisième de trois » · L'humanité du Masīḥ et de sa mère · Ne pas excéder dans le dīn · La malédiction des Banū Isrāʾīl kāfirūn · L'alliance interdite, le sakhaṭ</option>
      <option value="/etudes/trad-s5-bloc9/">↓ Bloc IX · S5:82–89 — Hostilité et proximité affective · Qissīsūn et ruhbān sans istikbār · Ne pas interdire ce qu'Allaah a rendu licite · Laghw et serment délibéré, la kaffāra</option>
      <option value="/etudes/trad-s5-bloc10/">↓ Bloc X · S5:90–108 — Khamr et maysir, rijs et œuvre du shayṭān · Le gibier en ḥurum et sa kaffāra · La Kaʿba, qiyām pour les gens · Ne pas interroger, rejeter la fabrication ancestrale · Le témoignage de la waṣiyya</option>
      <option value="/etudes/trad-s5-bloc11/">↓ Bloc XI · S5:109–120 — Le jour du rassemblement des rusul · Le bienfait sur ʿĪsā · La Māʾida, qui donne son nom à la sourate · Le désaveu d'ʿĪsā · Clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 6 · Al-Anʿām — S6:1–165 (complète)">
      <option value="/etudes/trad-s6-bloc1/">↓ Bloc I · S6:1–18 — La création · Ténèbres et lumière · Les mukadhdhibīn · La raḥma prescrite · Al-Qāhir</option>
      <option value="/etudes/trad-s6-bloc2/">↓ Bloc II · S6:19–45 — Le témoignage suprême · La reconnaissance dissimulée · La scène du Feu · La parole immuable · L'endurcissement des cœurs</option>
      <option value="/etudes/trad-s6-bloc3/">↓ Bloc III · S6:46–73 — Ni trésors ni ghayb ni malak · La raḥma prescrite · Les clefs du ghayb · Le shirk qui suit le salut · Sois, et cela est</option>
      <option value="/etudes/trad-s6-bloc4/">↓ Bloc IV · S6:74–90 — Ibrāhīm face aux astres · le ḥanīf · la ḥujja contre son peuple · la lignée des nabiyyūn · Kitāb, ḥukm, nubuwwa</option>
      <option value="/etudes/trad-s6-bloc5/">↓ Bloc V · S6:91–108 — qadr d'Allaah · Umm al-Qurā · la scène de la mort · signes de la rubūbiyya · badīʿ, walad et ṣāḥiba écartés · lā tudrikuhu l-abṣār</option>
      <option value="/etudes/trad-s6-bloc6/">↓ Bloc VI · S6:109–135 — l'ennemi de chaque nabī · chercher un juge autre qu'Allaah · l'invocation du nom sur la nourriture · dār as-salām · al-Ghanī</option>
      <option value="/etudes/trad-s6-bloc7/">↓ Bloc VII · S6:136–165 — pratiques préislamiques du bétail · le grand passage éthique · les āyāt ultimes · clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 7 · Al-Aʿrāf — S7:1–206 (complète)">
      <option value="/etudes/trad-s7-bloc1/">↓ Bloc I · S7:1–34 — le Kitāb et l'avertissement · les cités anéanties · Ādam et Iblīs · le vêtement et la zīna</option>
      <option value="/etudes/trad-s7-bloc2/">↓ Bloc II · S7:35–58 — les deux compagnies et les gens des Aʿrāf · le taʾwīl attendu · création, istiwāʾ et tabāraka · la terre revivifiée</option>
      <option value="/etudes/trad-s7-bloc3/">↓ Bloc III · S7:59–93 — Nūḥ, Hūd, Ṣāliḥ, Lūṭ, Shuʿayb · le malaʾ contre les mustaḍʿafūn · fasād et iṣlāḥ · pleine mesure et pleine pesée</option>
      <option value="/etudes/trad-s7-bloc4/">↓ Bloc IV · S7:94–129 — Épreuve des nations · makr Allaah · Mūsā et Firʿawn · magiciens convertis · succession de la terre</option>
      <option value="/etudes/trad-s7-bloc5/">↓ Bloc V · S7:130–156 — Les plaies d'Égypte · la traversée de la mer · les quarante nuits · la demande de voir Allaah · le veau d'or</option>
      <option value="/etudes/trad-s7-bloc6/">↓ Bloc VI · S7:157–178 — Le nabī ummī annoncé · Le sabbat transgressé · Le mīthāq primordial · La parabole du chien</option>
      <option value="/etudes/trad-s7-bloc7/">↓ Bloc VII · S7:179–206 — Les Noms d'excellence · L'istidrāj · Le nafs unique et le shirk du couple · La clôture sur la sajda</option>
    </optgroup>
    <optgroup label="Sourate 8 · Al-Anfāl — S8:1–75 (complète)">
      <option value="/etudes/trad-s8-bloc1/">↓ Bloc I · S8:1–19 — Les anfāl · Les muʾminūn véritables · Badr : l'invocation exaucée · « Tu n'as pas jeté »</option>
      <option value="/etudes/trad-s8-bloc2/">↓ Bloc II · S8:20–40 — Entendre vraiment · Allaah s'interpose entre l'homme et son cœur · Le complot mecquois et le makr d'Allaah · La fitna et le dīn tout entier</option>
      <option value="/etudes/trad-s8-bloc3/">↓ Bloc III · S8:41–75 — Le khumus et le jour du Furqān · Badr revécu · La sunna d'Āl Firʿawn · La force préparée et l'inclination à la paix · Les asrā · La walāya selon l'hijra</option>
    </optgroup>
    <optgroup label="Sourate 9 · At-Tawba — S9:1–129 (complète)">
      <option value="/etudes/trad-s9-bloc1/">↓ Bloc I · S9:1–28 — La barāʾa et les quatre mois · Le sillage sacré expiré · Le ʿahd tenu ou rompu · Les mosquées d'Allaah · Ḥunayn</option>
      <option value="/etudes/trad-s9-bloc2/">↓ Bloc II · S9:29–60 — Le combat jusqu'à la jizya · Uzayr et al-Masīḥ « ibn Allaah » · Les aḥbār et ruhbān pris comme arbāb · Le kanz de l'or et de l'argent · Les quatre mois et le nasīʾ · L'épreuve de ceux qui restent en arrière · Les huit catégories de la zakāt</option>
      <option value="/etudes/trad-s9-bloc3/">↓ Bloc III · S9:61–89 — Le nabī qualifié d'oreille · Munāfiqūn et munāfiqāt, muʾminūn et muʾmināt · Fermeté envers kuffār et munāfiqūn · Le serment nié · La joie des différés et l'absence de prière sur leurs tombes</option>
      <option value="/etudes/trad-s9-bloc4/">↓ Bloc IV · S9:90–110 — Excuseurs arabes · Sābiqūn al-awwalūn · Munāfiqūn connus d'Allaah seul · Ṣadaqa et at-Tawwāb · Masjid ḍirār</option>
      <option value="/etudes/trad-s9-bloc5/">↓ Bloc V · S9:111–129 — L'achat des croyants · Istighfar interdit et Ibrāhīm · Le retour accueilli · Le rasūl issu de vous-mêmes</option>
    </optgroup>
    <optgroup label="Sourate 10 · Yūnus — S10:1–109 (complète)">
      <option value="/etudes/trad-s10-bloc1/">↓ Bloc I · S10:1–20 — Lettres séparées · rubūbiyya et istiwāʾ · les deux issues · la hâte humaine · le Kitāb inaltéré</option>
      <option value="/etudes/trad-s10-bloc2/">↓ Bloc II · S10:21–40 — Makr en miroir · parabole de l'eau · Demeure de la Salām · défi du Qurʾān</option>
      <option value="/etudes/trad-s10-bloc3/">↓ Bloc III · S10:41–70 — Désolidarisation des œuvres · le qisṭ répété · ḥalāl/ḥarām · awliyāʾ Allaah · le rejet du walad</option>
      <option value="/etudes/trad-s10-bloc4/">↓ Bloc IV · S10:71–103 — Nūḥ · Mūsā et Firʿawn · la déclaration tardive rejetée · le peuple de Yūnus · la mashīʾa</option>
      <option value="/etudes/trad-s10-bloc5/">↓ Bloc V · S10:104–109 — Le doute sur le dīn · le ḥanīf · nuire et être utile · chacun pour son nafs · patienter jusqu'au jugement</option>
    </optgroup>
    <optgroup label="Sourate 11 · Hūd — S11:1–123 (complète)">
      <option value="/etudes/trad-s11-bloc1/">↓ Bloc I · S11:1–24 — Le Kitāb uḥkimat · nadhīr et bashīr · le bienfait retiré/rendu · le shāhid et le Kitāb de Mūsā · les deux groupes</option>
      <option value="/etudes/trad-s11-bloc2/">↓ Bloc II · S11:25–49 — Nūḥ envoyé à son peuple · le rejet du malaʾ · l'arche sous Nos aʿyun · le déluge · l'intercession pour le fils · le débarquement béni</option>
      <option value="/etudes/trad-s11-bloc3/">↓ Bloc III · S11:50–83 — Hūd et ʿĀd · Ṣāliḥ et Thamūd · les rusul chez Ibrāhīm · les rusul chez Lūṭ</option>
      <option value="/etudes/trad-s11-bloc4/">↓ Bloc IV · S11:84–109 — Shuʿayb à Madyan · pleine mesure · Mūsā/Firʿawn · les cités racontées · le Jour et la mashīʾa</option>
      <option value="/etudes/trad-s11-bloc5/">↓ Bloc V · S11:110–123 — Clôture · Mūsā et le Kitāb · istiqāma et la ṣalāt · la mashīʾa et l'ikhtilāf · le ghayb rendu à Allaah</option>
    </optgroup>
    <optgroup label="Sourate 12 · Yūsuf — S12:1–111 (complète)">
      <option value="/etudes/trad-s12-bloc1/">↓ Bloc I · S12:1–20 — Ouverture · Songe de Yūsuf · Complot fraternel · Puits · Vente comme marchandise</option>
      <option value="/etudes/trad-s12-bloc2/">↓ Bloc II · S12:21–35 — Installation en Égypte · Tentation · Preuve du Rabb · Femmes de la cité · Prison</option>
      <option value="/etudes/trad-s12-bloc3/">↓ Bloc III · S12:36–57 — Compagnons de prison · Appel à l'unicité · Songe du roi · Exonération et nomination de Yūsuf</option>
      <option value="/etudes/trad-s12-bloc4/">↓ Bloc IV · S12:58–79 — Retour des frères · coupe cachée · dīn du roi · kayd</option>
      <option value="/etudes/trad-s12-bloc5/">↓ Bloc V · S12:80–111 — Retour à Yaʿqūb · Reconnaissance · Vue recouvrée · Clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 13 · Ar-Raʿd — S13:1–43 (complète)">
      <option value="/etudes/trad-s13-bloc1/">↓ Bloc I · S13:1–18 — Lettres séparées · rubūbiyya et istiwāʾ · al-Kabīr al-Mutaʿāl · les muʿaqqibāt · le tonnerre qui glorifie · la parabole de l'écume</option>
      <option value="/etudes/trad-s13-bloc2/">↓ Bloc II · S13:19–43 — ulū l-albāb · pacte et fasād · dhikr et apaisement · le mecr d'Allaah · Umm al-Kitāb</option>
    </optgroup>
    <optgroup label="Sourate 14 · Ibrāhīm — S14:1–52 (complète)">
      <option value="/etudes/trad-s14-bloc1/">↓ Bloc I · S14:1–18 — Lettres séparées · faire sortir des ẓulumāt vers le nūr · le récit de Mūsā · dialogue des rusul · la parabole de la cendre</option>
      <option value="/etudes/trad-s14-bloc2/">↓ Bloc II · S14:19–52 — Parabole de la bonne et de la mauvaise parole · niʿma substitué en kufr · l'invocation d'Ibrāhīm · clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 15 · Al-Ḥijr — S15:1–99 (complète)">
      <option value="/etudes/trad-s15-bloc1/">↓ Bloc I · S15:1–25 — Lettres séparées · Kitāb et Dhikr préservés · moquerie des rusul · ciel gardé des shayāṭīn · terre mesurée</option>
      <option value="/etudes/trad-s15-bloc2/">↓ Bloc II · S15:26–48 — Création d'Ādam et du jānn · refus d'Iblīs · délai accordé · sept portes de Jahannam · la Janna des muttaqīn</option>
      <option value="/etudes/trad-s15-bloc3/">↓ Bloc III · S15:49–77 — Ghafūr et le châtiment douloureux · l'annonce à Ibrāhīm · les hôtes de Lūṭ · le Cri et sijjīl</option>
      <option value="/etudes/trad-s15-bloc4/">↓ Bloc IV · S15:78–99 — aṣḥāb al-Aykah · aṣḥāb al-Ḥijr · sabʿ al-mathānī · muqtasimīn · adoration jusqu'à la certitude</option>
    </optgroup>
    <optgroup label="Sourate 16 · An-Naḥl — S16:1–128 (complète)">
      <option value="/etudes/trad-s16-bloc1/">↓ Bloc I · S16:1–29 — amr d'Allaah et création · anʿām et bienfaits · le chemin et les entités invoquées hors d'Allaah · l'orgueil</option>
      <option value="/etudes/trad-s16-bloc2/">↓ Bloc II · S16:30–63 — la demeure des muttaqīn · l'envoi des rusul · kun fa-yakūn · la prosternation universelle · l'ilāh unique · les filles attribuées à Allaah</option>
      <option value="/etudes/trad-s16-bloc3/">↓ Bloc III · S16:64–97 — l'abeille et le miel · les deux paraboles · le témoin de chaque umma · al-ʿadl wa-l-iḥsān · la fidélité au pacte</option>
      <option value="/etudes/trad-s16-bloc4/">↓ Bloc IV · S16:98–128 — istiʿādha et le shayṭān sans pouvoir · naskh et Rūḥ al-Qudus · kufr après īmān · ḥalāl et ḥarām · Ibrāhīm umma</option>
    </optgroup>
    <optgroup label="Sourate 17 · Al-Isrāʾ — S17:1–111 (complète)">
      <option value="/etudes/trad-s17-bloc1/">↓ Bloc I · S17:1–22 — isrāʾ nocturne · Banū Isrāʾīl et les deux fasād · le Qurʾān guide vers l'aqwam · ṭāʾir et le livre au cou · nul ilāh autre qu'Allaah</option>
      <option value="/etudes/trad-s17-bloc2/">↓ Bloc II · S17:23–39 — grand passage éthique · parents · proche et nécessiteux · vie protégée · orphelin et mesure · clôture sur le shirk</option>
      <option value="/etudes/trad-s17-bloc3/">↓ Bloc III · S17:40–70 — les filles attribuées à Allaah · le hijāb et les akinna · la moquerie envers la résurrection · le récit d'Iblīs · l'honneur des fils d'Ādam</option>
      <option value="/etudes/trad-s17-bloc4/">↓ Bloc IV · S17:71–93 — l'appel par l'imām · la sunna immuable · l'établissement de la ṣalāt · le ḥaqq et le bāṭil · la question sur le Rūḥ · les demandes de miracles</option>
      <option value="/etudes/trad-s17-bloc5/">↓ Bloc V · S17:94–111 — un rasūl humain · le rassemblement aveugle, muet, sourd · Mūsā et Firʿawn · le Qurʾān fractionné · la voix dans la ṣalāt · clôture sur le rejet du walad et du sharīk</option>
    </optgroup>
    <optgroup label="Sourate 18 · Al-Kahf — S18:1–110 (complète)">
      <option value="/etudes/trad-s18-bloc1/">↓ Bloc I · S18:1–26 — exorde et rejet du walad · l'ornement périssable de la terre · les Compagnons de la Caverne · signes autour du sommeil · clôture sur le ghayb</option>
      <option value="/etudes/trad-s18-bloc2/">↓ Bloc II · S18:27–59 — réciter sans détour · la parabole des deux jardins · la parabole de la vie d'ici-bas · le refus d'Iblīs</option>
      <option value="/etudes/trad-s18-bloc3/">↓ Bloc III · S18:60–82 — Mūsā et le serviteur aux deux mers · l'épreuve de la patience · le tawʾīl des trois actes</option>
      <option value="/etudes/trad-s18-bloc4/">↓ Bloc IV · S18:83–110 — Le récit de Dhū l-Qarnayn · le rempart contre Yaʾjūj et Maʾjūj · la Trompe et le rassemblement · clôture sur le rejet du shirk dans le culte</option>
    </optgroup>
    <optgroup label="Sourate 19 · Maryam — S19:1–98 (complète)">
      <option value="/etudes/trad-s19-bloc1/">↓ Bloc I · S19:1–33 — Les lettres séparées · l'invocation de Zakariyyā · la naissance de Yaḥyā · Maryam et la naissance d'ʿĪsā</option>
      <option value="/etudes/trad-s19-bloc2/">↓ Bloc II · S19:34–65 — Le rejet du walad · Ibrāhīm et son père · Mūsā, Hārūn, Ismāʿīl, Idrīs · La Janna d'ʿAdn</option>
      <option value="/etudes/trad-s19-bloc3/">↓ Bloc III · S19:66–98 — La résurrection niée et le wārid · les faux dieux disqualifiés · le rejet le plus sévère du walad · le wudd · clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 20 · Ṭā-Hā — S20:1–135 (complète)">
      <option value="/etudes/trad-s20-bloc1/">↓ Bloc I · S20:1–24 — Lettres séparées · istiwāʾ sur le ʿArsh · les Noms de la plus grande excellence · l'appel au buisson · les deux signes de Mūsā</option>
      <option value="/etudes/trad-s20-bloc2/">↓ Bloc II · S20:25–56 — La supplication de Mūsā · le rappel du bienfait initial · l'envoi vers Firʿawn · le dialogue sur le Rabb et les générations anciennes</option>
      <option value="/etudes/trad-s20-bloc3/">↓ Bloc III · S20:57–76 — Le rendez-vous fixé · le duel des magiciens · leur prosternation et leur foi · le critère ultime</option>
      <option value="/etudes/trad-s20-bloc4/">↓ Bloc IV · S20:77–98 — La traversée de la mer · le veau d'or · le dialogue avec Hārūn · as-Sāmirī</option>
      <option value="/etudes/trad-s20-bloc5/">↓ Bloc V · S20:99–114 — L'avertissement eschatologique · le Jour de la Résurrection · le Qurʾān en langue arabe</option>
      <option value="/etudes/trad-s20-bloc6/">↓ Bloc VI · S20:115–135 — Ādam et Iblīs · la faute et le retour accueilli · la ṣalāt · clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 21 · Al-Anbiyāʾ — S21:1–112 (complète)">
      <option value="/etudes/trad-s21-bloc1/">↓ Bloc I · S21:1–29 — Le Compte proche · le dhikr accusé · les rusul humains · le shirk réfuté</option>
      <option value="/etudes/trad-s21-bloc2/">↓ Bloc II · S21:30–50 — Ciel et terre séparés · nulle immortalité · les balances de l'exacte pesée</option>
      <option value="/etudes/trad-s21-bloc3/">↓ Bloc III · S21:51–75 — Ibrāhīm et les idoles · le feu sans nuisance · Lūṭ sauvé de la cité des khabāʾith</option>
      <option value="/etudes/trad-s21-bloc4/">↓ Bloc IV · S21:76–93 — Nūḥ · Dāwūd et Sulaymān · Ayyūb · Dhū n-Nūn · Zakariyyā · Maryam</option>
      <option value="/etudes/trad-s21-bloc5/">↓ Bloc V · S21:94–112 — Yaʾjūj et Maʾjūj · le combustible de Jahannam · le Zabūr · raḥma pour les mondes · clôture</option>
    </optgroup>
    <optgroup label="Sourate 22 · Al-Ḥajj — S22:1–78 (complète)">
      <option value="/etudes/trad-s22-bloc1/">↓ Bloc I · S22:1–24 — l'ébranlement de l'Heure · la dispute sans science · les étapes de la création · la prosternation universelle</option>
      <option value="/etudes/trad-s22-bloc2/">↓ Bloc II · S22:25–54 — le Bayt établi pour Ibrāhīm · l'appel au Ḥajj · les budn · la permission de combattre · le shayṭān et l'umniyyah des rusul</option>
      <option value="/etudes/trad-s22-bloc3/">↓ Bloc III · S22:55–78 — la royauté du Jour · la raḥma et la force assujetties · un mansak pour chaque umma · la parabole de la mouche · clôture sur la milla d'Ibrāhīm</option>
    </optgroup>
    <optgroup label="Sourate 23 · Al-Muʾminūn — S23:1–118 (complète)">
      <option value="/etudes/trad-s23-bloc1/">↓ Bloc I · S23:1–30 — Les muflihūn · l'humain en étapes · les sept ṭarāʾiq · le récit de Nūḥ</option>
      <option value="/etudes/trad-s23-bloc2/">↓ Bloc II · S23:31–50 — Une génération nouvelle · hayhāta · rusul envoyés tatrā · Mūsā-Hārūn · ibn Maryam</option>
      <option value="/etudes/trad-s23-bloc3/">↓ Bloc III · S23:51–77 — L'umma une · la division en zubur · wusʿahā · sāmiran tahjurūn · mublisūn</option>
      <option value="/etudes/trad-s23-bloc4/">↓ Bloc IV · S23:78–100 — L'ouïe, la vue, les afʾida · le déni de la résurrection · le refrain « à Allaah » · le rejet du walad · l'invocation du rasūl · le barzakh</option>
      <option value="/etudes/trad-s23-bloc5/">↓ Bloc V · S23:101–118 — Le Ṣūr · la pesée · le Feu · le groupe moqué · combien de temps ? · taʿālā llāhu l-Malik al-Ḥaqq</option>
    </optgroup>
    <optgroup label="Sourate 24 · An-Nūr — S24:1–64 (complète)">
      <option value="/etudes/trad-s24-bloc1/">↓ Bloc I · S24:1–10 — zinā · qadhf · liʿān · ḥudūd · at-Tawwāb</option>
      <option value="/etudes/trad-s24-bloc2/">↓ Bloc II · S24:11–20 — al-ifk · ʿuṣba · ẕann · buhtān · fāḥisha</option>
      <option value="/etudes/trad-s24-bloc3/">↓ Bloc III · S24:21–34 — khuṭuwāt ash-shayṭān · qadhf · ghaḑḑ al-baṣar · khimār · nikāḥ et mukātaba</option>
      <option value="/etudes/trad-s24-bloc4/">↓ Bloc IV · S24:35–46 — āyat an-Nūr · les deux paraboles · tasbīḥ universel · création de toute dābba</option>
      <option value="/etudes/trad-s24-bloc5/">↓ Bloc V · S24:47–64 — faux-semblants de la foi · istikhlāf conditionné · istiʾdhān dans les maisons · amr jāmiʿ · clôture</option>
    </optgroup>
    <optgroup label="Sourate 25 · Al-Furqān — S25:1–77 (complète)">
      <option value="/etudes/trad-s25-bloc1/">↓ Bloc I · S25:1–20 — Tabāraka · le Furqān · l'ifk · le rasūl qui mange et marche · le Jour du rassemblement</option>
      <option value="/etudes/trad-s25-bloc2/">↓ Bloc II · S25:21–44 — La demande de voir Allaah · le ẓālim et le khalīl · le Qurʾān récité avec mesure · Mūsā, Nūḥ, ʿĀd, Thamūd · l'ilāh du hawā</option>
      <option value="/etudes/trad-s25-bloc3/">↓ Bloc III · S25:45–59 — L'ombre étendue · la nuit-vêtement · les vents et l'eau purificatrice · les deux mers · al-Ḥayy · l'istiwāʾ</option>
      <option value="/etudes/trad-s25-bloc4/">↓ Bloc IV · S25:60–77 — Le refus de se prosterner · les ʿibād ar-Raḥmān · la ghurfa · le poids de l'invocation</option>
    </optgroup>
    <optgroup label="Sourate 26 · Ash-Shuʿarāʾ — S26:1–227 (complète)">
      <option value="/etudes/trad-s26-bloc1/">↓ Bloc I · S26:1–33 — Ṭā-Sīn-Mīm · le dhikr renouvelé · l'appel de Mūsā · le Rabb des ʿālamīn · les deux signes</option>
      <option value="/etudes/trad-s26-bloc2/">↓ Bloc II · S26:34–68 — L'assemblée des notables · le duel des signes · la conversion des saḥara · la mer fendue</option>
      <option value="/etudes/trad-s26-bloc3/">↓ Bloc III · S26:69–104 — Ibrāhīm face à son père et son peuple · sa supplication · la scène du Jour · la dispute dans le Feu</option>
      <option value="/etudes/trad-s26-bloc4/">↓ Bloc IV · S26:105–140 — Le récit de Nūḥ · le récit de Hūd et ʿĀd · le refrain répété</option>
      <option value="/etudes/trad-s26-bloc5/">↓ Bloc V · S26:141–159 — Ṣāliḥ et Thamūd · la chamelle, signe · le sacrifice mutilant · le refrain</option>
      <option value="/etudes/trad-s26-bloc6/">↓ Bloc VI · S26:160–191 — Lūṭ et l'acte contre nature · l'expulsion menacée · les gens du Fourré et Shuʿayb · la pleine mesure · la huitième occurrence du refrain</option>
      <option value="/etudes/trad-s26-bloc7/">↓ Bloc VII · S26:192–227 — la descente par ar-Rūḥ al-Amīn · langue arabe manifeste · les shayāṭīn écartés de l'écoute · avertir les proches · les poètes et les égarés</option>
    </optgroup>
    <optgroup label="Sourate 27 · An-Naml — S27:1–93 (complète)">
      <option value="/etudes/trad-s27-bloc1/">↓ Bloc I · S27:1–26 — Ṭā-Sīn · le feu de Mūsā · Dāwūd et Sulaymān · la fourmi et le hudhud</option>
      <option value="/etudes/trad-s27-bloc2/">↓ Bloc II · S27:27–44 — La lettre à Sabaʾ · l'assemblée consultée · le trône transporté · la reconnaissance finale</option>
      <option value="/etudes/trad-s27-bloc3/">↓ Bloc III · S27:45–58 — Ṣāliḥ et Thamūd · le complot nocturne · la manœuvre en miroir · Lūṭ et la fāḥisha</option>
      <option value="/etudes/trad-s27-bloc4/">↓ Bloc IV · S27:59–75 — La ḥamd et les cinq questions rhétoriques · le ghayb exclusif · légendes des anciens · consolation du nabī</option>
      <option value="/etudes/trad-s27-bloc5/">↓ Bloc V · S27:76–93 — Le Qurʾān et les Banū Isrāʾīl · la dābba · le jour du Ṣūr · ḥasana/sayyiʾa · clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 28 · Al-Qaṣaṣ — S28:1–88 (complète)">
      <option value="/etudes/trad-s28-bloc1/">↓ Bloc I · S28:1–21 — Exorde · la tyrannie de Firʿawn · l'enfance de Mūsā · sa maturité et le meurtre accidentel · la fuite</option>
      <option value="/etudes/trad-s28-bloc2/">↓ Bloc II · S28:22–43 — Madyan · les deux femmes · l'appel depuis l'arbre · les deux preuves · face à Firʿawn · le Kitāb donné à Mūsā</option>
      <option value="/etudes/trad-s28-bloc3/">↓ Bloc III · S28:44–50 — L'absence du nabī au récit de Mūsā · le défi du Kitāb meilleur guide · suivre son désir sans guidance</option>
      <option value="/etudes/trad-s28-bloc4/">↓ Bloc IV · S28:51–57 — La Parole enchaînée · ceux qui reconnaissent déjà le ḥaqq · « tu ne guides pas qui tu as aimé » · l'excuse de la terre</option>
      <option value="/etudes/trad-s28-bloc5/">↓ Bloc V · S28:58 — Les cités détruites par ingratitude</option>
      <option value="/etudes/trad-s28-bloc6/">↓ Bloc VI · S28:59–88 — Nul châtiment sans rasūl envoyé · le mutaʿ d'ici-bas · Qārūn englouti · clôture sur Son wajh</option>
    </optgroup>
    <optgroup label="Sourate 29 · Al-ʿAnkabūt — S29:1–69 (complète)">
      <option value="/etudes/trad-s29-bloc1/">↓ Bloc I · S29:1–13 — Exorde : l'épreuve de la foi (fitna) · le commandement envers les parents · le portrait des munāfiqūn</option>
      <option value="/etudes/trad-s29-bloc2/">↓ Bloc II · S29:14–27 — Nūḥ et le ṭūfān · l'appel d'Ibrāhīm contre les idoles · la création répétée · le sauvetage du feu</option>
      <option value="/etudes/trad-s29-bloc3/">↓ Bloc III · S29:28–43 — Lūṭ : la fāḥisha et la réponse unique · les envoyés chez Ibrāhīm et chez Lūṭ · Shuʿayb à Madyan · la parabole de l'araignée</option>
      <option value="/etudes/trad-s29-bloc4/">↓ Bloc IV · S29:44–69 — Ṣalāt et dhikr · dialogue avec les Ahl al-Kitāb · impatience du châtiment · le ḥaram sûr · clôture sur le jihâd</option>
    </optgroup>
    <optgroup label="Sourate 30 · Ar-Rūm — S30:1–60 (complète)">
      <option value="/etudes/trad-s30-bloc1/">↓ Bloc I · S30:1–19 — Les Rūm vaincus puis vainqueurs · création et parcours de la terre · la scène de l'Heure · le tasbīḥ aux quatre moments du jour</option>
      <option value="/etudes/trad-s30-bloc2/">↓ Bloc II · S30:20–39 — Six āyāt dans l'humain et le cosmos · fiṭra et dīn al-qayyim · alternance dommage/raḥma · le dû au proche, ribā et zakāt</option>
      <option value="/etudes/trad-s30-bloc3/">↓ Bloc III · S30:40–60 — Nul associé ne crée ni ne pourvoit · le fasād sur terre et mer · vents annonciateurs · les trois étapes de la force humaine · clôture sur la patience</option>
    </optgroup>
    <optgroup label="Sourate 31 · Luqmān — S31:1–34 (complète)">
      <option value="/etudes/trad-s31-bloc1/">↓ Bloc unique · S31:1–34 — Le Kitāb al-Ḥakīm · la ḥikma donnée à Luqmān · ses conseils à son fils · signes de la création · les cinq réalités connues d'Allaah seul</option>
    </optgroup>
    <optgroup label="Sourate 32 · As-Sajda — S32:1–30 (complète)">
      <option value="/etudes/trad-s32-bloc1/">↓ Bloc unique · S32:1–30 — La création en six jours · l'istiwāʾ sur le ʿArsh · l'humain d'argile et de rūḥ · le malak al-mawt · la prosternation des croyants</option>
    </optgroup>
    <optgroup label="Sourate 33 · Al-Aḥzāb — S33:1–73 (complète)">
      <option value="/etudes/trad-s33-bloc1/">↓ Bloc I · S33:1–20 — Adresse au nabī · le ẕihār et les fils adoptifs · ses épouses, leurs mères · le mīthāq des nabiyyūn · le siège et les munāfiqūn</option>
      <option value="/etudes/trad-s33-bloc2/">↓ Bloc II · S33:21–48 — Le rasūl, uswa ḥasana · le choix offert aux épouses du nabī · rijs et ṭahāra, ahl al-bayt · Zayd et le mariage voulu par Allaah · khātam an-nabiyyīn</option>
      <option value="/etudes/trad-s33-bloc3/">↓ Bloc III · S33:49–73 — Rupture avant consommation · les épouses licites du nabī · le ḥijāb et l'étiquette des maisons · jalābīb · les munāfiqūn de Madīna · l'Heure · Mūsā · al-Amāna — clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 34 · Sabaʾ — S34:1–54 (complète)">
      <option value="/etudes/trad-s34-bloc1/">↓ Bloc I · S34:1–27 — al-Ḥamd et le ghayb · Dāwūd et Sulaymān · Sabaʾ et le sayl al-ʿarim · nul associé</option>
      <option value="/etudes/trad-s34-bloc2/">↓ Bloc II · S34:28–54 — Mission universelle · le dialogue en Enfer · rizq mesuré · le jinn adoré · la saisie finale</option>
    </optgroup>
    <optgroup label="Sourate 35 · Fāṭir — S35:1–45 (complète)">
      <option value="/etudes/trad-s35-bloc1/">↓ Bloc I · S35:1–23 — Fāṭir des cieux · malāʾika ailés · nul fardeau d'autrui · dichotomies</option>
      <option value="/etudes/trad-s35-bloc2/">↓ Bloc II · S35:24–45 — al-ʿulamāʾ craignent · commerce qui ne périt pas · trois catégories d'héritiers · sunnat Allaah</option>
    </optgroup>
    <optgroup label="Sourate 36 · Yā-Sīn — S36:1–83 (complète)">
      <option value="/etudes/trad-s36-bloc1/">↓ Bloc I · S36:1–32 — Serment par le Qurʾān al-Ḥakīm · les dénégateurs scellés · la parabole de la cité et des trois envoyés · nul retour</option>
      <option value="/etudes/trad-s36-bloc2/">↓ Bloc II · S36:33–54 — Les signes de la terre, de la nuit et du jour, du soleil et de la lune · l'argument contre la dépense · le Cri unique et le rassemblement</option>
      <option value="/etudes/trad-s36-bloc3/">↓ Bloc III · S36:55–83 — Les gens du Jardin, aujourd'hui · la séparation des mujrimūn · le pacte avec les fils d'Ādam · Jahannam · la création renouvelée · kun fa-yakūn · clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 37 · Aṣ-Ṣāffāt — S37:1–182 (complète)">
      <option value="/etudes/trad-s37-bloc1/">↓ Bloc I · S37:1–34 — Serment par trois réalités non identifiées · l'ilāh unique · le ciel protégé · création d'argile · le dialogue des deux groupes</option>
      <option value="/etudes/trad-s37-bloc2/">↓ Bloc II · S37:35–74 — Il est venu avec le ḥaqq · les ʿibād Allaah al-mukhlaṣīn au Jardin · le dialogue des compagnons · l'arbre du zaqqūm en miroir</option>
      <option value="/etudes/trad-s37-bloc3/">↓ Bloc III · S37:75–113 — Nūḥ secouru de la détresse immense · Ibrāhīm, les idoles brisées · le songe du sacrifice · la bushrā d'Isḥāq</option>
      <option value="/etudes/trad-s37-bloc4/">↓ Bloc IV · S37:114–148 — Mūsā et Hārūn · Ilyās et Baʿl · Lūṭ, la vieille restée en arrière · Yūnus et le grand poisson</option>
      <option value="/etudes/trad-s37-bloc5/">↓ Bloc V · S37:149–182 — Filles attribuées à Allaah · nasab prétendu avec le jinn · subḥāna … ʿammā yaṣifūn · les rangs et le tasbīḥ · clôture</option>
    </optgroup>
    <optgroup label="Sourate 38 · Ṣād — S38:1–88 (complète)">
      <option value="/etudes/trad-s38-bloc1/">↓ Bloc I · S38:1–30 — Exorde et dissension des kāfirūn · catalogue des peuples démentis · Dāwūd : le miḥrāb, les deux disputants, khalīfa · clôture sur le Livre béni</option>
      <option value="/etudes/trad-s38-bloc2/">↓ Bloc II · S38:31–54 — Sulaymān : les chevaux, la disparition derrière le voile, le jasad sur le trône · le vent et les shayāṭīn assujettis · Ayyūb · Ibrāhīm, Isḥāq, Yaʿqūb, Ismāʿīl, al-Yasaʿ, Dhū l-Kifl · clôture sur la destination des muttaqīn</option>
      <option value="/etudes/trad-s38-bloc3/">↓ Bloc III · S38:55–88 — Destination des ṭāghīn · dispute des gens du Feu · al-Wāḥid al-Qahhār · création d'Ādam, refus d'Iblīs, délai et serment · clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 39 · Az-Zumar — S39:1–75 (complète)">
      <option value="/etudes/trad-s39-bloc1/">↓ Bloc I · S39:1–31 — exorde · dīn exclusif · origine commune · qānit nocturne · Ṭāghūt évité · Qurʾān arabe</option>
      <option value="/etudes/trad-s39-bloc2/">↓ Bloc II · S39:32–52 — mensonge sur Allaah · muhsinūn · tawakkul · reprise des âmes · shafāʿa à Allaah seul · rançon impossible</option>
      <option value="/etudes/trad-s39-bloc3/">↓ Bloc III · S39:53–75 — ne pas désespérer de la raḥma · trois regrets · qabḑa et Yamīn · le Ṣūr · zumar · clôture al-ḥamd</option>
    </optgroup>
    <optgroup label="Sourate 40 · Ghāfir (Al-Muʾmin) — S40:1–85 (complète)">
      <option value="/etudes/trad-s40-bloc1/">↓ Bloc I · S40:1–35 — Exorde · porteurs du ʿArsh · réprobation d'Allaah · Mūsā et Firʿawn · le croyant de la famille de Firʿawn</option>
      <option value="/etudes/trad-s40-bloc2/">↓ Bloc II · S40:36–60 — La tour de Firʿawn · plaidoyer du croyant · dispute dans le Feu · « Invoquez-Moi »</option>
      <option value="/etudes/trad-s40-bloc3/">↓ Bloc III · S40:61–85 — Signes cosmiques · étapes de la création · al-Ḥayy · chaînes dans le Feu · clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 41 · Fuṣṣilat (Ḥā-Mīm as-Sajda) — S41:1–54 (complète)">
      <option value="/etudes/trad-s41-bloc1/">↓ Bloc I · S41:1–32 — Exorde · la création en jours · ʿĀd et Thamūd · témoignage des julūd · les qarīn · la constance récompensée</option>
      <option value="/etudes/trad-s41-bloc2/">↓ Bloc II · S41:33–54 — Repousser par le meilleur · prosternation réservée à Allaah · le Dhikr rejeté · le savoir de l'Heure · l'humain devant le bien et le mal</option>
    </optgroup>
    <optgroup label="Sourate 42 · Ash-Shūrā — S42:1–53 (complète)">
      <option value="/etudes/trad-s42-bloc1/">↓ Bloc I · S42:1–26 — Tanẕīh absolu (laysa ka-mithlihi shayʾun) · dīn commun aux rusul · al-Laṭīf · al-mawadda fī l-qurbā</option>
      <option value="/etudes/trad-s42-bloc2/">↓ Bloc II · S42:27–53 — Ash-Shūrā, le nom de la sourate · riposte proportionnée · don des enfants · trois modes de la parole d'Allaah</option>
    </optgroup>
    <optgroup label="Sourate 43 · Az-Zukhruf — S43:1–89 (complète)">
      <option value="/etudes/trad-s43-bloc1/">↓ Bloc I · S43:1–35 — Exorde · le Kitāb manifeste · création acceptée mais associée · filles attribuées à Allaah · Ibrāhīm · richesse d'ici-bas</option>
      <option value="/etudes/trad-s43-bloc2/">↓ Bloc II · S43:36–65 — Le shayṭān qarīn · Mūsā et Firʿawn · ibn Maryam cité en parabole</option>
      <option value="/etudes/trad-s43-bloc3/">↓ Bloc III · S43:66–89 — Jardin et Jahannam en miroir · Mālik · crux tanẕīh S43:84 · clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 44 · Ad-Dukhān — S44:1–59 (complète)">
      <option value="/etudes/trad-s44-bloc1/">↓ Bloc I · S44:1–33 — Exorde · la nuit porteuse de baraka · le signe de la fumée · Mūsā face à Firʿawn · Banū Isrāʾīl sauvés</option>
      <option value="/etudes/trad-s44-bloc2/">↓ Bloc II · S44:34–59 — Déni de la résurrection · le peuple de Tubbaʿ · création non par jeu · l'arbre du zaqqūm · les muttaqīn et les ḥūr · clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 45 · Al-Jāthiya — S45:1–37 (complète)">
      <option value="/etudes/trad-s45-bloc1/">↓ Bloc I · S45:1–37 — Exorde · āyāt cosmiques · le menteur invétéré · ilāhahu hawāhu · jāthiya · clôture al-kibriyāʾ</option>
    </optgroup>
    <optgroup label="Sourate 46 · Al-Aḥqāf — S46:1–35 (complète)">
      <option value="/etudes/trad-s46-bloc1/">↓ Bloc I · S46:1–35 — Exorde · kitāb de Mūsā imām et raḥma · le verset des parents · akhā ʿĀd · les jinn auditeurs · ulū l-ʿazm</option>
    </optgroup>
    <optgroup label="Sourate 47 · Muḥammad — S47:1–38 (complète)">
      <option value="/etudes/trad-s47-bloc1/">↓ Bloc unique · S47:1–38 — Deux œuvres opposées · ḑarb ar-riqāb · mawlā · sūra muḥkama · munāfiqūn · al-Ghaniyy/al-fuqarāʾ</option>
    </optgroup>
    <optgroup label="Sourate 48 · Al-Fatḥ — S48:1–29 (complète)">
      <option value="/etudes/trad-s48-bloc1/">↓ Bloc unique · S48:1–29 — al-fatḥ mubīn · sakīna · Yad Allaah fawqa aydīhim · bayʿa sous l'arbre · Muḥammad rasūlu llāh</option>
    </optgroup>
    <optgroup label="Sourate 49 · Al-Ḥujurāt — S49:1–18 (complète)">
      <option value="/etudes/trad-s49-bloc1/">↓ Bloc unique · S49:1–18 — bayna yaday Allaah wa rasūlihi · fāsiq/tabayyanū · akramakum ʿinda llāhi atqākum · aslamnā ≠ āmannā · ightiyāb</option>
    </optgroup>
    <optgroup label="Sourate 50 · Qāf — S50:1–45 (complète)">
      <option value="/etudes/trad-s50-bloc1/">↓ Bloc I · S50:1–23 — Qāf · Qur'ān majīd · aṣḥāb ar-Rass/al-Ayka/Tubbaʿ · aqrabu min ḥabli l-warīd · al-mutalaqqiyān</option>
      <option value="/etudes/trad-s50-bloc2/">↓ Bloc II · S50:24–45 — Jahannam/Jardin rapprochés · le qarīn qui se défend · six jours sans fatigue · tasbīḥ</option>
    </optgroup>
    <optgroup label="Sourate 51 · Adh-Dhāriyāt — S51:1–60 (complète)">
      <option value="/etudes/trad-s51-bloc1/">↓ Bloc I · S51:1–30 — adh-Dhāriyāt · serments · kharrāṣūn · sāʾil wa-l-maḥrūm · hôtes d'Ibrāhīm</option>
      <option value="/etudes/trad-s51-bloc2/">↓ Bloc II · S51:31–60 — mission à Lūṭ · Mūsā/Firʿawn · ʿĀd · Thamūd · Nūḥ · finalité de la création</option>
    </optgroup>
    <optgroup label="Sourate 52 · Aṭ-Ṭūr — S52:1–49 (complète)">
      <option value="/etudes/trad-s52-bloc1/">↓ Bloc I · S52:1–28 — serments cosmiques · le châtiment inévitable · dénégateurs et muttaqīn · la descendance rejointe</option>
      <option value="/etudes/trad-s52-bloc2/">↓ Bloc II · S52:29–49 — défense du nabī · série des « am » · tawḥīd · endurance et tasbīḥ</option>
    </optgroup>
    <optgroup label="Sourate 53 · An-Najm — S53:1–62 (complète)">
      <option value="/etudes/trad-s53-bloc1/">↓ Bloc I · S53:1–30 — Vision rapprochée · al-Lāt, al-ʿUzzā, Manāt · intercession subordonnée</option>
      <option value="/etudes/trad-s53-bloc2/">↓ Bloc II · S53:31–62 — Rétribution selon l'effort · ʿĀd, Thamūd, le peuple de Nūḥ · al-Āzifa · prosternation finale</option>
    </optgroup>
    <optgroup label="Sourate 54 · Al-Qamar — S54:1–55 (complète)">
      <option value="/etudes/trad-s54-bloc1/">↓ Bloc I · S54:1–32 — l'Heure et la lune fendue · le Déluge de Nūḥ · ʿĀd · Thamūd et la chamelle</option>
      <option value="/etudes/trad-s54-bloc2/">↓ Bloc II · S54:33–55 — peuple de Lūṭ · Āl Firʿawn · toute chose créée selon une mesure · clôture sur les muttaqīn</option>
    </optgroup>
    <optgroup label="Sourate 55 · Ar-Raḥmān — S55:1–78 (complète)">
      <option value="/etudes/trad-s55-bloc1/">↓ Bloc I · S55:1–30 — al-mīzān · le double refrain āyāt · wajh rabbika (S55:27) · le barzakh des deux mers</option>
      <option value="/etudes/trad-s55-bloc2/">↓ Bloc II · S55:31–45 — ath-thaqalān identifiés · sulṭān · shuwāẕ et nuḥās · le ciel fendu · Jahannam</option>
      <option value="/etudes/trad-s55-bloc3/">↓ Bloc III · S55:46–78 — maqāma rabbihi · deux jardins en miroir · ḥūr maqṣūrāt · rafraf et ʿabqariyy · clôture tabāraka</option>
    </optgroup>
    <optgroup label="Sourate 56 · Al-Wāqiʿa — S56:1–96 (complète)">
      <option value="/etudes/trad-s56-bloc1/">↓ Bloc I · S56:1–26 — al-wāqiʿa · trois catégories · as-sābiqūn · al-muqarrabūn · jannāt an-naʿīm</option>
      <option value="/etudes/trad-s56-bloc2/">↓ Bloc II · S56:27–56 — aṣḥāb al-yamīn · aṣḥāb ash-shimāl · zaqqūm · shurb al-hīm</option>
      <option value="/etudes/trad-s56-bloc3/">↓ Bloc III · S56:57–96 — tumnūn · nashʾa al-ūlā · mawāqiʿ an-nujūm · kitāb maknūn · sakarāt al-mawt · clôture des trois catégories</option>
    </optgroup>
    <optgroup label="Sourate 57 · Al-Ḥadīd — S57:1–29 (complète)">
      <option value="/etudes/trad-s57-bloc1/">↓ Bloc unique · S57:1–29 — al-Awwal/al-Ākhir/aẕ-Ẕāhir/al-Bāṭin · istiwāʾ sur le ʿArsh (7ᵉ et dernière occurrence) · al-ḥadīd · Yad Allaah</option>
    </optgroup>
    <optgroup label="Sourate 58 · Al-Mujādila — S58:1–22 (complète)">
      <option value="/etudes/trad-s58-bloc1/">↓ Bloc unique · S58:1–22 — la femme qui dispute · le ẕihār détaillé · najwā et bayna yaday najwākum · huwa rābiʿuhum/sādisuhum · ḥizb Allaah/ḥizb ash-shayṭān</option>
    </optgroup>
    <optgroup label="Sourate 59 · Al-Ḥashr — S59:1–24 (complète)">
      <option value="/etudes/trad-s59-bloc1/">↓ Bloc I · S59:1–24 — al-ḥashr · fayʾ, dūlatan et l'ordre du rasūl · munāfiqūn et ahl al-kitāb · les Noms d'Allaah (S59:22–24)</option>
    </optgroup>
    <optgroup label="Sourate 60 · Al-Mumtaḥana — S60:1–13 (complète)">
      <option value="/etudes/trad-s60-bloc1/">↓ Bloc unique · S60:1–13 — al-mumtaḥana (hapax) · lā tattakhidhū ʿaduwwī wa-ʿaduwwakum awliyāʾ · le modèle d'Ibrāhīm, exception textuelle · portée circonscrite de l'interdit (S60:8–9) · l'épreuve des croyantes migrantes · la bayʿa des femmes</option>
    </optgroup>
    <optgroup label="Sourate 61 · Aṣ-Ṣaff — S61:1–14 (complète)">
      <option value="/etudes/trad-s61-bloc1/">↓ Bloc unique · S61:1–14 — rangs serrés · bunyān marṣūṣ · annonce d'Aḥmad · ḥawāriyyūn ʿĪsā</option>
    </optgroup>
    <optgroup label="Sourate 62 · Al-Jumuʿa — S62:1–11 (complète)">
      <option value="/etudes/trad-s62-bloc1/">↓ Bloc unique · S62:1–11 — al-ummiyyīn · mathal al-ḥimār · yawm al-jumuʿa · hādū et le souhait de mort</option>
    </optgroup>
    <optgroup label="Sourate 63 · Al-Munāfiqūn — S63:1–11 (complète)">
      <option value="/etudes/trad-s63-bloc1/">↓ Bloc unique · S63:1–11 — nifāq · aymān comme junna · ṭabʿ des cœurs · al-ʿizza</option>
    </optgroup>
    <optgroup label="Sourate 64 · At-Taghābun — S64:1–18 (complète)">
      <option value="/etudes/trad-s64-bloc1/">↓ Bloc unique · S64:1–18 — tasbīḥ · création kāfir/muʾmin · yawm at-taghābun · qarḑ ḥasan</option>
    </optgroup>
    <optgroup label="Sourate 65 · Aṭ-Ṭalāq — S65:1–12 (complète)">
      <option value="/etudes/trad-s65-bloc1/">↓ Bloc I · S65:1–12 — Ṭalāq et ʿidda · ḥudūd Allaah · tawakkul et taqwā · sept cieux</option>
    </optgroup>
    <optgroup label="Sourate 66 · At-Taḥrīm — S66:1–12 (complète)">
      <option value="/etudes/trad-s66-bloc1/">↓ Bloc unique · S66:1–12 — serment délié · secret confié · tawba naṣūḥ · modèles des épouses</option>
    </optgroup>
    <optgroup label="Sourate 67 · Al-Mulk — S67:1–30 (complète)">
      <option value="/etudes/trad-s67-bloc1/">↓ Bloc I · S67:1–30 — royauté · tanẕīh du ciel · Yad Allaah · mulk</option>
    </optgroup>
    <optgroup label="Sourate 68 · Al-Qalam — S68:1–52 (complète)">
      <option value="/etudes/trad-s68-bloc1/">↓ Bloc I · S68:1–33 — le calame · défense du nabī · parabole du jardin</option>
      <option value="/etudes/trad-s68-bloc2/">↓ Bloc II · S68:34–52 — muttaqīn et mujrimīn · le défi des serments · le jour du shin dévoilé · clôture sur Yūnus et le dhikr</option>
    </optgroup>
    <optgroup label="Sourate 69 · Al-Ḥāqqa — S69:1–52 (complète)">
      <option value="/etudes/trad-s69-bloc1/">↓ Bloc I · S69:1–37 — al-Ḥāqqa · Thamūd et ʿĀd · déluge de Nūḥ · trompette unique · livre en main droite/gauche · le damné saisi</option>
      <option value="/etudes/trad-s69-bloc2/">↓ Bloc II · S69:38–52 — serment par le visible et l'invisible · parole d'un rasūl noble · l'aorte tranchée · tadhkira pour les muttaqīn · ḥaqqu l-yaqīn</option>
    </optgroup>
    <optgroup label="Sourate 70 · Al-Maʿārij — S70:1–44 (complète)">
      <option value="/etudes/trad-s70-bloc1/">↓ Bloc I · S70:1–18 — dhī l-Maʿārij · ascension des malāʾika et du Rūḥ · cinquante mille années · Laẕā · le criminel prêt à tout racheter</option>
      <option value="/etudes/trad-s70-bloc2/">↓ Bloc II · S70:19–44 — halūʿ, jazūʿ, manūʿ · le portrait des muṣallīn · ḥaqqun maʿlūm · Rabb des mashāriq et des maghārib · clôture de la sourate</option>
    </optgroup>
    <optgroup label="Sourate 71 · Nūḥ — S71:1–28 (complète)">
      <option value="/etudes/trad-s71-bloc1/">↓ Bloc I · S71:1–28 — mission de Nūḥ · plainte nocturne et diurne · istighfār et pluie abondante · sept cieux superposés · Wadd, Suwāʿ, Yaghūth, Yaʿūq, Nasr · prière finale</option>
    </optgroup>
    <optgroup label="Sourate 72 · Al-Jinn — S72:1–28 (complète)">
      <option value="/etudes/trad-s72-bloc1/">↓ Bloc I · S72:1–28 — mission des jinn auditeurs · tawḥīd et refus du shirk · chemins divergents · l'eau abondante comme épreuve · masājid exclusifs à Allaah · le serviteur d'Allaah entouré · gardiens de la révélation</option>
    </optgroup>
    <optgroup label="Sourate 73 · Al-Muzzammil — S73:1–20 (complète)">
      <option value="/etudes/trad-s73-bloc1/">↓ Bloc I · S73:1–20 — veille nocturne graduée · parole lourde · rasūl témoin comme envoyé à Firʿawn · Jour qui blanchit les enfants · allègement final et mesure du temps</option>
    </optgroup>
    <optgroup label="Sourate 74 · Al-Muddaththir — S74:1–56 (complète)">
      <option value="/etudes/trad-s74-bloc1/">↓ Bloc I · S74:1–31 — adresse initiale et ordres gradués · le rujz à fuir · l'homme obstiné et Saqar · les dix-neuf, épreuve et certitude</option>
      <option value="/etudes/trad-s74-bloc2/">↓ Bloc II · S74:32–56 — serment lune/nuit/aube · compagnons de la droite · dialogue des criminels dans Saqar · ânes effarouchés et qaswara · clôture ahl at-taqwā/al-maghfira</option>
    </optgroup>
    <optgroup label="Sourate 75 · Al-Qiyāma — S75:1–40 (complète)">
      <option value="/etudes/trad-s75-bloc1/">↓ Bloc unique · S75:1–40 — Résurrection · nafs lawwāma · révélation gardée · regard vers le Rabb · étapes de la création</option>
    </optgroup>
    <optgroup label="Sourate 76 · Al-Insān (Ad-Dahr) — S76:1–31 (complète)">
      <option value="/etudes/trad-s76-bloc1/">↓ Bloc unique · S76:1–31 — nuṭfa amshāj · al-abrār · ṣabr · wa mā tashāʾūna illā an yashāʾa llāh</option>
    </optgroup>
    <optgroup label="Sourate 77 · Al-Mursalāt — S77:1–50 (complète)">
      <option value="/etudes/trad-s77-bloc1/">↓ Bloc I · S77:1–28 — cinq serments non identifiés · ʿurfā · yawm al-faṣl · refrain wayl · qadar concret (gestation) · kifātan</option>
      <option value="/etudes/trad-s77-bloc2/">↓ Bloc II · S77:29–50 — ombre à trois branches · jimālatun ṣufr · ẕilāl des muttaqīn · rukūʿ refusé · clôture ḥadīth</option>
    </optgroup>
    <optgroup label="Sourate 78 · An-Nabaʾ — S78:1–40 (complète)">
      <option value="/etudes/trad-s78-bloc1/">↓ Bloc I · S78:1–40 — la grande Nouvelle · terre en support, montagnes en pieux · Jour du faṣl · Jahannam en guet · triomphe des muttaqīn</option>
    </optgroup>
    <optgroup label="Sourate 79 · An-Nāziʿāt — S79:1–46 (complète)">
      <option value="/etudes/trad-s79-bloc1/">↓ Bloc I · S79:1–26 — cinq serments sans sujet nommé · ar-rājifah/ar-rādifah · al-ḥāfirah · as-sāhirah · le récit de Mūsā et Firʿawn</option>
      <option value="/etudes/trad-s79-bloc2/">↓ Bloc II · S79:27–46 — signes de la création · aṭ-ṭāmmat al-kubrā · khāfa maqāma rabbihi · ayyāna mursāhā · clôture sur ḑuḥā</option>
    </optgroup>
    <optgroup label="Sourate 80 · ʿAbasa — S80:1–42 (complète)">
      <option value="/etudes/trad-s80-bloc1/">↓ Bloc I · S80:1–23 — ʿabasa/tawallā · tadhkira · ṣuḥuf · nuṭfa/qaddarahu/ansharahu</option>
      <option value="/etudes/trad-s80-bloc2/">↓ Bloc II · S80:24–42 — ṭaʿām · aṣ-ṣākhkha · fuite des proches · visages musfira/ghabarah</option>
    </optgroup>
    <optgroup label="Sourate 81 · At-Takwīr — S81:1–29 (complète)">
      <option value="/etudes/trad-s81-bloc1/">↓ Bloc unique · S81:1–29 — kuwwirat · al-khunnas al-jawāri l-kunnas · rasūl karīm ʿinda dhī l-ʿarsh · crux wa mā tashāʾūna</option>
    </optgroup>
    <optgroup label="Sourate 82 · Al-Infiṭār — S82:1–19 (complète)">
      <option value="/etudes/trad-s82-bloc1/">↓ Bloc I · S82:1–19 — ciel fendu · mers jaillies · âme instruite · création en juste proportion · gardiens nobles · Jour du dīn</option>
    </optgroup>
    <optgroup label="Sourate 83 · Al-Muṭaffifīn — S83:1–36 (complète)">
      <option value="/etudes/trad-s83-bloc1/">↓ Bloc unique · S83:1–36 — fraude sur la mesure · Sijjīn/ʿIlliyyūn · tenus à l'écart de leur Rabb · raḥīq scellé</option>
    </optgroup>
    <optgroup label="Sourate 84 · Al-Inshiqāq — S84:1–25 (complète)">
      <option value="/etudes/trad-s84-bloc1/">↓ Bloc unique · S84:1–25 — inshiqāq · kadḥ ilā r-rabb · kitāb bi-yamīnihi / warāʾa ẕahrihi · ṭabaqan ʿan ṭabaq</option>
    </optgroup>
    <optgroup label="Sourate 85 · Al-Burūj — S85:1–22 (complète)">
      <option value="/etudes/trad-s85-bloc1/">↓ Bloc unique · S85:1–22 — burūj · aṣḥāb al-ukhdūd · al-ʿAzīz al-Ḥamīd · baṭsh · al-Ghafūr al-Wadūd · dhū l-ʿArsh al-Majīd · lawḥ maḥfūẕ</option>
    </optgroup>
    <optgroup label="Sourate 86 · Aṭ-Ṭāriq — S86:1–17 (complète)">
      <option value="/etudes/trad-s86-bloc1/">↓ Bloc unique · S86:1–17 — ṭāriq · najm thāqib · nafs/ḥāfiẕ · māʾ dāfiq · ṣulb/tarāʾib · rajʿ (écho intra-sourate) · qawl faṣl · kayd</option>
    </optgroup>
    <optgroup label="Sourate 87 · Al-Aʿlā — S87:1–19 (complète)">
      <option value="/etudes/trad-s87-bloc1/">↓ Bloc unique · S87:1–19 — al-Aʿlā · khalaqa/sawwā/qaddara/hadā · récitation sans oubli · facilité · purification/ṣalāt · ici-bas et l'Ākhira · feuillets d'Ibrāhīm et Mūsā</option>
    </optgroup>
    <optgroup label="Sourate 88 · Al-Ghāshiya — S88:1–26 (complète)">
      <option value="/etudes/trad-s88-bloc1/">↓ Bloc I · S88:1–26 — l'Enveloppante · deux destinées de visages · le Jardin · signes d'observation · rappel sans contrainte</option>
    </optgroup>
    <optgroup label="Sourate 89 · Al-Fajr — S89:1–30 (complète)">
      <option value="/etudes/trad-s89-bloc1/">↓ Bloc unique · S89:1–30 — fajr · qasam (shafʿ/watr) · ʿĀd/Iram/Thamūd/Firʿawn · mirṣād · jāʾa rabbuka (crux majeur) · nafs muṭmaʾinna</option>
    </optgroup>
    <optgroup label="Sourate 90 · Al-Balad — S90:1–20 (complète)">
      <option value="/etudes/trad-s90-bloc1/">↓ Bloc unique · S90:1–20 — serment par la cité · insān créé dans le kabad · al-ʿaqaba · fakku raqaba · aṣḥāb al-maymana/al-mashʾama</option>
    </optgroup>
    <optgroup label="Sourate 91 · Ash-Shams — S91:1–15 (complète)">
      <option value="/etudes/trad-s91-bloc1/">↓ Bloc unique · S91:1–15 — serment sextuple · nafs, fujūr et taqwā · falāḥ / khaybah · Thamūd et la chamelle d'Allaah</option>
    </optgroup>
    <optgroup label="Sourate 92 · Al-Layl — S92:1–21 (complète)">
      <option value="/etudes/trad-s92-bloc1/">↓ Bloc unique · S92:1–21 — serment triple · efforts divergents · donner/se prémunir, tenir pour vrai · thésauriser, se juger dispensé · le Rabb al-Aʿlā</option>
    </optgroup>
    <optgroup label="Sourate 93 · Aḑ-Ḑuḥā — S93:1–11 (complète)">
      <option value="/etudes/trad-s93-bloc1/">↓ Bloc unique · S93:1–11 — clarté montante du jour · consolation du nabī · orphelin, égaré, démuni · trois exhortations en miroir</option>
    </optgroup>
    <optgroup label="Sourate 94 · Ash-Sharḥ — S94:1–8 (complète)">
      <option value="/etudes/trad-s94-bloc1/">↓ Bloc unique · S94:1–8 — sharḥ ṣadr · wizr · anqaḑa ẕahr · maʿa l-ʿusri yusrā · fa-rghab</option>
    </optgroup>
    <optgroup label="Sourate 95 · At-Tīn — S95:1–8 (complète)">
      <option value="/etudes/trad-s95-bloc1/">↓ Bloc unique · S95:1–8 — serment par le figuier, l'olivier, le Ṭūr Sīnīn, cette cité sûre · aḥsani taqwīm · asfala sāfilīn · ghayru mamnūn · dīn · aḥkamu l-ḥākimīn</option>
    </optgroup>
    <optgroup label="Sourate 96 · Al-ʿAlaq — S96:1–19 (complète)">
      <option value="/etudes/trad-s96-bloc1/">↓ Bloc unique · S96:1–19 — iqraʾ · al-Akram · le calame · la saisie par le toupet · les zabāniya</option>
    </optgroup>
    <optgroup label="Sourate 97 · Al-Qadr — S97:1–5 (complète)">
      <option value="/etudes/trad-s97-bloc1/">↓ Bloc unique · S97:1–5 — laylat al-qadr · mesure et valeur · descente des malāʾika et d'ar-Rūḥ · paix jusqu'à l'aube</option>
    </optgroup>
    <optgroup label="Sourate 98 · Al-Bayyina — S98:1–8 (complète)">
      <option value="/etudes/trad-s98-bloc1/">↓ Bloc I · S98:1–8 — al-bayyina · ahl al-kitāb et mushrikīn · ḥunafāʾ, ṣalāt, zakāt · khayr/shar al-bariyyah</option>
    </optgroup>
    <optgroup label="Sourate 99 · Az-Zalzala — S99:1–8 (complète)">
      <option value="/etudes/trad-s99-bloc1/">↓ Bloc unique · S99:1–8 — zalzala · ébranlement de la terre · athqāl mis au jour · awḥā à la terre · mithqāl dharra</option>
    </optgroup>
    <optgroup label="Sourate 100 · Al-ʿĀdiyāt — S100:1–11 (complète)">
      <option value="/etudes/trad-s100-bloc1/">↓ Bloc unique · S100:1–11 — serment quintuple · coursières et razzia · kanūd · exhumé des tombes · Rabb Khabīr</option>
    </optgroup>
    <optgroup label="Sourate 101 · Al-Qāriʿa — S101:1–11 (complète)">
      <option value="/etudes/trad-s101-bloc1/">↓ Bloc unique · S101:1–11 — al-Qāriʿa · farāsh mabthūth · mawāzīn · umm hāwiya · nār ḥāmiya</option>
    </optgroup>
    <optgroup label="Sourate 102 · At-Takāthur — S102:1–8 (complète)">
      <option value="/etudes/trad-s102-bloc1/">↓ Bloc unique · S102:1–8 — at-takāthur · ʿilm al-yaqīn · ʿayn al-yaqīn · al-Jaḥīm · an-naʿīm</option>
    </optgroup>
    <optgroup label="Sourate 103 · Al-ʿAṣr — S103:1–3 (complète)">
      <option value="/etudes/trad-s103-bloc1/">↓ Bloc unique · S103:1–3 — al-ʿaṣr · khusr · tawāṣaw bi-l-ḥaqq · tawāṣaw bi-ṣ-ṣabr</option>
    </optgroup>
    <optgroup label="Sourate 104 · Al-Humaza — S104:1–9 (complète)">
      <option value="/etudes/trad-s104-bloc1/">↓ Bloc unique · S104:1–9 — humazatin lumazatin · al-Ḥuṭama · nāru llāh al-mūqadah · muʾṣada · ʿamad mumaddadah</option>
    </optgroup>
    <optgroup label="Sourate 105 · Al-Fīl — S105:1–5 (complète)">
      <option value="/etudes/trad-s105-bloc1/">↓ Bloc unique · S105:1–5 — aṣḥāb al-fīl · kayd/taḑlīl · ṭayran abābīl · ḥijāratin min sijjīl · ʿaṣf maʾkūl</option>
    </optgroup>
    <optgroup label="Sourate 106 · Quraysh — S106:1–4 (complète)">
      <option value="/etudes/trad-s106-bloc1/">↓ Bloc unique · S106:1–4 — īlāf · riḥlat ash-shitāʾ wa-ṣ-ṣayf · Rabb hādhā l-bayt · jūʿ/khawf</option>
    </optgroup>
    <optgroup label="Sourate 107 · Al-Māʿūn — S107:1–7 (complète)">
      <option value="/etudes/trad-s107-bloc1/">↓ Bloc unique · S107:1–7 — a-raʾayta · yaduʿʿu l-yatīm · ṭaʿām al-miskīn · al-muṣallīn sāhūn · yurāʾūn · al-māʿūn</option>
    </optgroup>
    <optgroup label="Sourate 108 · Al-Kawthar — S108:1–3 (complète)">
      <option value="/etudes/trad-s108-bloc1/">↓ Bloc unique · S108:1–3 — al-Kawthar · fa-ṣalli li-rabbika wa-nḥar · shāniʾaka l-abtar</option>
    </optgroup>
    <optgroup label="Sourate 109 · Al-Kāfirūn — S109:1–6 (complète)">
      <option value="/etudes/trad-s109-bloc1/">↓ Bloc unique · S109:1–6 — al-kāfirūn · lā aʿbudu mā taʿbudūn · lakum dīnukum wa-liya dīn</option>
    </optgroup>
    <optgroup label="Sourate 110 · An-Naṣr — S110:1–3 (complète)">
      <option value="/etudes/trad-s110-bloc1/">↓ Bloc unique · S110:1–3 — naṣr · al-fatḥ · dīn afwājan · tasbīḥ/istighfār · at-Tawwāb</option>
    </optgroup>
    <optgroup label="Sourate 111 · Al-Masad — S111:1–5 (complète)">
      <option value="/etudes/trad-s111-bloc1/">↓ Bloc unique · S111:1–5 — tabba (perte totale) · abū lahab · ḥammālat al-ḥaṭab · masad</option>
    </optgroup>
    <optgroup label="Sourate 112 · Al-Ikhlāṣ — S112:1–4 (complète)">
      <option value="/etudes/trad-s112-bloc1/">↓ Bloc unique · S112:1–4 — aḥad · aṣ-ṣamad · lam yalid wa-lam yūlad · kufuwan</option>
    </optgroup>
    <optgroup label="Sourate 113 · Al-Falaq — S113:1–5 (complète)">
      <option value="/etudes/trad-s113-bloc1/">↓ Bloc I · S113:1–5 — Refuge · al-Falaq · ghāsiq · naffāthāt · ḥāsid</option>
    </optgroup>
    <optgroup label="Sourate 114 · An-Nās — S114:1–6 (complète)">
      <option value="/etudes/trad-s114-bloc1/">↓ Bloc unique · S114:1–6 — Refuge · Rabb/Malik/Ilāh des gens · al-waswās al-khannās · ṣudūr · min al-jinnati wa-n-nās</option>
    </optgroup>
  </select>

  <div class="trad-nav__row">
    <a class="trad-nav__btn" href="#" onclick="tradGo(event)">Ouvrir →</a>
  </div>
</div>

<div class="trad-nav trad-mode-panel" id="panel-lire">
  <span class="trad-nav__label">▸ Lire, parcourir ou emporter le Kitāb</span>
  <div class="kitab-cards">
    <a class="kitab-card" href="/kitab/#ebook"><span class="kitab-card__titre">▸ Ebook</span><span class="kitab-card__desc">Présentation du Kitāb, lecture en ligne, EPUB à télécharger</span></a>
    <a class="kitab-card" href="/kitab/#blocs"><span class="kitab-card__titre">▸ Blocs en continu</span><span class="kitab-card__desc">Les blocs d'une sourate enchaînés, avec notes lexicales</span></a>
    <a class="kitab-card" href="/telechargements/"><span class="kitab-card__titre">▸ PDF téléchargeables</span><span class="kitab-card__desc">Par sourate (texte seul ou étude) et bloc par bloc</span></a>
  </div>
</div>

<div class="trad-nav trad-mode-panel" id="panel-sourate">
  <span class="trad-nav__label">▸ Choisir une sourate — lecture continue, sans découpage</span>
  <select class="trad-nav__select" id="sourate-select" onchange="sourateSetVal(this.value)">
    <option value="" disabled selected>― Choisir une sourate ―</option>
    <option value="/sourate/1/">↓ Sourate 1 · Al-Ṭalab — S1:1–7 (complète)</option>
    <option value="/sourate/2/">↓ Sourate 2 · Al-Ijāba — S2:1–286 (complète)</option>
    <option value="/sourate/3/">↓ Sourate 3 · Al-Tamḥīṣ, al-Tabyīn wa-l-Iʿtiṣām — Le tri par l'épreuve, la clarification et l'attachement ferme — S3:1–200 (complète)</option>
    <option value="/sourate/4/">↓ Sourate 4 · Al-ʿAdl wa-l-Qisṭ — La justice et l'équité — S4:1–176 (complète)</option>
    <option value="/sourate/5/">↓ Sourate 5 · Al-Māʾida — La Table — S5:1–120 (complète)</option>
    <option value="/sourate/6/">↓ Sourate 6 · Al-Anʿām — S6:1–165 (complète)</option>
    <option value="/sourate/7/">↓ Sourate 7 · Al-Aʿrāf — S7:1–206 (complète)</option>
    <option value="/sourate/8/">↓ Sourate 8 · Al-Anfāl — S8:1–75 (complète)</option>
    <option value="/sourate/9/">↓ Sourate 9 · At-Tawba — S9:1–129 (complète)</option>
    <option value="/sourate/10/">↓ Sourate 10 · Yūnus — S10:1–109 (complète)</option>
    <option value="/sourate/11/">↓ Sourate 11 · Hūd — S11:1–123 (complète)</option>
    <option value="/sourate/12/">↓ Sourate 12 · Yūsuf — S12:1–111 (complète)</option>
    <option value="/sourate/13/">↓ Sourate 13 · Ar-Raʿd — S13:1–43 (complète)</option>
    <option value="/sourate/14/">↓ Sourate 14 · Ibrāhīm — S14:1–52 (complète)</option>
    <option value="/sourate/15/">↓ Sourate 15 · Al-Ḥijr — S15:1–99 (complète)</option>
    <option value="/sourate/16/">↓ Sourate 16 · An-Naḥl — S16:1–128 (complète)</option>
    <option value="/sourate/17/">↓ Sourate 17 · Al-Isrāʾ — S17:1–111 (complète)</option>
    <option value="/sourate/18/">↓ Sourate 18 · Al-Kahf — S18:1–110 (complète)</option>
    <option value="/sourate/19/">↓ Sourate 19 · Maryam — S19:1–98 (complète)</option>
    <option value="/sourate/20/">↓ Sourate 20 · Ṭā-Hā — S20:1–135 (complète)</option>
    <option value="/sourate/21/">↓ Sourate 21 · Al-Anbiyāʾ — S21:1–112 (complète)</option>
    <option value="/sourate/22/">↓ Sourate 22 · Al-Ḥajj — S22:1–78 (complète)</option>
    <option value="/sourate/23/">↓ Sourate 23 · Al-Muʾminūn — S23:1–118 (complète)</option>
    <option value="/sourate/24/">↓ Sourate 24 · An-Nūr — S24:1–64 (complète)</option>
    <option value="/sourate/25/">↓ Sourate 25 · Al-Furqān — S25:1–77 (complète)</option>
    <option value="/sourate/26/">↓ Sourate 26 · Ash-Shuʿarāʾ — S26:1–227 (complète)</option>
    <option value="/sourate/27/">↓ Sourate 27 · An-Naml — S27:1–93 (complète)</option>
    <option value="/sourate/28/">↓ Sourate 28 · Al-Qaṣaṣ — S28:1–88 (complète)</option>
    <option value="/sourate/29/">↓ Sourate 29 · Al-ʿAnkabūt — S29:1–69 (complète)</option>
    <option value="/sourate/30/">↓ Sourate 30 · Ar-Rūm — S30:1–60 (complète)</option>
    <option value="/sourate/31/">↓ Sourate 31 · Luqmān — S31:1–34 (complète)</option>
    <option value="/sourate/32/">↓ Sourate 32 · As-Sajda — S32:1–30 (complète)</option>
    <option value="/sourate/33/">↓ Sourate 33 · Al-Aḥzāb — S33:1–73 (complète)</option>
    <option value="/sourate/34/">↓ Sourate 34 · Sabaʾ — S34:1–54 (complète)</option>
    <option value="/sourate/35/">↓ Sourate 35 · Fāṭir — S35:1–45 (complète)</option>
    <option value="/sourate/36/">↓ Sourate 36 · Yā-Sīn — S36:1–83 (complète)</option>
    <option value="/sourate/37/">↓ Sourate 37 · Aṣ-Ṣāffāt — S37:1–182 (complète)</option>
    <option value="/sourate/38/">↓ Sourate 38 · Ṣād — S38:1–88 (complète)</option>
    <option value="/sourate/39/">↓ Sourate 39 · Az-Zumar — S39:1–75 (complète)</option>
    <option value="/sourate/40/">↓ Sourate 40 · Ghāfir (Al-Muʾmin) — S40:1–85 (complète)</option>
    <option value="/sourate/41/">↓ Sourate 41 · Fuṣṣilat (Ḥā-Mīm as-Sajda) — S41:1–54 (complète)</option>
    <option value="/sourate/42/">↓ Sourate 42 · Ash-Shūrā — S42:1–53 (complète)</option>
    <option value="/sourate/43/">↓ Sourate 43 · Az-Zukhruf — S43:1–89 (complète)</option>
    <option value="/sourate/44/">↓ Sourate 44 · Ad-Dukhān — S44:1–59 (complète)</option>
    <option value="/sourate/45/">↓ Sourate 45 · Al-Jāthiya — S45:1–37 (complète)</option>
    <option value="/sourate/46/">↓ Sourate 46 · Al-Aḥqāf — S46:1–35 (complète)</option>
    <option value="/sourate/47/">↓ Sourate 47 · Muḥammad — S47:1–38 (complète)</option>
    <option value="/sourate/48/">↓ Sourate 48 · Al-Fatḥ — S48:1–29 (complète)</option>
    <option value="/sourate/49/">↓ Sourate 49 · Al-Ḥujurāt — S49:1–18 (complète)</option>
    <option value="/sourate/50/">↓ Sourate 50 · Qāf — S50:1–45 (complète)</option>
    <option value="/sourate/51/">↓ Sourate 51 · Adh-Dhāriyāt — S51:1–60 (complète)</option>
    <option value="/sourate/52/">↓ Sourate 52 · Aṭ-Ṭūr — S52:1–49 (complète)</option>
    <option value="/sourate/53/">↓ Sourate 53 · An-Najm — S53:1–62 (complète)</option>
    <option value="/sourate/54/">↓ Sourate 54 · Al-Qamar — S54:1–55 (complète)</option>
    <option value="/sourate/55/">↓ Sourate 55 · Ar-Raḥmān — S55:1–78 (complète)</option>
    <option value="/sourate/56/">↓ Sourate 56 · Al-Wāqiʿa — S56:1–96 (complète)</option>
    <option value="/sourate/57/">↓ Sourate 57 · Al-Ḥadīd — S57:1–29 (complète)</option>
    <option value="/sourate/58/">↓ Sourate 58 · Al-Mujādila — S58:1–22 (complète)</option>
    <option value="/sourate/59/">↓ Sourate 59 · Al-Ḥashr — S59:1–24 (complète)</option>
    <option value="/sourate/60/">↓ Sourate 60 · Al-Mumtaḥana — S60:1–13 (complète)</option>
    <option value="/sourate/61/">↓ Sourate 61 · Aṣ-Ṣaff — S61:1–14 (complète)</option>
    <option value="/sourate/62/">↓ Sourate 62 · Al-Jumuʿa — S62:1–11 (complète)</option>
    <option value="/sourate/63/">↓ Sourate 63 · Al-Munāfiqūn — S63:1–11 (complète)</option>
    <option value="/sourate/64/">↓ Sourate 64 · At-Taghābun — S64:1–18 (complète)</option>
    <option value="/sourate/65/">↓ Sourate 65 · Aṭ-Ṭalāq — S65:1–12 (complète)</option>
    <option value="/sourate/66/">↓ Sourate 66 · At-Taḥrīm — S66:1–12 (complète)</option>
    <option value="/sourate/67/">↓ Sourate 67 · Al-Mulk — S67:1–30 (complète)</option>
    <option value="/sourate/68/">↓ Sourate 68 · Al-Qalam — S68:1–52 (complète)</option>
    <option value="/sourate/69/">↓ Sourate 69 · Al-Ḥāqqa — S69:1–52 (complète)</option>
    <option value="/sourate/70/">↓ Sourate 70 · Al-Maʿārij — S70:1–44 (complète)</option>
    <option value="/sourate/71/">↓ Sourate 71 · Nūḥ — S71:1–28 (complète)</option>
    <option value="/sourate/72/">↓ Sourate 72 · Al-Jinn — S72:1–28 (complète)</option>
    <option value="/sourate/73/">↓ Sourate 73 · Al-Muzzammil — S73:1–20 (complète)</option>
    <option value="/sourate/74/">↓ Sourate 74 · Al-Muddaththir — S74:1–56 (complète)</option>
    <option value="/sourate/75/">↓ Sourate 75 · Al-Qiyāma — S75:1–40 (complète)</option>
    <option value="/sourate/76/">↓ Sourate 76 · Al-Insān (Ad-Dahr) — S76:1–31 (complète)</option>
    <option value="/sourate/77/">↓ Sourate 77 · Al-Mursalāt — S77:1–50 (complète)</option>
    <option value="/sourate/78/">↓ Sourate 78 · An-Nabaʾ — S78:1–40 (complète)</option>
    <option value="/sourate/79/">↓ Sourate 79 · An-Nāziʿāt — S79:1–46 (complète)</option>
    <option value="/sourate/80/">↓ Sourate 80 · ʿAbasa — S80:1–42 (complète)</option>
    <option value="/sourate/81/">↓ Sourate 81 · At-Takwīr — S81:1–29 (complète)</option>
    <option value="/sourate/82/">↓ Sourate 82 · Al-Infiṭār — S82:1–19 (complète)</option>
    <option value="/sourate/83/">↓ Sourate 83 · Al-Muṭaffifīn — S83:1–36 (complète)</option>
    <option value="/sourate/84/">↓ Sourate 84 · Al-Inshiqāq — S84:1–25 (complète)</option>
    <option value="/sourate/85/">↓ Sourate 85 · Al-Burūj — S85:1–22 (complète)</option>
    <option value="/sourate/86/">↓ Sourate 86 · Aṭ-Ṭāriq — S86:1–17 (complète)</option>
    <option value="/sourate/87/">↓ Sourate 87 · Al-Aʿlā — S87:1–19 (complète)</option>
    <option value="/sourate/88/">↓ Sourate 88 · Al-Ghāshiya — S88:1–26 (complète)</option>
    <option value="/sourate/89/">↓ Sourate 89 · Al-Fajr — S89:1–30 (complète)</option>
    <option value="/sourate/90/">↓ Sourate 90 · Al-Balad — S90:1–20 (complète)</option>
    <option value="/sourate/91/">↓ Sourate 91 · Ash-Shams — S91:1–15 (complète)</option>
    <option value="/sourate/92/">↓ Sourate 92 · Al-Layl — S92:1–21 (complète)</option>
    <option value="/sourate/93/">↓ Sourate 93 · Aḑ-Ḑuḥā — S93:1–11 (complète)</option>
    <option value="/sourate/94/">↓ Sourate 94 · Ash-Sharḥ — S94:1–8 (complète)</option>
    <option value="/sourate/95/">↓ Sourate 95 · At-Tīn — S95:1–8 (complète)</option>
    <option value="/sourate/96/">↓ Sourate 96 · Al-ʿAlaq — S96:1–19 (complète)</option>
    <option value="/sourate/97/">↓ Sourate 97 · Al-Qadr — S97:1–5 (complète)</option>
    <option value="/sourate/98/">↓ Sourate 98 · Al-Bayyina — S98:1–8 (complète)</option>
    <option value="/sourate/99/">↓ Sourate 99 · Az-Zalzala — S99:1–8 (complète)</option>
    <option value="/sourate/100/">↓ Sourate 100 · Al-ʿĀdiyāt — S100:1–11 (complète)</option>
    <option value="/sourate/101/">↓ Sourate 101 · Al-Qāriʿa — S101:1–11 (complète)</option>
    <option value="/sourate/102/">↓ Sourate 102 · At-Takāthur — S102:1–8 (complète)</option>
    <option value="/sourate/103/">↓ Sourate 103 · Al-ʿAṣr — S103:1–3 (complète)</option>
    <option value="/sourate/104/">↓ Sourate 104 · Al-Humaza — S104:1–9 (complète)</option>
    <option value="/sourate/105/">↓ Sourate 105 · Al-Fīl — S105:1–5 (complète)</option>
    <option value="/sourate/106/">↓ Sourate 106 · Quraysh — S106:1–4 (complète)</option>
    <option value="/sourate/107/">↓ Sourate 107 · Al-Māʿūn — S107:1–7 (complète)</option>
    <option value="/sourate/108/">↓ Sourate 108 · Al-Kawthar — S108:1–3 (complète)</option>
    <option value="/sourate/109/">↓ Sourate 109 · Al-Kāfirūn — S109:1–6 (complète)</option>
    <option value="/sourate/110/">↓ Sourate 110 · An-Naṣr — S110:1–3 (complète)</option>
    <option value="/sourate/111/">↓ Sourate 111 · Al-Masad — S111:1–5 (complète)</option>
    <option value="/sourate/112/">↓ Sourate 112 · Al-Ikhlāṣ — S112:1–4 (complète)</option>
    <option value="/sourate/113/">↓ Sourate 113 · Al-Falaq — S113:1–5 (complète)</option>
    <option value="/sourate/114/">↓ Sourate 114 · An-Nās — S114:1–6 (complète)</option>
  </select>

  <div class="trad-nav__row">
    <a class="trad-nav__btn" href="#" onclick="sourateGo(event)">Lire en entier →</a>
  </div>
</div>

<script>
var _tradVal = '';
function tradSetVal(v) { _tradVal = v; }
function tradGo(e) {
  e.preventDefault();
  var v = _tradVal || document.getElementById('trad-select').value;
  if (!v) return;
  if (v.startsWith('http')) { window.open(v, '_blank'); }
  else if (v.startsWith('#')) {
    var el = document.getElementById(v.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  else { window.location.href = v; }
}

var _sourateVal = '';
function sourateSetVal(v) { _sourateVal = v; }
function sourateGo(e) {
  e.preventDefault();
  var v = _sourateVal || document.getElementById('sourate-select').value;
  if (!v) return;
  window.location.href = v;
}

function tradShowMode(mode) {
  document.getElementById('tab-blocs').classList.toggle('is-active', mode === 'blocs');
  document.getElementById('tab-sourate').classList.toggle('is-active', mode === 'sourate');
  document.getElementById('panel-blocs').classList.toggle('is-active', mode === 'blocs');
  document.getElementById('panel-sourate').classList.toggle('is-active', mode === 'sourate');
  document.getElementById('tab-lire').classList.toggle('is-active', mode === 'lire');
  document.getElementById('panel-lire').classList.toggle('is-active', mode === 'lire');
}
</script>

<!-- ═══════════════════════════════════════════════════════════
     SECTION 1 — PROBLÉMATIQUE
═══════════════════════════════════════════════════════════ -->
<div class="trad-section" id="problematique">
  <p class="trad-section__titre">Problématique</p>

  <div style="font-family:'Amiri',serif;font-size:2rem;text-align:center;color:var(--or2,#c9a84c);direction:rtl;margin-bottom:.4rem;line-height:1.4;">
    اَلْكِتْمَانُ وَالصَّدُّ
  </div>
  <p style="text-align:center;font-style:italic;margin-bottom:1.8rem;color:var(--texte-2,#c8b89a);">
    Dissimulation active et barrage de la voie
  </p>

  <p>Les deux manipulations qui confisquent le Livre d'Allaah, en barrent l'accès et en dissimulent le message, soustrayant à toute l'humanité ce qui lui a été révélé.</p>

  <p>Le Coran fait l'objet de deux manipulations distinctes qui produisent le même effet : éloigner le croyant du texte lui-même pour le rediriger vers une bibliographie de substitution — tafsīr, fiqh, ḥadīth — dont les producteurs et gardiens sont précisément ceux qui opèrent ces manipulations.</p>

  <ul style="margin:1.2rem 0 1.2rem 1.4rem;line-height:2;">
    <li><strong>Al-kitmān</strong> (S.2:159) : dissimuler activement ce qui a été révélé — le texte est là, mais on l'enfouit sous une bibliographie de substitution.</li>
    <li><strong>Al-ṣadd ʿan sabīli llāh</strong> (S.2:217, 4:167, 8:47) : bloquer l'accès à la voie d'Allaah — non par la force, mais par l'interposition d'une autorité humaine entre le croyant et le texte.</li>
  </ul>

  <p>Les deux opérations sont distinctes dans leur mécanisme et convergentes dans leur effet : le croyant n'atteint pas le sens du texte.</p>

  <div class="trad-callout trad-callout--pivot">
    <span class="trad-callout__label">Première manipulation — Doctrinale</span>
    <p>Sacraliser l'inaccessibilité du texte en l'élevant au rang de principe religieux : le Coran serait si miraculeusement au-dessus de toute langue humaine qu'aucune traduction, aucune lecture directe, aucune compréhension personnelle ne pourrait en restituer le sens. Comprendre par soi-même serait présomptueux. S'y aventurer sans guide autorisé serait dangereux.</p>
    <p style="margin-top:.8rem;font-style:italic;">Le message implicite est simple et paralysant : <strong>tu ne peux pas lire seul — tu as besoin de nous.</strong></p>
    <p style="margin-top:.8rem;">Pour le croyant : la dépossession de son propre texte, remplacé par la parole du savant autorisé. Pour le non-musulman : un livre que même ses propres fidèles ne peuvent lire sans médiation — donc un livre fermé, ésotérique, suspect. Dans les deux cas, l'effet recherché est identique : <strong>interdire la rencontre directe avec le Livre.</strong></p>
  </div>

  <div class="trad-callout trad-callout--pivot">
    <span class="trad-callout__label">Seconde manipulation — Pseudo-philologique</span>
    <p>Instrumentaliser les traditions de récitation pour accréditer, auprès des croyants comme des non-musulmans, l'idée que le Coran serait un texte pluriel, concurrentiel, contradictoire… Comme tous les autres.</p>
    <p style="margin-top:.8rem;font-style:italic;">Le message implicite est simple et dévastateur : <strong>plusieurs lectures = plusieurs versions = plusieurs textes = un livre comme les autres, donc faux.</strong></p>
    <p style="margin-top:.8rem;">Pour le croyant : le doute sur l'intégrité de ce qu'il récite. Pour le non-musulman : la disqualification avant même l'approche du texte. Dans les deux cas, l'effet recherché est identique : <strong>interdire la rencontre directe avec le Livre.</strong></p>
  </div>

  <p>Ces deux manipulations partagent une architecture commune : elles partent d'un fait réel pour en tirer une conclusion fausse. La première confond <em>inimitable</em> et <em>intraduisible</em>. La seconde confond <em>réalisation phonétique</em> et <em>version textuelle</em>. Toutes deux aboutissent à éloigner le croyant du texte pour le rendre dépendant d'une médiation humaine.</p>

  <div class="trad-callout">
    <span class="trad-callout__label">Conclusion</span>
    <p>Le texte leur répond par des énoncés directs sur lui-même : il s'est déclaré facilité, accessible, guidance pour tous les peuples, préservé, intègre, sa propre clarification. Il a révélé lui-même pourquoi l'arabe a été choisi — et que ce choix est une accommodation, non un monopole. Il a défini le destinataire réel du message : ceux qui ont cru, dans toutes les langues.</p>
    <p style="margin-top:.8rem;">La preuve par la pratique vient compléter la démonstration textuelle : ce travail lui-même démontre que le Coran se traduit, à condition de deux compétences accessibles — la lexicographie classique et la rigueur du dit/non-dit. Ces deux compétences sont sans rapport avec une appartenance ethnique, une chaîne d'initiation, ou un <em>kashf</em> mystique. Elles sont au service du texte — non au-dessus de lui.</p>
    <p style="margin-top:.8rem;font-style:italic;font-size:.9rem;color:var(--texte-2,#c8b89a);">Lien avec les études précédentes — Ces deux manipulations s'inscrivent dans le même mouvement que les structures examinées dans les études sur la Sāʿa et le taṣawwuf : substituer à l'autorité du texte l'autorité d'une tradition humaine. L'ijtihad et le kashf rejoignent ici les signes eschatologiques fabriqués et les ṭuruq soufies dans le même inventaire des mécanismes par lesquels une parole humaine se substitue au texte en se parant de son autorité. Dans tous les cas, la méthode dit/non-dit appliquée rigoureusement suffit à les démonter.</p>
  </div>

  <a href="#top-trad" class="trad-back">↑ Retour au menu</a>
</div>

<!-- ═══════════════════════════════════════════════════════════
     SECTION 2 — PRINCIPES DE TRADUCTION
═══════════════════════════════════════════════════════════ -->
<div class="trad-section" id="principes">
  <p class="trad-section__titre">Principes de traduction</p>

  <p>Cette traduction est conduite selon la méthode islamducoran.fr : lecture intra-coranique exclusive, lexicographie arabe classique, discipline du dit / non-dit / inférence.</p>

  <div class="trad-callout trad-callout--avert">
    <span class="trad-callout__label">Protocole en cinq étapes</span>
    <ol style="margin:.4rem 0 0 1.3rem;line-height:2.1;">
      <li>Identifier les sens possibles en arabe classique à partir des racines triconsonantiques (al-Farāhīdī, Ibn Fāris, Ibn Manẓūr).</li>
      <li>Rechercher la cohérence intra-coranique.</li>
      <li>Si plusieurs lectures sont cohérentes, les reconnaître et les nommer explicitement.</li>
      <li>Porter le sens dans la structure linguistique du <strong>français</strong> — jamais calquer la structure arabe.</li>
      <li>Ce qui est dit va dans la traduction. Ce que la lexicologie révèle va dans la note. Jamais l'inverse.</li>
    </ol>
  </div>

  <p><strong>Format imbriqué :</strong> chaque verset est présenté en arabe avec tashkīl, suivi de la translittération et de la traduction française, phrase par phrase, selon le modèle :</p>

  <div class="trad-callout" style="font-family:'Cormorant Garamond',serif;font-size:1rem;line-height:1.9;">
    <p style="font-family:'Amiri',serif;font-size:1.3rem;direction:rtl;text-align:right;color:var(--or2,#c9a84c);">إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ</p>
    <p style="color:var(--texte-2,#c8b89a);font-style:italic;">Iyyāka naʿbudu wa-iyyāka nastaʿīn</p>
    <p>Toi seul nous servons, et Toi seul nous implorons l'aide.</p>
  </div>

  <p><strong>Les termes sans équivalent fidèle</strong> restent en translittération avec note lexicale : <em>ṣalāt</em>, <em>zakāt</em>, <em>dīn</em>, <em>malāʾika</em>, <em>ummī</em>, <em>mā malakat aymānukum</em>…</p>

  <p><strong>Les silences textuels</strong> sont nommés comme silences — jamais comblés. Ce que le texte ne dit pas est dit comme non-dit, pas comme dit implicitement.</p>

  <div class="trad-callout">
    <span class="trad-callout__label">Sources lexicographiques</span>
    <ul style="margin:.4rem 0 0 1.2rem;line-height:2;">
      <li><strong>Al-Farāhīdī</strong> — <em>Kitāb al-ʿAyn</em> (IIe H, Basra) — sens radicaux premiers</li>
      <li><strong>Ibn Fāris</strong> — <em>Maqāyīs al-Lugha</em> (IVe H) — axes sémantiques fondamentaux</li>
      <li><strong>Ibn Manẓūr</strong> — <em>Lisān al-ʿArab</em> (VIIe H) — applications et dérivations</li>
    </ul>
    <p style="margin-top:.7rem;font-size:.88rem;color:var(--texte-2,#c8b89a);">Autorité purement linguistique — zéro autorité normative ou interprétative.</p>
  </div>

  <a href="#top-trad" class="trad-back">↑ Retour au menu</a>
</div>

<!-- ═══════════════════════════════════════════════════════════
     SECTION 3 — FICHES TERMINOLOGIQUES
═══════════════════════════════════════════════════════════ -->
<div class="trad-section" id="fiches">
  <p class="trad-section__titre">Fiches terminologiques — Usages et conventions</p>

  <p>Les termes « sourate » et « verset » constituent les unités de référence universellement adoptées pour citer le Coran. Cette section en précise l'origine lexicale et rappelle que leur emploi dans ce projet est purement pratique et conventionnel — sans portée interprétative.</p>

  <!-- FICHE 1 : SŪRA -->
  <div class="trad-fiche" id="fiche-sura">
    <div class="trad-fiche__header">
      <span class="trad-fiche__ar">سورة</span>
      <span class="trad-fiche__titre">Sūra — Sourate</span>
    </div>
    <div class="trad-fiche__body">
      <p><strong>Racine :</strong> س و ر — <em>s-w-r</em></p>
      <p style="margin-top:.5rem;"><strong>Sens radical :</strong> Élévation, rang, degré ; mur d'enceinte, muraille — ce qui délimite et enclôt un espace. Par extension : rang éminent, niveau distingué.</p>
      <p style="margin-top:.5rem;"><strong>Occurrences :</strong> 9 occurrences dans le texte coranique.</p>

      <div class="trad-fiche__row" style="margin-top:1rem;">
        <div>
          <p class="trad-fiche__col-label">Occurrence clé — S.2:23</p>
          <p style="font-family:'Amiri',serif;font-size:1.2rem;direction:rtl;margin-bottom:.4rem;color:var(--or2,#c9a84c);">فَأْتُوا بِسُورَةٍ مِّن مِّثْلِهِ</p>
          <p style="font-style:italic;color:var(--texte-2,#c8b89a);">Fa-ʾtū bi-sūratin min mithlihi</p>
          <p>« Apportez donc une sūra semblable à lui. » — La sūra est présentée comme une unité autonome, dotée d'un rang propre, comparable en elle-même.</p>
        </div>
        <div>
          <p class="trad-fiche__col-label">Occurrence clé — S.24:1</p>
          <p style="font-family:'Amiri',serif;font-size:1.2rem;direction:rtl;margin-bottom:.4rem;color:var(--or2,#c9a84c);">سُورَةٌ أَنزَلْنَاهَا وَفَرَضْنَاهَا</p>
          <p style="font-style:italic;color:var(--texte-2,#c8b89a);">Sūratun anzalnāhā wa-faraḍnāhā</p>
          <p>« Une sūra que Nous avons fait descendre et que Nous avons rendue obligatoire. » — La sūra est présentée comme un bloc révélé d'un seul tenant.</p>
        </div>
      </div>

      <div class="trad-callout" style="margin-top:1.2rem;">
        <span class="trad-callout__label">Statut méthodologique</span>
        <p>Le mot <em>sūra</em> est bien présent dans le texte coranique. Toutefois, la numérotation précise des versets, la délimitation des sourates et leur ordonnancement résultent d'une fixation textuelle historique extérieure à la révélation elle-même. Notre recours à ces repères est purement conventionnel — au même titre que les références de pages dans une édition critique. Nous dirons « sourate 2, verset 255 » exactement comme on écrit « page 47, ligne 12 » : pour se repérer, et pour rien d'autre.</p>
      </div>
    </div>
  </div>

  <!-- FICHE 2 : ĀYA -->
  <div class="trad-fiche" id="fiche-aya">
    <div class="trad-fiche__header">
      <span class="trad-fiche__ar">آية</span>
      <span class="trad-fiche__titre">Āya — Verset</span>
    </div>
    <div class="trad-fiche__body">
      <p><strong>Racine :</strong> أ ي ي — <em>ʾ-y-y</em></p>
      <p style="margin-top:.5rem;"><strong>Sens radical :</strong> Signe, indice manifeste, marque distinctive ; preuve tangible, manifestation visible d'une réalité cachée. Ce qui atteste, ce qui pointe vers quelque chose de plus grand que lui-même.</p>
      <p style="margin-top:.5rem;"><strong>Occurrences :</strong> Terme central du lexique coranique — plus de 380 occurrences — avec plusieurs plans de sens distincts.</p>

      <div style="margin-top:1rem;">
        <p class="trad-fiche__col-label">Trois plans sémantiques dans le Coran</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.8rem;margin-top:.5rem;">
          <div class="trad-callout" style="margin:0;">
            <p style="font-family:'Amiri',serif;font-size:1rem;direction:rtl;color:var(--or2,#c9a84c);">إِنَّ فِي خَلْقِ السَّمَاوَاتِ … لَآيَاتٍ</p>
            <p style="font-size:.85rem;margin-top:.4rem;color:var(--texte-2,#c8b89a);">S.2:164 — āyāt comme phénomènes naturels (signes dans la création)</p>
          </div>
          <div class="trad-callout" style="margin:0;">
            <p style="font-family:'Amiri',serif;font-size:1rem;direction:rtl;color:var(--or2,#c9a84c);">وَكَذَٰلِكَ نُفَصِّلُ الْآيَاتِ</p>
            <p style="font-size:.85rem;margin-top:.4rem;color:var(--texte-2,#c8b89a);">S.6:55 — āyāt comme énoncés du texte révélé</p>
          </div>
          <div class="trad-callout" style="margin:0;">
            <p style="font-family:'Amiri',serif;font-size:1rem;direction:rtl;color:var(--or2,#c9a84c);">آيَاتُ الْكِتَابِ الْمُبِينِ</p>
            <p style="font-size:.85rem;margin-top:.4rem;color:var(--texte-2,#c8b89a);">S.12:1 — āyāt comme composantes signifiantes du Kitāb</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- FICHE 3 : NOMS DES SOURATES -->
  <div class="trad-fiche" id="fiche-noms">
    <div class="trad-fiche__header">
      <span class="trad-fiche__ar" style="font-size:1.2rem;">أَسْمَاءُ السُّوَرِ</span>
      <span class="trad-fiche__titre">Les noms des sourates — Origine et statut conventionnel</span>
    </div>
    <div class="trad-fiche__body">
      <p>Le Coran est universellement cité à travers un corpus de noms attribués à chacune de ses sourates. Cette fiche précise l'origine de ces noms et leur statut dans ce projet : ils sont utilisés comme repères mnémotechniques et pratiques, sans aucune portée révélée.</p>

      <div class="trad-callout" style="margin:1rem 0;">
        <span class="trad-callout__label">Constat textuel</span>
        <p>Nulle part dans le texte coranique une sourate n'est nommée. Le texte ne dit jamais : « Ceci est la sourate de la Vache » ou « Ceci est la sourate des Femmes ». Les appellations que nous utilisons sont donc <strong>extérieures à la révélation</strong> telle qu'elle se présente elle-même.</p>
      </div>

      <p style="margin-top:1rem;"><strong>Mécanismes d'attribution des noms :</strong></p>
      <ul style="margin:.5rem 0 1rem 1.3rem;line-height:2;">
        <li><strong>Mot marquant</strong> — un terme peu courant apparaît dans la sourate et sert d'ancrage mémoriel (ex. : <em>al-Baqara</em> d'après l'épisode S.2:67–71)</li>
        <li><strong>Thème dominant</strong> — un sujet récurrent donne son nom (ex. : <em>al-Nisāʾ</em>)</li>
        <li><strong>Incipit</strong> — les premiers mots servent d'étiquette (ex. : <em>al-Fātiḥa</em>, <em>Qāf</em>, <em>Yā-Sīn</em>)</li>
        <li><strong>Personnage cité</strong> — un nom propre mentionné dans la sourate (ex. : <em>Yūsuf</em>, <em>Maryam</em>)</li>
      </ul>

      <p><strong>Exemple révélateur :</strong> la sourate <em>al-Ikhlāṣ</em> (S.112) — le mot <em>ikhlāṣ</em> n'apparaît pas dans la sourate. Le nom est entièrement extrinsèque au texte — une inférence thématique pure.</p>

      <div class="trad-callout trad-callout--avert" style="margin-top:1rem;">
        <span class="trad-callout__label">Titres textuels dans ce projet — Format C</span>
        <p>Ce projet travaille à dégager, pour chaque sourate, un titre argumenté depuis le texte lui-même :</p>
        <ul style="margin:.5rem 0 0 1.2rem;line-height:2;">
          <li><strong>Sourate 1 · S1:1–7 · Al-Ṭalab — La Requête</strong> (titre conventionnel : Al-Fātiḥa — L'Ouverture)</li>
          <li><strong>Sourate 2 · S2:1–286 · Al-Ijāba — La Réponse</strong> (titre conventionnel : Al-Baqara — La Vache)</li>
          <li><strong>Sourate 3 · S3:1–200 · Al-Tamḥīṣ, al-Tabyīn wa-l-Iʿtiṣām — Le tri par l'épreuve, la clarification et l'attachement ferme</strong> (titre conventionnel : Āl ʿImrān — La Famille de ʿImrān) — titre composé à trois fils, chacun ancré sur un verset-pivot traduit dans la sourate : <em>Al-Tamḥīṣ</em> (S3:141, repris S3:154 — le tri par l'épreuve), <em>Al-Tabyīn</em> (S3:187 — le mīthāq des Gens du Livre de rendre le Kitāb manifeste, en écho à S3:71, S3:103, S3:118, S3:137–138), <em>Al-Iʿtiṣām</em> (S3:103 — l'attachement ferme au lien d'Allaah). Les trois fils sont apparus, tissés ensemble, tout au long de la sourate — chaque bloc de traduction indique en sous-titre lequel domine lorsque cela est clair.</li>
          <li><strong>Sourate 4 · S4:1–176 · Al-ʿAdl wa-l-Qisṭ — La justice et l'équité</strong> (titre conventionnel : An-Nisāʾ — Les Femmes) — le fil de la justice traverse l'ensemble des dix blocs, du <em>qisṭ</em> des dispositions d'héritage et de mariage (S4:3) au verset-sommet « kūnū qawwāmīna bi-l-qisṭ … wa-law ʿalā anfusikum » (S4:135), en passant par le jugement <em>bi-l-ʿadl</em> (S4:58) et la justice envers les faibles (S4:127) — quand <em>an-nisāʾ</em> ne couvre directement qu'une partie des dispositions de la sourate.</li>
        </ul>
      </div>

      <p style="margin-top:1rem;">→ <strong><a href="/etudes/trad-nomenclature-sourates/">Nomenclature des sourates — passe préliminaire sur les 114 sourates →</a></strong> Une fiche dédiée applique ce même critère à l'ensemble du Coran : titres validés pour S1–S4, et une proposition provisoire, révisable sourate après sourate, pour S5–S114.</p>
    </div>
  </div>

  <!-- FICHE 4 : NUMÉROTATION -->
  <div class="trad-fiche" id="fiche-numerotation">
    <div class="trad-fiche__header">
      <span class="trad-fiche__ar" style="font-size:1.2rem;">أَنْظِمَةُ التَّرْقِيمِ</span>
      <span class="trad-fiche__titre">Les systèmes de numération dans les muṣḥaf</span>
    </div>
    <div class="trad-fiche__body">
      <div class="trad-callout trad-callout--avert" style="margin-bottom:1.2rem;">
        <span class="trad-callout__label">Une confusion courante</span>
        <p>Les chiffres utilisés en Occident (0, 1, 2, 3…) sont les chiffres <strong>arabes occidentaux</strong> (indo-arabes). Les chiffres que l'on trouve dans les muṣḥaf imprimés sont des <strong>chiffres arabes orientaux</strong> — une variante graphique distincte du même système indo-arabe.</p>
      </div>

      <p style="margin-bottom:.8rem;"><strong>Tableau comparatif des systèmes :</strong></p>
      <div style="overflow-x:auto;">
        <table class="trad-table">
          <tr>
            <th>Valeur</th><th>Romain</th><th>Occidental</th><th>Oriental (muṣḥaf)</th><th>Terme arabe</th><th>Translittération</th>
          </tr>
          <tr><td>0</td><td>—</td><td>0</td><td class="ar">٠</td><td class="ar">صِفْر</td><td>ṣifr</td></tr>
          <tr><td>1</td><td>I</td><td>1</td><td class="ar">١</td><td class="ar">وَاحِدٌ</td><td>wāḥid</td></tr>
          <tr><td>2</td><td>II</td><td>2</td><td class="ar">٢</td><td class="ar">اثْنَانِ</td><td>ithnān</td></tr>
          <tr><td>3</td><td>III</td><td>3</td><td class="ar">٣</td><td class="ar">ثَلاثَةٌ</td><td>thalātha</td></tr>
          <tr><td>4</td><td>IV</td><td>4</td><td class="ar">٤</td><td class="ar">أَرْبَعَةٌ</td><td>arbaʿa</td></tr>
          <tr><td>5</td><td>V</td><td>5</td><td class="ar">٥</td><td class="ar">خَمْسَةٌ</td><td>khamsa</td></tr>
          <tr><td>6</td><td>VI</td><td>6</td><td class="ar">٦</td><td class="ar">سِتَّةٌ</td><td>sitta</td></tr>
          <tr><td>7</td><td>VII</td><td>7</td><td class="ar">٧</td><td class="ar">سَبْعَةٌ</td><td>sabʿa</td></tr>
          <tr><td>8</td><td>VIII</td><td>8</td><td class="ar">٨</td><td class="ar">ثَمَانِيَةٌ</td><td>thamāniya</td></tr>
          <tr><td>9</td><td>IX</td><td>9</td><td class="ar">٩</td><td class="ar">تِسْعَةٌ</td><td>tisʿa</td></tr>
        </table>
      </div>

      <div class="trad-callout" style="margin-top:1.2rem;">
        <span class="trad-callout__label">Origine historique — Le lien abbasside</span>
        <p>En <strong>772</strong>, sous al-Manṣūr (2e calife abbasside), la visite d'un astronome indien à Bagdad conduit à la traduction en arabe de tables astronomiques indiennes — introduisant dans ce mouvement leur système de numération. Vers <strong>820</strong>, sous al-Maʾmūn (7e calife), le mathématicien al-Khwārizmī formalise et diffuse le système décimal positionnel indien — dont son nom a donné le mot <em>algorithme</em>.</p>
        <p style="margin-top:.7rem;">Ces systèmes sont d'ordre <strong>culturel et historique, non islamique</strong>. Aucun de ces systèmes ne saurait être considéré comme prescrit ou porteur d'une valeur islamique intrinsèque.</p>
      </div>

      <div class="trad-callout trad-callout--avert" style="margin-top:1rem;">
        <span class="trad-callout__label">Note — Muṣḥaf vs Qurʾān</span>
        <p><strong>Muṣḥaf</strong> (مُصْحَف) — du radical ṣ-ḥ-f (صحف, feuillets écrits) — désigne le support matériel sur lequel est consigné le texte coranique : le codex, le livre physique. Ce que le terme dit précisément : un recueil de feuillets écrits reliés ensemble. Ce que le terme ne dit pas : il ne désigne pas la révélation elle-même (al-Qurʾān), ni la récitation, ni le message. <strong>Le muṣḥaf est le contenant, al-Qurʾān est le contenu.</strong> Confondre les deux revient à confondre un livre imprimé avec le texte qu'il porte. Numérotation, mise en page, typographie, éditions — tout cela relève du muṣḥaf, c'est-à-dire d'un objet culturel et éditorial, et non du texte coranique lui-même.</p>
      </div>
    </div>
  </div>

  <a href="#top-trad" class="trad-back">↑ Retour au menu</a>
</div>

<!-- ═══════════════════════════════════════════════════════════
     BARĀʾA
═══════════════════════════════════════════════════════════ -->
<div class="declaration" style="margin-top:3rem;text-align:center;max-width:640px;margin-left:auto;margin-right:auto;">
  <span class="declaration__label" style="display:block;margin-bottom:.6rem;">Barāʾa</span>
  <p>Cette traduction est conduite selon la méthode islamducoran.fr. Elle n'est pas prescriptive. Elle est révisable à la lumière du texte. L'unique garant de la compréhension est Allaah.</p>
  <p style="margin-top:.8rem;"><a href="/baraa/" style="font-family:var(--font-titre);font-size:.62rem;letter-spacing:.1em;text-transform:uppercase;color:var(--or2);background:var(--bg4);border:1px solid var(--bg5);border-radius:3px;padding:.3rem .7rem;text-decoration:none;">Lire la déclaration complète →</a></p>
</div>

</div><!-- .page-body -->
</div><!-- .site-main -->

<script>
/* Menus déroulants personnalisés : intitulés de sourate/section en doré bien visible (Safari ignore le style des optgroup natifs). */
(function(){
  document.querySelectorAll('select.trad-nav__select').forEach(function(sel){
    var wrap=document.createElement('div'); wrap.className='tdd';
    var btn=document.createElement('button'); btn.type='button'; btn.className='tdd__btn';
    var lab=document.createElement('span'); btn.appendChild(lab);
    var list=document.createElement('div'); list.className='tdd__list'; list.hidden=true;
    function setLabel(){var o=sel.options[sel.selectedIndex]; lab.textContent=o?o.textContent:'';}
    function add(o){
      if(o.disabled) return;
      var d=document.createElement('div'); d.className='tdd__opt'; d.textContent=o.textContent; d.dataset.v=o.value;
      d.onclick=function(){sel.value=o.value; sel.dispatchEvent(new Event('change')); setLabel(); list.hidden=true;};
      list.appendChild(d);
    }
    Array.prototype.forEach.call(sel.children,function(c){
      if(c.tagName==='OPTGROUP'){
        var h=document.createElement('div'); h.className='tdd__grp'; h.textContent=c.label; list.appendChild(h);
        Array.prototype.forEach.call(c.children,add);
      } else add(c);
    });
    btn.onclick=function(){var h=list.hidden; document.querySelectorAll('.tdd__list').forEach(function(l){l.hidden=true;}); list.hidden=!h;};
    document.addEventListener('click',function(e){if(!wrap.contains(e.target)) list.hidden=true;});
    setLabel();
    sel.style.display='none';
    sel.parentNode.insertBefore(wrap,sel); wrap.appendChild(btn); wrap.appendChild(list); wrap.appendChild(sel);
  });
})();
</script>
