const { json } = require('./_lib');
// WHATSAPP_NUMBER (solo cifre con prefisso, es. 393331234567): se impostato compare il pulsante WhatsApp nel sito.
// GITHUB_CLIENT_ID è pubblico (non è un segreto); il secret resta solo sul server.
module.exports = (req, res) => json(res, 200, {
  googleClientId: process.env.GOOGLE_CLIENT_ID || '',
  githubClientId: process.env.GITHUB_CLIENT_ID || '',
  whatsapp: (process.env.WHATSAPP_NUMBER || '').replace(/\D/g, ''),
});
