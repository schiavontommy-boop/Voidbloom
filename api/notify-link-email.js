const { json, body, sameOrigin, resendConfigured, sendEmail } = require('./_lib');

function esc(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

module.exports = async (req, res) => {
  if (!sameOrigin(req)) return json(res, 403, { error: 'origin' });
  if (req.method !== 'POST') return json(res, 405, { error: 'method' });

  const b = await body(req);
  const email = String(b.email || '').toLowerCase().trim().slice(0, 200);
  const pageUrl = String(b.url || '').trim().slice(0, 500);
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return json(res, 400, { error: 'email', detail: 'email non valida' });
  }

  if (!resendConfigured()) {
    return json(res, 200, { ok: true, notified: false, reason: 'resend_non_configurato' });
  }

  const notifyTo = process.env.NOTIFY_EMAIL || 'schiavontommy@gmail.com';
  const from = process.env.FEEDBACK_FROM || 'VOIDBLOOM <onboarding@resend.dev>';
  const when = new Date().toLocaleString('it-IT', { timeZone: 'Europe/Rome' });
  const safeEmail = esc(email);
  const safeUrl = esc(pageUrl);

  const replySubject = 'VOIDBLOOM — il tuo link';
  const replyBody = "Ciao! Questo è il link a VOIDBLOOM. Scrivi un'idea e l'AI la trasforma in nome, testi di vendita, offerta e post social, pronti da usare. Funziona nel browser, anche senza installare nulla." + (pageUrl ? '\n' + pageUrl : '');
  const mailtoUrl = 'mailto:' + encodeURIComponent(email).replace(/%40/g, '@')
    + '?subject=' + encodeURIComponent(replySubject)
    + '&body=' + encodeURIComponent(replyBody);
  const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1'
    + '&to=' + encodeURIComponent(email)
    + '&su=' + encodeURIComponent(replySubject)
    + '&body=' + encodeURIComponent(replyBody);

  const subject = 'VOIDBLOOM: richiesta link email da ' + email;
  const text = [
    'Ciao Tommaso,',
    '',
    'Qualcuno ha usato il modulo "Mandati il link" nella sezione "Come preferisci. Anche senza app." della landing page.',
    '',
    'Email inserita: ' + email,
    'Data/ora: ' + when,
    pageUrl ? 'Pagina: ' + pageUrl : '',
    '',
    'Apri in Gmail (testo già pronto): ' + gmailUrl,
    'Apri nell\'app Mail (testo già pronto): ' + mailtoUrl
  ].filter(Boolean).join('\n');

  const html = [
    '<div style="font-family:system-ui,-apple-system,sans-serif;line-height:1.5;color:#111">',
    '<h2 style="margin:0 0 12px">Nuova richiesta link su VOIDBLOOM</h2>',
    '<p>Qualcuno ha inserito la propria email nella sezione <strong>Come preferisci. Anche senza app.</strong> e ha premuto <em>Invia via email</em>.</p>',
    '<p><strong>Email:</strong> <a href="' + esc(mailtoUrl) + '">' + safeEmail + '</a><br>',
    '<strong>Data/ora:</strong> ' + esc(when) + (safeUrl ? '<br><strong>Pagina:</strong> ' + safeUrl : '') + '</p>',
    '<p style="margin:16px 0">',
    '<a href="' + esc(gmailUrl) + '" style="display:inline-block;padding:10px 16px;background:#111;color:#fff;text-decoration:none;border-radius:6px;margin-right:8px">Apri in Gmail (testo già pronto)</a> ',
    '<a href="' + esc(mailtoUrl) + '" style="display:inline-block;padding:10px 16px;border:1px solid #111;color:#111;text-decoration:none;border-radius:6px">Apri in Mail (Apple)</a>',
    '</p>',
    '</div>'
  ].join('');

  try {
    await sendEmail({ from, to: notifyTo, subject, html, text });
    return json(res, 200, { ok: true, notified: true });
  } catch (e) {
    return json(res, 500, { error: 'send', detail: (e && e.message) || 'invio fallito' });
  }
};
