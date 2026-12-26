export default async function handler(req, res) {
  const q = req.query || {};
  let id = String(q.id || '').trim();
  // تنظيف الـ id: حروف وأرقام و - و _ فقط
  if (!/^[A-Za-z0-9_-]+$/.test(id)) id = '';
  const siteUrl = 'https://jaishanpress.vercel.app';
  let title = 'جيشان برس';
  let desc = 'صوت الجنوب يصل للعالم';
  let image = 'https://i.postimg.cc/XJ68Ctsn/IMG-20261216-WA0125(2).jpg';
  try {
    if (id) {
      let n = null;
      const u1 = 'https://jaishan-press-4349a-default-rtdb.firebaseio.com/news/' + id + '.json';
      const r1 = await fetch(u1);
      n = await r1.json();
      if (!n || !n.title) {
        const u2 = 'https://jaishan-press-4349a-default-rtdb.firebaseio.com/articles/' + id + '.json';
        const r2 = await fetch(u2);
        n = await r2.json();
      }
      if (n && n.title) {
        title = n.title;
        const t = (n.excerpt || n.details || n.text || '').toString();
        desc = t.replace(/\s+/g, ' ').trim().slice(0, 200) || desc;
        const img = n.image || n.authorImage || n.author_image || n.photo || n.cover || n.imageUrl || n.authorImg;
        if (img && /^https?:\/\//i.test(img)) image = img;
      }
    }
  } catch (e) {}
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const shareUrl = id ? siteUrl + '/api/share?id=' + id : siteUrl + '/';
  const targetUrl = id ? siteUrl + '/?id=' + id : siteUrl + '/';
  let h = '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">';
  h += '<title>' + esc(title) + '</title>';
  h += '<meta property="og:type" content="article">';
  h += '<meta property="og:site_name" content="جيشان برس">';
  h += '<meta property="og:locale" content="ar_AR">';
  h += '<meta property="og:title" content="' + esc(title) + '">';
  h += '<meta property="og:description" content="' + esc(desc) + '">';
  h += '<meta property="og:image" content="' + esc(image) + '">';
  h += '<meta property="og:image:width" content="1200">';
  h += '<meta property="og:image:height" content="630">';
  h += '<meta property="og:url" content="' + esc(shareUrl) + '">';
  h += '<meta name="twitter:card" content="summary_large_image">';
  h += '<meta name="twitter:title" content="' + esc(title) + '">';
  h += '<meta name="twitter:description" content="' + esc(desc) + '">';
  h += '<meta name="twitter:image" content="' + esc(image) + '">';
  h += '<meta http-equiv="refresh" content="0;url=' + esc(targetUrl) + '">';
  h += '</head><body>';
  h += '<script>window.location.replace("' + targetUrl + '");</script>';
  h += '<p style="text-align:center"><a href="' + esc(targetUrl) + '">فتح الخبر</a></p>';
  h += '</body></html>';
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  res.status(200).send(h);
}
