# Horodatage mot à mot de la récitation

Produit `assets/lab/t/sN.json` : pour chaque verset ayant son propre texte (`assets/lab/v/sN.json`, entrées a = z),
l'instant de début et de fin de chaque mot arabe dans le fichier audio everyayah (Husary_128kbps).

* Méthode : alignement forcé CTC (modèle MMS_FA de torchaudio) du texte arabe romanisé (uroman) sur l'audio.
* Format : `{"s":5,"v":{"3":{"d":109.69,"c":0.57,"w":[début0,fin0,début1,fin1,…]}}}` — `d` durée du fichier (s),
  `c` confiance moyenne, `w` secondes. Un mot = segment portant une lettre (même découpage que le site).
* Le site n'utilise l'horodatage que si : confiance ≥ 0,35, nombre de mots identique au texte affiché,
  durée du fichier joué ≈ `d` (± 1,5 %). Sinon : estimation proportionnelle (comportement précédent).
* Régénérer : GitHub › Actions › « Horodatage mot à mot (audio Husary) » › Run workflow
  (sourates à traiter, branche d'écriture). Durée ≈ 1 h 50 pour les 114 sourates.
* Limites : les mots épelés (ex. « الم ») s'alignent mal ; autour des longues pauses ou prolongations, la frontière
  entre deux mots peut s'écarter de plusieurs secondes. Contrôle sur 5:3 contre les segments publics de quran.com
  (même enregistrement) : écart médian 0,05 s.
