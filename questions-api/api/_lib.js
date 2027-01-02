// Utilitaires communs : base Postgres, CORS, validation, empreintes.
const { Pool } = require('pg');
const crypto = require('crypto');

const ORIGINS = ['https://islamducoran.fr', 'https://www.islamducoran.fr']
  .concat((process.env.EXTRA_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean));

const SCHEMA = `
CREATE TABLE IF NOT EXISTS questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recu_le timestamptz NOT NULL DEFAULT now(),
  code_hash text UNIQUE NOT NULL,
  texte_lecteur text NOT NULL,
  precisions jsonb NOT NULL DEFAULT '[]'::jsonb,
  comprehension_proposee text,
  texte_valide text,
  valide_le timestamptz,
  echeance timestamptz,
  tours_verification int NOT NULL DEFAULT 0,
  statut text NOT NULL DEFAULT 'nouvelle',
  categorie text,
  motif_refus text,
  doublon_de text,
  reformulation_de text,
  redacteur text,
  relecteur text,
  slug_publie text,
  note text,
  maj_le timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE questions ADD COLUMN IF NOT EXISTS reponse text;
ALTER TABLE questions ADD COLUMN IF NOT EXISTS reponse_le timestamptz;
ALTER TABLE questions ADD COLUMN IF NOT EXISTS publie_le timestamptz;
CREATE INDEX IF NOT EXISTS questions_statut_echeance ON questions (statut, echeance);
CREATE TABLE IF NOT EXISTS difficultes (
  cle text PRIMARY KEY,
  recu_le timestamptz NOT NULL DEFAULT now(),
  maj_le timestamptz NOT NULL DEFAULT now(),
  argument text NOT NULL,
  reponse text NOT NULL,
  motif text NOT NULL,
  n int NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS limites (
  cle text PRIMARY KEY,
  n int NOT NULL DEFAULT 0,
  jour date NOT NULL DEFAULT current_date
);`;

let pool, ready;
function db() {
  if (!pool) {
    const cs = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!cs) throw new Error('DATABASE_URL manquant');
    pool = new Pool({ connectionString: cs, ssl: { rejectUnauthorized: false }, max: 3 });
  }
  return pool;
}
async function ensure() {
  if (!ready) ready = db().query(SCHEMA).catch(e => { ready = null; throw e; });
  await ready;
  return db();
}

function cors(req, res) {
  const o = req.headers.origin;
  if (o && ORIGINS.includes(o)) res.setHeader('Access-Control-Allow-Origin', o);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.status(204).end(); return true; }
  if (o && !ORIGINS.includes(o)) { res.status(403).json({ erreur: 'Origine non autorisée' }); return true; }
  return false;
}

const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function newCode() {
  const b = crypto.randomBytes(12);
  let s = '';
  for (let i = 0; i < 12; i++) s += ALPHA[b[i] % ALPHA.length];
  return s;
}
const fmtCode = c => c.replace(/(.{4})(?=.)/g, '$1-');
const normCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const codeHash = c => sha('code:' + (process.env.CODE_PEPPER || '') + normCode(c));

function clientIp(req) {
  return String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
}
// Empreinte d'adresse à sel quotidien : jamais l'adresse elle-même, valable 1 jour.
async function limite(req, max, usage = '') {
  const p = await ensure();
  const jour = new Date().toISOString().slice(0, 10);
  const cle = sha(usage + 'ip:' + jour + ':' + (process.env.RATE_SALT || 'sel') + ':' + clientIp(req));
  const r = await p.query(
    `INSERT INTO limites (cle, n) VALUES ($1, 1)
     ON CONFLICT (cle) DO UPDATE SET n = limites.n + 1 RETURNING n`, [cle]);
  p.query(`DELETE FROM limites WHERE jour < current_date - 1`).catch(() => {});
  return r.rows[0].n > max;
}

// Texte de question : 20 à 300 caractères, sans lien, une seule interrogation.
function nettoyer(t) {
  return String(t || '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim();
}
function verifierTexte(t, min = 20, max = 300) {
  if (t.length < min) return 'La question doit contenir au moins ' + min + ' caractères.';
  if (t.length > max) return 'La question ne doit pas dépasser ' + max + ' caractères.';
  if (/(https?:\/\/|www\.|\S+@\S+\.\S+)/i.test(t)) return 'Merci de ne mettre ni lien ni adresse e-mail.';
  if ((t.match(/[?؟]/g) || []).length > 1) return 'Une seule question par envoi, s’il vous plaît.';
  return null;
}

async function corps(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch (e) { return {}; }
}

const CATEGORIES = {
  methode: 'Méthode et sources', traduction: 'Traduction et vocabulaire', croyance: 'Croyance',
  prescriptions: 'Prescriptions du Coran', quotidien: 'Vie quotidienne', site: 'À propos du site'
};
const SLUGS_RESERVES = ['suivi', 'non-retenues', 'index'];

const LABELS = {
  nouvelle: 'Reçue : l’équipe va la lire',
  verification: 'Votre confirmation est attendue',
  comprise: 'Question comprise : en cours de traitement',
  prise_en_charge: 'Réponse en préparation',
  redigee: 'Réponse en relecture',
  relue: 'Réponse en relecture',
  publiee: 'Réponse publiée',
  doublon: 'Une réponse existe déjà',
  refusee: 'Question non retenue',
  sans_suite: 'Classée sans suite'
};

module.exports = { ensure, cors, sha, newCode, fmtCode, normCode, codeHash, limite, nettoyer,
  verifierTexte, corps, LABELS, CATEGORIES, SLUGS_RESERVES };
