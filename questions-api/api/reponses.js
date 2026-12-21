// GET /api/reponses : réponses publiées (question validée + réponse). Alimente le site au moment de sa construction.
const L = require('./_lib');
module.exports = async (req, res) => {
  if (L.cors(req, res)) return;
  try {
    const p = await L.ensure();
    const r = await p.query(
      `SELECT slug_publie AS slug, texte_valide AS question, reponse, categorie,
              to_char(publie_le, 'YYYY-MM-DD') AS publie_le, to_char(reponse_le, 'YYYY-MM-DD') AS maj_le
       FROM questions WHERE statut = 'publiee' AND slug_publie IS NOT NULL AND reponse IS NOT NULL
       ORDER BY publie_le DESC`);
    res.setHeader('Cache-Control', 'public, s-maxage=60');
    res.status(200).json({ categories: L.CATEGORIES, reponses: r.rows });
  } catch (e) {
    console.error(e);
    res.status(500).json({ erreur: 'Service momentanément indisponible.' });
  }
};
