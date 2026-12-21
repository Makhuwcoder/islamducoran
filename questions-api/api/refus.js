// GET /api/refus : liste publique des questions non retenues (motif et date seulement, jamais le texte).
const L = require('./_lib');
module.exports = async (req, res) => {
  if (L.cors(req, res)) return;
  try {
    const p = await L.ensure();
    const r = await p.query(
      `SELECT to_char(recu_le, 'YYYY-MM-DD') AS date, motif_refus AS motif
       FROM questions WHERE statut = 'refusee' ORDER BY recu_le DESC LIMIT 200`);
    res.setHeader('Cache-Control', 'public, s-maxage=300');
    res.status(200).json(r.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ erreur: 'Service momentanément indisponible.' });
  }
};
