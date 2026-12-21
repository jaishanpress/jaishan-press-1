export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate, no-cache');
  const id = req.query.id || '';
  const SITE = 'https://jaishan-press-1.vercel.app';
  let title = 'جيشان برس | JAISHAN PRESS';
  let desc = 'صوت الجنوب يصل للعالم - أخبار الجنوب واليمن والعالم';
  let image = 'https://i.postimg.cc/XJ68Ctsn/IMG-20261216-WA0125%282%29.jpg';
  let author = 'جيشان برس';
  if (id) {
    try {
      const r = await fetch(`https://jaishan-press-4349a-default-rtdb.firebaseio.com/news/${id}.json`);
      const n = await r.json();
      if (n && n.title) {
        title = n.title;
        desc = (n.text || '').substring(0, 150);
        if (n.image && typeof n.image === 'string' && n.image.startsWith('http')) {
          image = n.image;
        }
        if (n.author) author = n.author;
      }
    } catch (e) {}
  }
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const url = SITE + '/api/og?id=' + id;
  const go = SITE + '/?id=' + id;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${esc(title)}</title><meta property="og:type" content="article"><meta property="og:site_name" content="جيشان برس"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)} - ✍️ ${esc(author)}"><meta property="og:image" content="${esc(image)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:url" content="${esc(url)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${esc(image)}"><meta http-equiv="refresh" content="1;url=${go}"></head><body style="font-family:system-ui;text-align:center;padding:40px"><h2>جاري فتح الخبر...</h2><a href="${go}">اضغط هنا إذا لم يفتح تلقائياً</a><script>setTimeout(()=>{location.href="${go}";},500);</script></body></html>`);
}
