// /robots.txt e /sitemap.xml (via rewrite in vercel.json)
// Unifica robots.js + sitemap.js per restare sotto il limite di 12 Serverless Functions del piano Hobby.
const base = req => (String(req.headers["x-forwarded-proto"] || "https").split(",")[0] + "://" + req.headers.host);

module.exports = (req, res) => {
  const q = (() => { try { return new URL(req.url, 'http://x').searchParams; } catch (e) { return new URLSearchParams(); } })();
  const type = q.get('type') || '';

  if (type === 'sitemap') {
    const b = base(req), today = new Date().toISOString().slice(0, 10);
    const urls = [['/', '1.0'], ['/note-legali.html', '0.4'], ['/termini.html', '0.4'], ['/privacy.html', '0.4'], ['/scelte-privacy.html', '0.3'], ['/sicurezza.html', '0.3'], ['/sub-responsabili.html', '0.3'], ['/note-legali-en.html', '0.3'], ['/termini-en.html', '0.3'], ['/privacy-en.html', '0.3'], ['/scelte-privacy-en.html', '0.2'], ['/sicurezza-en.html', '0.2'], ['/sub-responsabili-en.html', '0.2']];
    res.setHeader('content-type', 'application/xml; charset=utf-8');
    res.setHeader('cache-control', 'public, max-age=3600');
    res.end('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.map(([u, p]) => '  <url><loc>' + b + u + '</loc><lastmod>' + today + '</lastmod><priority>' + p + '</priority></url>').join('\n') + '\n</urlset>\n');
    return;
  }

  // default e type=robots
  res.setHeader('content-type', 'text/plain; charset=utf-8');
  res.setHeader('cache-control', 'public, max-age=3600');
  res.end('User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /diagnosi.html\n\nSitemap: ' + base(req) + '/sitemap.xml\n');
};
