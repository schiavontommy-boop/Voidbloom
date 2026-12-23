// api/github.js — Accesso con GitHub (OAuth code flow), parallelo a api/google.js
// Variabili Vercel: GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, UID_SALT (o STRIPE_SECRET_KEY)
// In GitHub → Settings → Developer settings → OAuth Apps:
//   Authorization callback URL = https://TUODOMINIO/api/github
const crypto = require('crypto');
const { json, upsertUser } = require('./_lib');

function base(req) {
  const proto = String(req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  return proto + '://' + host;
}

function redirect(res, url) {
  res.statusCode = 302;
  res.setHeader('Location', url);
  res.setHeader('cache-control', 'no-store');
  res.end();
}

function query(req) {
  try { return new URL(req.url, 'http://x').searchParams; } catch (e) { return new URLSearchParams(); }
}

module.exports = async (req, res) => {
  if (req.method !== 'GET') return json(res, 405, { error: 'method' });

  const cid = process.env.GITHUB_CLIENT_ID;
  const secret = process.env.GITHUB_CLIENT_SECRET;
  const salt = process.env.UID_SALT || process.env.STRIPE_SECRET_KEY;
  const site = base(req);
  const fail = (msg) => redirect(res, site + '/?auth=github&error=' + encodeURIComponent(String(msg || 'errore').slice(0, 80)));

  if (!cid || !secret) return fail('manca GITHUB_CLIENT_ID o GITHUB_CLIENT_SECRET sul server');
  if (!salt) return fail('manca UID_SALT sul server');

  const q = query(req);
  if (q.get('error')) return fail(q.get('error_description') || q.get('error'));

  const code = q.get('code');
  const state = q.get('state') || '';
  if (!code || typeof code !== 'string' || code.length < 8 || code.length > 200) {
    return fail('codice OAuth mancante o non valido');
  }

  try {
    // 1) Scambio code → access_token
    const tr = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { accept: 'application/json', 'content-type': 'application/json' },
      body: JSON.stringify({
        client_id: cid,
        client_secret: secret,
        code,
        redirect_uri: site + '/api/github',
      }),
    });
    const tj = await tr.json().catch(() => ({}));
    if (!tr.ok || !tj.access_token) {
      return fail((tj.error_description || tj.error || 'token rifiutato da GitHub').slice(0, 80));
    }

    // 2) Profilo utente
    const ur = await fetch('https://api.github.com/user', {
      headers: {
        authorization: 'Bearer ' + tj.access_token,
        accept: 'application/vnd.github+json',
        'user-agent': 'VOIDBLOOM',
      },
    });
    const u = await ur.json().catch(() => ({}));
    if (!ur.ok || !u.id) return fail('impossibile leggere il profilo GitHub');

    // 3) Email (scope user:email): preferisci quella primaria verificata
    let email = (typeof u.email === 'string' && u.email.includes('@')) ? u.email : null;
    if (!email) {
      try {
        const er = await fetch('https://api.github.com/user/emails', {
          headers: {
            authorization: 'Bearer ' + tj.access_token,
            accept: 'application/vnd.github+json',
            'user-agent': 'VOIDBLOOM',
          },
        });
        const emails = await er.json().catch(() => []);
        if (Array.isArray(emails)) {
          const primary = emails.find(e => e && e.primary && e.verified && e.email) ||
            emails.find(e => e && e.verified && e.email) ||
            emails.find(e => e && e.email);
          if (primary) email = primary.email;
        }
      } catch (e) { /* email opzionale */ }
    }

    const name = (u.name || u.login || '').trim().slice(0, 80);
    // uid deterministico (stesso schema di Google/email): prefisso + HMAC
    const uid = 'h' + crypto.createHmac('sha256', salt).update('github:' + String(u.id)).digest('hex').slice(0, 40);

    if (email) {
      try { await upsertUser({ email, name, uid, source: 'github' }); } catch (e) { console.error('github upsert', e); }
    }

    // 4) Torna al sito: il client consuma i parametri e pulisce l'URL
    const params = new URLSearchParams({
      auth: 'github',
      uid,
      name: name || '',
      state: state.slice(0, 64),
    });
    return redirect(res, site + '/?' + params.toString());
  } catch (e) {
    console.error('github oauth', e && e.message);
    return fail('impossibile contattare GitHub dal server');
  }
};
