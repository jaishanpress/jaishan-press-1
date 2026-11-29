export default async function handler(req, res) {
  const id = req.query.id || '';
  const base = 'https://jaishan-press-1.vercel.app';
  let title = 'جيشان برس | JAISHAN PRESS';
  let desc = 'صوت الجنوب يصل للعالم - أخبار الجنوب والعالم';
  let image = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800';
  try {
    if (id) {
      const r = await fetch(`https://jaishan-press-4349a-default-rtdb.firebaseio.com/news/${id}.json`);
      const n = await r.json();
      if (n) {
        title = n.title || title;
        desc = (n.text || '').substring(0, 150);
        if (n.image) image = n.image;
      }
    }
  } catch (e) {}
  const esc = (s) => String(s).replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>${esc(title)}</title><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${esc(image)}"><meta property="og:type" content="article"><meta property="og:url" content="${base}/api/article?id=${id}"><meta name="twitter:card" content="summary_large_image"><meta http-equiv="refresh" content="0;url=${base}/?id=${id}"></head><body><p>جاري فتح الخبر...</p><script>location.href="${base}/?id=${id}";</script></body></html>`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(html);
}
