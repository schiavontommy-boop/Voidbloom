// Unifica plan.js + portal.js + cancel.js per restare sotto il limite di 12 Serverless Functions del piano Hobby.
// I path originali /api/plan, /api/portal, /api/cancel continuano a funzionare grazie ai rewrite in vercel.json.
const { OKID, SID, json, body, query, stripe, sessionsFor, summarize, activeSubs, sameOrigin, supabase, supabaseConfigured } = require('./_lib');

module.exports = async (req, res) => {
  const q = query(req);
  const action = q.get('__action') || '';

  // ---------- /api/plan (GET) ----------
  if (action === 'plan') {
    if (req.method !== 'GET') return json(res, 405, { error: 'method' });
    const uid = q.get('uid') || '';
    if (!OKID.test(uid)) return json(res, 200, { plan: 'seed', period: null, sids: [] });
    const sids = (q.get('sid') || '').split(',').map(x => x.trim()).filter(x => SID.test(x));
    const search = q.get('search') === '1';
    if (!sids.length && !search) return json(res, 200, { plan: 'seed', period: null, sids: [] });
    try {
      const sessions = await sessionsFor(uid, sids, search);
      const sum = summarize(sessions);
      const out = { plan: sum.plan, period: sum.period, sids: sum.sids };
      if (q.get('diag') === '1') out.diag = { sessioni: sessions.length, modalita: (process.env.STRIPE_SECRET_KEY || '').startsWith('sk_live') ? 'live' : 'test' };
      return json(res, 200, out);
    } catch (e) {
      if (e.config) return json(res, 500, { error: 'config' });
      return json(res, 502, { error: 'upstream' });
    }
  }

  // ---------- /api/portal (POST) ----------
  if (action === 'portal') {
    if (!sameOrigin(req)) return json(res, 403, { error: 'origin' });
    if (req.method !== 'POST') return json(res, 405, { error: 'method' });
    const b = await body(req);
    const uid = String(b.uid || '');
    if (!OKID.test(uid)) return json(res, 400, { error: 'uid' });
    const sids = String(b.sid || '').split(',').map(x => x.trim()).filter(x => SID.test(x));
    try {
      const sum = summarize(await sessionsFor(uid, sids, true));
      if (!sum.customer) return json(res, 404, { error: 'nocustomer' });
      const site = (process.env.SITE_URL || ('https://' + req.headers.host)).replace(/\/$/, '');
      const p = await stripe('/billing_portal/sessions', { form: { customer: sum.customer, return_url: site + '/' } });
      return json(res, 200, { url: p.url });
    } catch (e) {
      if (e.config) return json(res, 500, { error: 'config' });
      return json(res, 502, { error: 'upstream' });
    }
  }

  // ---------- /api/cancel (POST) ----------
  if (action === 'cancel') {
    if (!sameOrigin(req)) return json(res, 403, { error: 'origin' });
    if (req.method !== 'POST') return json(res, 405, { error: 'method' });
    const b = await body(req);
    const uid = String(b.uid || '');
    if (!OKID.test(uid)) return json(res, 400, { error: 'uid', detail: 'identificativo non valido' });
    const sids = String(b.sid || '').split(',').map(x => x.trim()).filter(x => SID.test(x));
    try {
      const subs = activeSubs(await sessionsFor(uid, sids, true));
      let done = 0;
      for (const id of subs) { await stripe('/subscriptions/' + id, { method: 'DELETE' }); done++; }
      return json(res, 200, { ok: true, canceled: done });
    } catch (e) {
      if (e.config) return json(res, 500, { error: 'config', detail: 'manca STRIPE_SECRET_KEY sul server' });
      return json(res, 502, { error: 'upstream', detail: String(e.message || 'errore Stripe').slice(0, 160) });
    }
  }

  // ---------- /api/delete-account (POST) ----------
  if (action === 'delete_account') {
    if (!sameOrigin(req)) return json(res, 403, { error: 'origin' });
    if (req.method !== 'POST') return json(res, 405, { error: 'method' });
    const b = await body(req);
    const uid = String(b.uid || '');
    if (!OKID.test(uid)) return json(res, 400, { error: 'uid', detail: 'identificativo non valido' });
    const sids = String(b.sid || '').split(',').map(x => x.trim()).filter(x => SID.test(x));
    let canceled = 0;
    let deleted = false;
    try {
      if (process.env.STRIPE_SECRET_KEY) {
        const subs = activeSubs(await sessionsFor(uid, sids, true));
        for (const id of subs) {
          await stripe('/subscriptions/' + id, { method: 'DELETE' });
          canceled++;
        }
      }
      if (supabaseConfigured()) {
        await supabase('utenti?uid=eq.' + encodeURIComponent(uid), { method: 'DELETE' });
        deleted = true;
      }
      return json(res, 200, { ok: true, canceled, deleted });
    } catch (e) {
      if (e.config) return json(res, 500, { error: 'config', detail: 'configurazione server incompleta' });
      return json(res, 502, { error: 'upstream', detail: String(e.message || 'errore eliminazione').slice(0, 160) });
    }
  }

  return json(res, 404, { error: 'unknown_action', detail: 'usa i path /api/plan, /api/portal, /api/cancel o /api/delete-account' });
};
