export default async function handler(req, res) {
  const id = req.query.id;
  const SITE = "https://jaishan-press-1.vercel.app";
  const LOGO = SITE + "/logo.png";
  const FALLBACK = "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Flag_of_South_Yemen.svg/800px-Flag_of_South_Yemen.svg.png";
  let title = "جيشان برس | JAISHAN PRESS";
  let desc = "صوت الجنوب يصل للعالم - أخبار الجنوب واليمن والعالم";
  let image = LOGO;
  let url = SITE + "/";
  if (id && id !== "welcome") {
    try {
      const r = await fetch("https://jaishan-press-4349a-default-rtdb.firebaseio.com/news/" + encodeURIComponent(id) + ".json");
      const n = await r.json();
      if (n && n.title) {
        title = n.title + " | جيشان برس";
        let teaser = (n.excerpt || "").trim();
        if (!teaser) teaser = String(n.text || "").replace(/\s+/g, " ").slice(0, 160);
        desc = teaser || desc;
        if (n.image && typeof n.image === "string" && n.image.startsWith("http")) image = n.image;
        else image = FALLBACK;
        url = SITE + "/api/og?id=" + id;
      }
    } catch (e) {}
  }
  const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>${esc(title)}</title><meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${esc(image)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:site_name" content="جيشان برس"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${esc(image)}"><meta http-equiv="refresh" content="0;url=${SITE}/?id=${esc(id || "")}"></head><body><a href="${SITE}/?id=${esc(id || "")}">اضغط هنا لقراءة الخبر</a></body></html>`;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=60");
  return res.status(200).send(html);
}
