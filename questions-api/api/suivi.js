// GET /api/suivi?code=...  : statut de sa propre question.
// POST /api/suivi {code, action:'oui'|'non', precision} : validation de la compréhension.
const L = require('./_lib');

function vue(r) {
  const prec = r.precisions || [];
  const courant = prec.length ? prec[prec.length - 1] : r.texte_lecteur;
  return {
    statut: r.statut,
    etat: L.LABELS[r.statut] || r.statut,
    recu_le: r.recu_le,
    texte: courant,
    comprehension_proposee: r.statut === 'verification' ? r.comprehension_proposee : null,
    texte_valide: r.texte_valide,
    echeance: r.echeance,
    tours: r.tours_verification,
    peut_contester: ['comprise', 'prise_en_charge'].includes(r.statut),
    slug: r.statut === 'publiee' ? r.slug_publie : (r.statut === 'doublon' ? r.doublon_de : null),
    motif: r.statut === 'refusee' ? r.motif_refus : null
  };
}

module.exports = async (req, res) => {
  if (L.cors(req, res)) return;
  try {
    const p = await L.ensure();
    const b = req.method === 'POST' ? await L.corps(req) : req.query;
    const code = L.normCode(b.code);
    if (code.length !== 12) return res.status(400).json({ erreur: 'Code de suivi invalide.' });
    if (await L.limite(req, 120)) return res.status(429).json({ erreur: 'Trop de demandes, réessayez plus tard.' });
    const q = await p.query('SELECT * FROM questions WHERE code_hash = $1', [L.codeHash(code)]);
    if (!q.rows.length) return res.status(404).json({ erreur: 'Aucune question ne correspond à ce code.' });
    let r = q.rows[0];

    if (req.method === 'GET') return res.status(200).json(vue(r));
    if (req.method !== 'POST') return res.status(405).json({ erreur: 'Méthode non autorisée' });

    if (b.action === 'oui') {
      if (r.statut !== 'verification' || !r.comprehension_proposee)
        return res.status(409).json({ erreur: 'Aucune reformulation n’attend votre confirmation.' });
      const u = await p.query(
        `UPDATE questions SET texte_valide = comprehension_proposee, statut = 'comprise',
           valide_le = now(), echeance = now() + interval '7 days', maj_le = now()
         WHERE id = $1 RETURNING *`, [r.id]);
      return res.status(200).json(vue(u.rows[0]));
    }
    if (b.action === 'non') {
      if (!['verification', 'comprise', 'prise_en_charge'].includes(r.statut))
        return res.status(409).json({ erreur: 'Cette question ne peut plus être précisée.' });
      if (r.tours_verification >= 2) {
        const u = await p.query(
          `UPDATE questions SET statut = 'sans_suite', maj_le = now() WHERE id = $1 RETURNING *`, [r.id]);
        return res.status(200).json(Object.assign(vue(u.rows[0]), {
          message: 'Après deux échanges, la question reste mal comprise. Posez-en une nouvelle, plus précise.' }));
      }
      const precision = L.nettoyer(b.precision);
      const err = L.verifierTexte(precision);
      if (err) return res.status(400).json({ erreur: err });
      const u = await p.query(
        `UPDATE questions SET precisions = precisions || to_jsonb($2::text), statut = 'nouvelle',
           texte_valide = NULL, valide_le = NULL, echeance = NULL, comprehension_proposee = NULL, maj_le = now()
         WHERE id = $1 RETURNING *`, [r.id, precision]);
      return res.status(200).json(vue(u.rows[0]));
    }
    res.status(400).json({ erreur: 'Action inconnue.' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ erreur: 'Service momentanément indisponible.' });
  }
};
