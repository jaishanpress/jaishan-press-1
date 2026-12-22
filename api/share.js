export default async function handler(req, res) {
  const { id = '' } = req.query;
  const siteUrl = 'https://jaishan-press-1.vercel.app';
  let title = 'جيشان برس';
  let desc = 'صوت الجنوب يصل للعالم';
  let image = 'https://i.postimg.cc/XJ68Ctsn/IMG-20261216-WA0125(2).jpg';
  try {
    if (id) {
      const r = await fetch('https://jaishan-press-4349a-default-rtdb.firebaseio.com/news/' + id + '.json');
      const n = await r.json();
      if (n && n.title) {
        title = n.title;
        desc = (n.excerpt || n.text || '').toString().replace(/\s+/g,' ').trim().slice(0,200) || desc;
        if (n.image) image = n.image;
      }
    }
  } catch(e) {}
  const shareUrl = siteUrl + '/api/share?id=' + id;
  const targetUrl = siteUrl + '/?id=' + id;
  const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${title}</title><meta property="og:type" content="article"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${image}"><meta property="og:url" content="${shareUrl}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${image}"><meta http-equiv="refresh" content="0; url=${targetUrl}"></head><body><a href="${targetUrl}">فتح الخبر</a></body></html>`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(html);
}
