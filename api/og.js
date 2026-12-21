export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate, no-cache');
  const id = req.query.id || '';
  const SITE = 'https://jaishan-press-1.vercel.app';
  let title = 'جيشان برس | JAISHAN PRESS';
  let desc = 'صوت الجنوب يصل للعالم - أخبار الجنوب والعرب والعالم';
  let image = SITE + '/logo.png';
  let author = 'جيشان برس';
  if (id) {
    try {
      let n = null;
      let r = await fetch('https://jaishan-press-4349a-default-rtdb.firebaseio.com/news/' + id + '.json');
      n = await r.json();
      if (!n || !n.title) {
        let r2 = await fetch('https://jaishan-press-4349a-default-rtdb.firebaseio.com/articles/' + id + '.json');
        n = await r2.json();
      }
      if (n && n.title) {
        title = n.title;
        desc = (n.excerpt || n.text || '').substring(0, 150);
        const img = n.image || n.imageUrl || n.img || '';
        if (img) image = img;
        if (n.author) author = n.author;
      }
    } catch (e) {}
  }
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const url = SITE + '/api/og?id=' + id;
  const go = SITE + '/?id=' + id;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${esc(title)}</title><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${image}"><meta property="og:url" content="${url}"><meta property="og:type" content="article"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${image}"><meta http-equiv="refresh" content="0;url=${go}"></head><body><a href="${go}">اقرأ الخبر</a></body></html>`);
}
