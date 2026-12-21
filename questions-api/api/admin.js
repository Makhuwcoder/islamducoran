// Espace d'administration (Makhuw 1 et Makhuw 2). Authentification : en-tête x-admin-key.
const crypto = require('crypto');
const L = require('./_lib');

function qui(req) {
  const k = String(req.headers['x-admin-key'] || '');
  if (!k) return null;
  const liste = [[process.env.ADMIN_KEY_1, process.env.ADMIN_NAME_1 || 'Makhuw 1'],
                 [process.env.ADMIN_KEY_2, process.env.ADMIN_NAME_2 || 'Makhuw 2']];
  for (const [cle, nom] of liste) {
    if (!cle) continue;
    const a = Buffer.from(k), b = Buffer.from(cle);
    if (a.length === b.length && crypto.timingSafeEqual(a, b)) return nom;
  }
  return null;
}
const MOTIFS = ['personnelle', 'polemique', 'injurieuse', 'autre'];

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const nom = qui(req);
    if (!nom) { await new Promise(r => setTimeout(r, 400)); return res.status(401).json({ erreur: 'Clé invalide.' }); }
    const p = await L.ensure();

    if (req.method === 'GET') {
      await p.query(`UPDATE questions SET statut = 'sans_suite', maj_le = now()
                     WHERE statut = 'verification' AND maj_le < now() - interval '14 days'`);
      const st = req.query.statut;
      const r = st
        ? await p.query(`SELECT * FROM questions WHERE statut = $1 ORDER BY echeance NULLS LAST, recu_le LIMIT 200`, [st])
        : await p.query(`SELECT * FROM questions WHERE statut NOT IN ('publiee','doublon','refusee','sans_suite')
                         ORDER BY echeance NULLS LAST, recu_le LIMIT 200`);
      const comptes = await p.query(`SELECT statut, count(*)::int AS n FROM questions GROUP BY statut`);
      const rows = r.rows.map(x => { delete x.code_hash; return x; });
      return res.status(200).json({ moi: nom, questions: rows, comptes: comptes.rows });
    }
    if (req.method !== 'POST') return res.status(405).json({ erreur: 'Méthode non autorisée' });

    const b = await L.corps(req);
    const q = await p.query('SELECT * FROM questions WHERE id = $1', [b.id]);
    if (!q.rows.length) return res.status(404).json({ erreur: 'Question introuvable.' });
    const r = q.rows[0];
    const prec = r.precisions || [];
    const courant = prec.length ? prec[prec.length - 1] : r.texte_lecteur;
    let sql, args;

    switch (b.action) {
      case 'comprise': // question claire : pas de reformulation nécessaire
        sql = `UPDATE questions SET texte_valide = $2, statut = 'comprise', valide_le = now(),
               echeance = now() + interval '7 days', maj_le = now() WHERE id = $1 RETURNING *`;
        args = [r.id, courant]; break;
      case 'proposer': {
        const t = L.nettoyer(b.texte);
        const err = L.verifierTexte(t, 20, 400);
        if (err) return res.status(400).json({ erreur: err });
        if (r.tours_verification >= 2) return res.status(409).json({ erreur: 'Deux tours déjà effectués : classez sans suite ou refusez.' });
        sql = `UPDATE questions SET comprehension_proposee = $2, statut = 'verification',
               tours_verification = tours_verification + 1, maj_le = now() WHERE id = $1 RETURNING *`;
        args = [r.id, t]; break;
      }
      case 'prendre':
        if (r.statut !== 'comprise') return res.status(409).json({ erreur: 'Seule une question comprise peut être prise en charge.' });
        sql = `UPDATE questions SET statut = 'prise_en_charge', redacteur = $2, maj_le = now() WHERE id = $1 RETURNING *`;
        args = [r.id, nom]; break;
      case 'doublon':
        if (!/^[a-z0-9-]{1,80}$/.test(b.slug || '')) return res.status(400).json({ erreur: 'Identifiant de réponse invalide.' });
        sql = `UPDATE questions SET statut = 'doublon', doublon_de = $2, maj_le = now() WHERE id = $1 RETURNING *`;
        args = [r.id, b.slug]; break;
      case 'refuser':
        if (!MOTIFS.includes(b.motif)) return res.status(400).json({ erreur: 'Motif invalide.' });
        sql = `UPDATE questions SET statut = 'refusee', motif_refus = $2, maj_le = now() WHERE id = $1 RETURNING *`;
        args = [r.id, b.motif]; break;
      case 'sans_suite':
        sql = `UPDATE questions SET statut = 'sans_suite', maj_le = now() WHERE id = $1 RETURNING *`;
        args = [r.id]; break;
      case 'note':
        sql = `UPDATE questions SET note = $2, maj_le = now() WHERE id = $1 RETURNING *`;
        args = [r.id, String(b.note || '').slice(0, 2000)]; break;
      default: return res.status(400).json({ erreur: 'Action inconnue.' });
    }
    const u = await p.query(sql, args);
    delete u.rows[0].code_hash;
    res.status(200).json(u.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ erreur: 'Erreur du service.' });
  }
};
