// Alerte par e-mail à chaque nouvelle question (Makhuw 1 et Makhuw 2).
// Variables : SMTP_USER, SMTP_PASS (mot de passe d'application), NOTIFY_EMAIL_1, NOTIFY_EMAIL_2.
// Le message ne contient ni code de suivi ni aucune information sur le lecteur.
const nodemailer = require('nodemailer');

async function prevenir(texte) {
  const dest = [process.env.NOTIFY_EMAIL_1, process.env.NOTIFY_EMAIL_2].filter(Boolean);
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !dest.length) return false;
  const t = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com', port: 465, secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 5000, socketTimeout: 8000
  });
  const base = process.env.ADMIN_URL || '';
  await Promise.allSettled(dest.map(a => t.sendMail({
    from: '"islamducoran.fr · Questions" <' + process.env.SMTP_USER + '>',
    to: a,
    subject: 'Nouvelle question reçue',
    text: 'Une nouvelle question vient d’arriver :\n\n« ' + texte + ' »\n\n' +
      'Ouvrez l’espace d’administration pour la lire et vérifier qu’elle est bien comprise' +
      (base ? ' : ' + base : '.') + '\n'
  })));
  return true;
}
async function alerter(sujet, texte) {
  const dest = [process.env.NOTIFY_EMAIL_1, process.env.NOTIFY_EMAIL_2].filter(Boolean);
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !dest.length) {
    console.error('notification : e-mail non configuré'); return false;
  }
  const t = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com', port: 465, secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 5000, socketTimeout: 8000
  });
  const r = await Promise.allSettled(dest.map(a => t.sendMail({
    from: '"islamducoran.fr · Débats" <' + process.env.SMTP_USER + '>', to: a, subject: sujet, text: texte
  })));
  r.filter(x => x.status === 'rejected').forEach(x => console.error('notification', x.reason.message));
  return r.some(x => x.status === 'fulfilled');
}
module.exports = { prevenir, alerter };
