// POST /api/difficultes : l'agent de débat signale un argument sur lequel il est en difficulté.
// Aucune information sur le lecteur n'est conservée. L'agent ne relit jamais ces signalements :
// ils servent à l'équipe pour écrire de nouvelles réfutations dans les fiches du site.
const L = require('./_lib');
const { alerter } = require('./_notify');

const net = (t, n) => String(t || '').replace(/[\u0000-\u0008\u000b-\u001f\u007f<>]/g, ' ').trim().slice(0, n);

module.exports = async (req, res) => {
  if (L.cors(req, res)) return;
  if (req.method !== 'POST') return res.status(405).json({ erreur: 'Méthode non autorisée' });
  if (!req.headers.origin) return res.status(403).json({ erreur: 'Origine non autorisée' });
  try {
    const b = await L.corps(req);
    const argument = net(b.argument, 3000), reponse = net(b.reponse, 8000), motif = net(b.motif, 300);
    if (argument.length < 10 || !motif) return res.status(400).json({ erreur: 'Signalement incomplet.' });
    if (await L.limite(req, 5, 'difficulte')) return res.status(429).json({ erreur: 'Limite atteinte.' });
    const p = await L.ensure();
    const cle = L.sha(argument.toLowerCase().replace(/\s+/g, ' '));
    const r = await p.query(
      `INSERT INTO difficultes (cle, argument, reponse, motif) VALUES ($1,$2,$3,$4)
       ON CONFLICT (cle) DO UPDATE SET n = difficultes.n + 1, maj_le = now() RETURNING n`,
      [cle, argument, reponse, motif]);
    // Un seul e-mail par argument, et 30 au plus par jour.
    if (r.rows[0].n === 1) {
      const j = await p.query(`SELECT count(*)::int AS n FROM difficultes WHERE recu_le > $1`, [new Date(Date.now() - 86400000)]);
      if (j.rows[0].n <= 30) {
        try {
          await alerter('Débat : l’agent est en difficulté',
            'Motif : ' + motif + '\n\nArgument reçu :\n' + argument + '\n\nRéponse de l’agent :\n' + reponse +
            '\n\nUne fois la réfutation intégrée dans une fiche ou une étude, l’agent la trouvera après la publication' +
            ' (au plus tard le lendemain pour un sous-domaine).\n');
        } catch (e) { console.error('notification', e.message); }
      }
    }
    res.status(201).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ erreur: 'Service momentanément indisponible.' });
  }
};
