// /api/stats — contatore onesto delle trasmutazioni riuscite.
// GET  -> { ok: true, n }  (oppure { ok: false } se Supabase non è configurato o non risponde)
// POST -> incrementa di 1 e restituisce { ok: true, n }  (solo stessa origine)
// Richiede una tabella `vb_stats` e la funzione `vb_bump` su Supabase: vedi README.
const { json, sameOrigin, supabaseConfigured, supabase } = require('./_lib');
const ID = 'trasmutazioni';

async function readN() {
  const rows = await supabase('vb_stats?id=eq.' + ID + '&select=n', { method: 'GET' });
  const row = Array.isArray(rows) ? rows[0] : rows;
  const n = row && Number(row.n);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}

function pickN(r) {
  if (typeof r === 'number') return r;
  if (Array.isArray(r) && r.length) return typeof r[0] === 'number' ? r[0] : r[0] && r[0].vb_bump;
  if (r && typeof r === 'object' && 'vb_bump' in r) return r.vb_bump;
  return NaN;
}

module.exports = async (req, res) => {
  if (req.method === 'GET' || req.method === 'HEAD') {
    if (!supabaseConfigured()) return json(res, 200, { ok: false });
    try {
      const n = await readN();
      return json(res, 200, { ok: true, n });
    } catch (e) {
      return json(res, 200, { ok: false });
    }
  }
  if (req.method !== 'POST') {
    res.setHeader('allow', 'GET, POST');
    return json(res, 405, { ok: false });
  }
  if (!sameOrigin(req)) return json(res, 403, { ok: false });
  if (!supabaseConfigured()) return json(res, 200, { ok: false });
  try {
    const r = await supabase('rpc/vb_bump', { method: 'POST', body: { p_id: ID } });
    let n = Number(pickN(r));
    if (!Number.isFinite(n) || n < 1) n = await readN();
    if (!Number.isFinite(n) || n < 1) return json(res, 200, { ok: false });
    return json(res, 200, { ok: true, n: Math.floor(n) });
  } catch (e) {
    return json(res, 200, { ok: false });
  }
};
