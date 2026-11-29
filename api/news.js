export default async function handler(req, res) {
  let id = req.query.id || '';
  if (!id) {
    const parts = req.url.split('/').filter(Boolean);
    id = parts[parts.length - 1].split('?')[0] || '';
  }
  if (!id || id === 'news') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.send('<h1>جيشان برس</h1><a href="https://jaishan-press-1-ufmv.vercel.app">العودة للرئيسية</a>');
  }
  let title = 'جيشان برس | JAISHAN PRESS';
  let desc = 'صوت الجنوب يصل للعالم';
  let image = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200';
  try {
    const r = await fetch('https://jaishan-press-4349a-default-rtdb.firebaseio.com/news/' + id + '.json');
    const n = await r.json();
    if (n) {
      title = n.title || title;
      desc = (n.text || '').substring(0, 150) || desc;
      image = n.image || image;
    }
  } catch (e) {}
  const mainUrl = 'https://jaishan-press-1-ufmv.vercel.app/?id=' + id;
  const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${title}</title><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${image}"><meta property="og:type" content="article"><meta name="twitter:card" content="summary_large_image"><meta http-equiv="refresh" content="0;url=${mainUrl}"></head><body><p>جاري فتح الخبر...</p><a href="${mainUrl}">اضغط هنا</a><script>location.href="${mainUrl}"</script></body></html>`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(html);
}
