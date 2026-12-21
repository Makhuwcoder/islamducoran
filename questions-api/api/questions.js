// POST /api/questions : envoi d'une question. Renvoie un code de suivi (affiché une seule fois).
const L = require('./_lib');
const { prevenir } = require('./_notify');

async function turnstileOk(token, ip) {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) return true; // non configuré : seuls le champ piège et la limite jouent
  if (!token) return false;
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token, remoteip: ip })
    });
    return !!(await r.json()).success;
  } catch (e) { return false; }
}

module.exports = async (req, res) => {
  if (L.cors(req, res)) return;
  if (req.method !== 'POST') return res.status(405).json({ erreur: 'Méthode non autorisée' });
  try {
    const b = await L.corps(req);
    if (b.site) return res.status(200).json({ code: 'XXXX-XXXX-XXXX' }); // champ piège rempli : on fait semblant
    const texte = L.nettoyer(b.texte);
    const err = L.verifierTexte(texte);
    if (err) return res.status(400).json({ erreur: err });
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    if (!(await turnstileOk(b['cf-turnstile-response'], ip)))
      return res.status(400).json({ erreur: 'Le contrôle anti-robot a échoué. Rechargez la page et réessayez.' });
    if (await L.limite(req, 3))
      return res.status(429).json({ erreur: 'Trois questions par jour au maximum. Revenez demain, in shā’ Allāh.' });
    const p = await L.ensure();
    const refo = /^[a-z0-9-]{1,80}$/.test(b.reformulation_de || '') ? b.reformulation_de : null;
    for (let i = 0; i < 5; i++) {
      const code = L.newCode();
      try {
        await p.query(
          `INSERT INTO questions (code_hash, texte_lecteur, reformulation_de) VALUES ($1,$2,$3)`,
          [L.codeHash(code), texte, refo]);
        try { await prevenir(texte); } catch (e) { console.error('notification', e.message); }
        return res.status(201).json({ code: L.fmtCode(code) });
      } catch (e) { if (e.code !== '23505') throw e; }
    }
    res.status(500).json({ erreur: 'Impossible de créer la question, réessayez.' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ erreur: 'Service momentanément indisponible.' });
  }
};
