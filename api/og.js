export default async function handler(req, res) {
  const id = req.query.id || "";
  const base = "https://jaishan-press-1.vercel.app";
  const dbUrl = `https://jaishan-press-4349a-default-rtdb.firebaseio.com/news/${id}.json`;
  let title = "جيشان برس | JAISHAN PRESS";
  let desc = "صوت الجنوب يصل للعالم";
  let image = "https://jaishanpress.github.io/jaishan-press-1/banner.jpg";
  try {
    if (id) {
      const r = await fetch(dbUrl);
      const n = await r.json();
      if (n && n.title) {
        title = n.title;
        desc = (n.text || "").substring(0, 150);
        if (n.image) image = n.image;
      }
    }
  } catch (e) {}
  const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const url = `${base}/api/og?id=${id}`;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.status(200).send(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${esc(title)}</title><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="article"><meta property="og:url" content="${url}"><meta property="og:image" content="${image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta http-equiv="refresh" content="0;url=${base}/?id=${id}"></head><body><script>location.href="${base}/?id=${id}"</script><a href="${base}/?id=${id}">اضغط هنا لقراءة الخبر</a></body></html>`);
}
