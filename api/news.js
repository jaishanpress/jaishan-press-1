export default async function handler(req, res) {
  const id = req.url.split('/').pop().split('?')[0];
  let title = 'جيشان برس | JAISHAN PRESS';
  let desc = 'صوت الجنوب يصل للعالم';
  let image = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200';
  try {
    const r = await fetch('https://jaishan-press-4349a-default-rtdb.firebaseio.com/news/' + id + '.json');
    const n = await r.json();
    if (n) {
      if (n.title) title = n.title;
      if (n.text) desc = n.text.substring(0, 150);
      if (n.image) image = n.image;
    }
  } catch(e) {}
  const url = 'https://jaishan-press-1-ufmv.vercel.app/api/news/' + id;
  const mainUrl = 'https://jaishan-press-1-ufmv.vercel.app/news/' + id;
  const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${title} | جيشان برس</title><meta property="og:title" content="${title.replace(/"/g,'')}"><meta property="og:description" content="${desc.replace(/"/g,'').replace(/\n/g,' ')}"><meta property="og:image" content="${image}"><meta property="og:url" content="${url}"><meta property="og:type" content="article"><meta name="twitter:card" content="summary_large_image"><meta http-equiv="refresh" content="0;url=${mainUrl}"></head><body><p>جاري فتح الخبر...</p><a href="${mainUrl}">اضغط هنا</a><script>location.href="${mainUrl}"</script></body></html>`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(html);
}
