export default async function handler(req, res) {
  const id = req.query.id || '';
  const base = 'https://jaishan-press-1.vercel.app';
  let title = 'جيشان برس | JAISHAN PRESS';
  let desc = 'صوت الجنوب يصل للعالم - أخبار الجنوب والعالم';
  let image = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80';
  try {
    if (id) {
      const r = await fetch(`https://jaishan-press-4349a-default-rtdb.firebaseio.com/news/${encodeURIComponent(id)}.json`);
      const n = await r.json();
      if (n && !n.error) {
        if (n.title) title = n.title;
        const t = (n.text || n.desc || n.description || '').trim();
        if (t) desc = t.substring(0, 150);
        if (n.image && n.image.startsWith('http')) image = n.image;
      }
    }
  } catch (e) {}
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const pageUrl = `${base}/?id=${encodeURIComponent(id)}`;
  const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>${esc(title)}</title><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${esc(image)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:type" content="article"><meta property="og:url" content="${esc(pageUrl)}"><meta property="og:site_name" content="جيشان برس"><meta property="og:locale" content="ar_AR"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${esc(image)}"><meta http-equiv="refresh" content="0;url=${pageUrl}"></head><body><p>جاري فتح الخبر...</p><script>location.href="${pageUrl}";</script></body></html>`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.status(200).send(html);
}
