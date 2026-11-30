export default function handler(req, res) {
  const { id = '', title = 'جيشان برس', desc = 'صوت الجنوب يصل للعالم', image = '' } = req.query;
  const siteUrl = 'https://jaishan-press-1.vercel.app';
  const shareUrl = `${siteUrl}/?id=${id}`;
  const img = image || `${siteUrl}/og.jpg`;
  const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${title}</title><meta property="og:type" content="article"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${img}"><meta property="og:url" content="${shareUrl}"><meta name="twitter:card" content="summary_large_image"><meta http-equiv="refresh" content="0; url=${shareUrl}"></head><body><a href="${shareUrl}">فتح الخبر</a></body></html>`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(html);
}
